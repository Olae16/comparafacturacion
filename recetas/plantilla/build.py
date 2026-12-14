#!/usr/bin/env python3
"""Build a recipe reel end to end.

usage: python3 build.py ../dia01_sopa_galets [--preview] [--no-render] [--voz-seca]

1. Voice-over per scene with ElevenLabs (with timestamps). Cached in <recipe>/voz/,
   so re-renders after visual tweaks do not spend characters again. A take is reused when its text, voice,
   model and settings match, even if the neighbouring sentences (sent as context) changed.
   --voz-seca: only reports which takes would be generated (no API call, no render).
2. Timeline + word timings -> <recipe>/build/data.json
3. Frames (engine.html via Playwright) -> build/video.mp4
4. Original music synthesized to length, ducked under the voice, loudness -14 LUFS
5. Output: <recipe>/<slug>.mp4
"""
import json, sys, os, subprocess, hashlib, base64

HERE = os.path.dirname(os.path.abspath(__file__))
MODEL = "eleven_multilingual_v2"
SETTINGS = {"stability": 0.45, "similarity_boost": 0.8, "style": 0.25, "use_speaker_boost": True, "speed": 1.08}
LEAD, TAIL, HOOK_LEAD = 0.25, 0.45, 0.05


def sh(cmd, **kw):
    return subprocess.run(cmd, check=True, **kw)


def dur(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                          "-of", "csv=p=0", path]).decode().strip())


DRY = False   # modo seco (--voz-seca): no llama a ElevenLabs; solo informa de qué tomas se generarían


def cache_keys(voice_id, text, prev_text, next_text, settings):
    """Dos claves de caché por toma.
    - "tkey": solo texto + voz + modelo + ajustes. Es la que decide si una toma se reutiliza.
    - "key": la de siempre (incluye las frases vecinas). Se sigue guardando y aceptando para que las tomas
      antiguas, que solo tienen "key", se reutilicen igual que antes."""
    full = hashlib.sha1(json.dumps([voice_id, text, prev_text, next_text, MODEL, settings]).encode()).hexdigest()
    tk = hashlib.sha1(json.dumps([voice_id, text, MODEL, settings]).encode()).hexdigest()
    return full, tk


def elevenlabs(voice_id, body):
    """Llamada a la API (aislada para poder sustituirla por un simulacro en las pruebas)."""
    r = subprocess.run(["curl", "-sS", "-f", "-X", "POST",
                        f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/with-timestamps?output_format=mp3_44100_128",
                        "-H", "xi-api-key: proxy-injected", "-H", "Content-Type: application/json",
                        "--data-binary", "@-"], input=json.dumps(body).encode(), capture_output=True)
    if r.returncode != 0:
        raise SystemExit(f"ElevenLabs error: {r.stderr.decode()[:400]} {r.stdout.decode()[:400]}")
    return json.loads(r.stdout)


def tts(voice_id, text, prev_text, next_text, out_mp3, out_json, settings=None):
    """Devuelve (meta, nueva). Una toma ya generada se reutiliza si coinciden su texto, voz, modelo y ajustes,
    aunque hayan cambiado las frases vecinas: el contexto (previous_text / next_text) solo se usa al GENERAR una
    toma nueva, para la entonación, y ya no obliga a regenerar las de al lado."""
    settings = settings or SETTINGS
    key, tkey = cache_keys(voice_id, text, prev_text, next_text, settings)
    if os.path.exists(out_json) and os.path.exists(out_mp3):
        meta = json.load(open(out_json))
        if meta.get("tkey") == tkey:
            return meta, False
        if meta.get("key") == key:
            # toma antigua (solo "key"): su clave completa confirma texto, voz y ajustes, así que se le añade "tkey"
            # (solo metadatos; el mp3 no se toca) para que ya no dependa de las frases vecinas
            if not DRY:
                meta["tkey"] = tkey; json.dump(meta, open(out_json, "w"), ensure_ascii=False, indent=1)
            return meta, False
    if DRY:
        print(f"[voz seca] se generaría {os.path.basename(out_mp3)} ({len(text)} caracteres): {text}")
        return {"key": key, "tkey": tkey, "words": [], "chars": len(text), "dry": True}, True
    body = {"text": text, "model_id": MODEL, "voice_settings": settings}
    if prev_text: body["previous_text"] = prev_text
    if next_text: body["next_text"] = next_text
    d = elevenlabs(voice_id, body)
    open(out_mp3, "wb").write(base64.b64decode(d["audio_base64"]))
    al = d["alignment"]
    words, cur, st, en = [], "", None, None
    for ch, s, e in zip(al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]):
        if ch.isspace():
            if cur: words.append({"w": cur, "start": st, "end": en}); cur = ""
            continue
        if not cur: st = s
        cur += ch; en = e
    if cur: words.append({"w": cur, "start": st, "end": en})
    meta = {"key": key, "tkey": tkey, "words": words, "chars": len(text)}
    json.dump(meta, open(out_json, "w"), ensure_ascii=False, indent=1)
    return meta, True


