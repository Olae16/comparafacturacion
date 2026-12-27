"""n02 · fotogramas de control a partir del vídeo final"""
import cv2, numpy as np, os
H = os.path.dirname(os.path.abspath(__file__)); c = cv2.VideoCapture(H + '/../build/fin.mp4'); N = int(c.get(7)); F = {}; q = []; borde = []; i = 0; prev = None; quieto = []; L = {}
while True:
    ok, f = c.read()
    if not ok: break
    if i in (0, 30, 60): L[i] = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY).astype('f4')
    if i in (0, 30, 60) or i % 150 == 0: cv2.imwrite(f'{H}/f{i // 30:02d}.jpg', f, [1, 88])
    if i == 0: cv2.imwrite(H + '/../arranque.png', f); cv2.imwrite(H + '/../arranque_150.png', cv2.resize(f, (150, 267), interpolation=cv2.INTER_AREA))
    if i % 15 == 0: s = cv2.resize(f, (180, 320), interpolation=cv2.INTER_AREA); cv2.putText(s, f'{i / 30:.1f}', (4, 14), 0, .45, (255, 255, 255), 1); q.append(s)
    if i % 30 == 0:
        g = cv2.resize(cv2.cvtColor(f, cv2.COLOR_BGR2GRAY), (270, 480)).astype('f4')
        if prev is not None and np.abs(g - prev).mean() < 1.0: quieto.append((i // 30, round(float(np.abs(g - prev).mean()), 2)))
        prev = g
    i += 1
C = 15; q += [q[0] * 0] * (-len(q) % C); cv2.imwrite(H + '/bordes_cada_0.5s.jpg', np.vstack([np.hstack(q[k:k + C]) for k in range(0, len(q), C)]), [1, 88]); cv2.imwrite(H + '/tira_0-5s.jpg', np.hstack(q[:11]), [1, 90])
print('fotogramas', i, '| 0→1', round(float(np.abs(L[0] - L[30]).mean()), 1), '1→2', round(float(np.abs(L[30] - L[60]).mean()), 1), '0→2', round(float(np.abs(L[0] - L[60]).mean()), 1), '| segundos quietos', quieto)
