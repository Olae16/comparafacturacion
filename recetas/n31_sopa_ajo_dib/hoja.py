"""hoja de contacto en paralelo: python3 hoja.py t1,t2,... columnas salida.jpg [ancho]"""
import subprocess as sp, sys, glob, os
T = sys.argv[1].split(','); c = int(sys.argv[2]); w = sys.argv[4] if len(sys.argv) > 4 else '400'
P = [sp.Popen(['node', 'render.cjs', 'prev', ','.join(T[i::4]), 'build/h']) for i in range(4) if T[i::4]]
assert not any(p.wait() for p in P)
ins = sum([['-i', f'build/h_{float(t):g}.png'] for t in T], []); n = len(T)
fc = ''.join(f'[{i}]scale={w}:-1[a{i}];' for i in range(n)) + ''.join(f'[a{i}]' for i in range(n)) + f'concat=n={n}:v=1,tile={c}x{-(-n//c)}'
sp.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', fc, '-frames:v', '1', sys.argv[3]], check=True)