def main():
    rdir = os.path.abspath(sys.argv[1])
    preview = "--preview" in sys.argv
    global DRY
    DRY = "--voz-seca" in sys.argv
    R = json.load(open(os.path.join(rdir, "receta.json")))
    os.makedirs(os.path.join(rdir, "voz"), exist_ok=True)
    os.makedirs(os.path.join(rdir, "build"), exist_ok=True)
    vid = R["voice"]["id"]
    sc = R["scenes"]
    spent = 0
    t = 0.0
    # opcional (formato corto, día 11+): receta.json -> "timing": {"lead", "tail", "hookLead", "endTail"} en segundos.
    # Sin "timing" se usan los valores de siempre (días 1-10 no cambian).
    tm = R.get("timing", {})
    lead_n, tail_n = tm.get("lead", LEAD), tm.get("tail", TAIL)
    hook_lead, end_tail = tm.get("hookLead", HOOK_LEAD), tm.get("endTail", 1.6)
    for i, s in enumerate(sc):
        mp3 = os.path.join(rdir, "voz", f"{i+1:02d}.mp3")
        meta, new = tts(vid, s["vo"], sc[i-1]["vo"] if i else "", sc[i+1]["vo"] if i + 1 < len(sc) else "",
                        mp3, mp3.replace(".mp3", ".json"), {**SETTINGS, **R["voice"].get("settings", {})})
        if new: spent += meta["chars"]
        if DRY: continue
        d = dur(mp3)
        lead = hook_lead if i == 0 else lead_n
        s["start"] = round(t, 3)
        s["voStart"] = round(t + lead, 3)
        s["words"] = [{"w": w["w"], "start": round(t + lead + w["start"], 3), "end": round(t + lead + w["end"], 3)}
                      for w in meta["words"]]
        t += max(lead + d + (tail_n if i + 1 < len(sc) else end_tail), s.get("minDur", 0))
        s["end"] = round(t, 3)
        s["_mp3"] = mp3
    if DRY:
        print(f"voz seca: se gastarían {spent} caracteres; no se ha llamado a ElevenLabs ni se ha renderizado nada")
        return
    R["total"] = round(t, 3)
    print(f"voz: {spent} caracteres nuevos gastados; duración total {t:.1f} s")
    for fn, key in (("custom.js", "customJS"), ("custom.css", "customCSS")):
        fp = os.path.join(rdir, fn)
        if os.path.exists(fp): R[key] = open(fp).read()
    data_path = os.path.join(rdir, "build", "data.json")
    json.dump({k: v for k, v in R.items()}, open(data_path, "w"), ensure_ascii=False)

    video = os.path.join(rdir, "build", "video.mp4")
    if preview:
        times = [round(s["start"] + min(2.5, (s["end"] - s["start"]) * .6), 2) for s in sc]
        sh(["node", os.path.join(HERE, "render.cjs"), data_path, os.path.join(rdir, "build", "prev.mp4"), "30",
            "--preview", ",".join(map(str, times))])
        print("preview frames:", times)
        return
    if "--no-render" not in sys.argv or not os.path.exists(video):
        sh(["node", os.path.join(HERE, "render.cjs"), data_path, video, "30"])

    music = os.path.join(rdir, "build", "music.wav")
    msrc = os.path.join(rdir, "music.py") if os.path.exists(os.path.join(rdir, "music.py")) else os.path.join(HERE, "music.py")
    sh(["python3", msrc, str(R["total"]), json.dumps([s["start"] for s in sc[1:]]), music, json.dumps(R.get("music", {}))])

    # sound effects: scene "sfx": [{"type", "at" (fraction of scene) | "t" (s from scene start), "dur"?, "gain"?, "pan"?}]
    events = []
    for s in sc:
        D = s["end"] - s["start"]
        for e in s.get("sfx", []):
            ev = {k: v for k, v in e.items() if k not in ("at", "t", "durFrac")}
            ev["t"] = round(s["start"] + (e["t"] if "t" in e else e.get("at", 0) * D), 3)
            if "durFrac" in e: ev["dur"] = round(e["durFrac"] * D, 3)
            events.append(ev)
    sfx = os.path.join(rdir, "build", "sfx.wav")
    sh(["python3", os.path.join(HERE, "sfx.py"), str(R["total"]), json.dumps(events), sfx])

    # voice track: each scene's mp3 placed at its voStart
    inputs, filt = [], []
    for i, s in enumerate(sc):
        inputs += ["-i", s["_mp3"]]
        ms = int(s["voStart"] * 1000)
        filt.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{i}]")
    filt.append("".join(f"[v{i}]" for i in range(len(sc))) + f"amix=inputs={len(sc)}:normalize=0,apad,atrim=duration={R['total']}[vo]")
    vo_wav = os.path.join(rdir, "build", "vo.wav")
    sh(["ffmpeg", "-y", "-loglevel", "error", *inputs, "-filter_complex", ";".join(filt), "-map", "[vo]", vo_wav])

    out = os.path.join(rdir, f"{R['slug']}.mp4")
    mvol = R.get("music", {}).get("volume", 0.32)
    fc = ("[1:a]volume=1.0,asplit=3[vo][sc][sc2];"
          f"[2:a]volume={mvol}[mu];"
          "[mu][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[duck];"
          "[3:a]volume=0.9[fx0];[fx0][sc2]sidechaincompress=threshold=0.05:ratio=3:attack=15:release=250[fx];"
          "[vo][duck][fx]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]")
    sh(["ffmpeg", "-y", "-loglevel", "error", "-i", video, "-i", vo_wav, "-i", music, "-i", sfx, "-filter_complex", fc,
        "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-shortest", "-movflags", "+faststart", out])
    print("OK ->", out, f"{dur(out):.1f} s")


if __name__ == "__main__":
    main()
