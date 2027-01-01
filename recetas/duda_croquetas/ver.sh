#!/bin/sh
# recorte de la sartén a 0 y 1 s + miniaturas de 150 px
convert build/h_0.png -resize 150x build/p.png; convert build/h_1.png -resize 150x build/q.png;convert build/h_0.png -crop 1080x760+0+660 build/c0.png;convert build/h_1.png -crop 1080x760+0+660 build/c1.png; convert build/c0.png build/c1.png +append \( build/p.png build/q.png +append \) -append build/m2.jpg
