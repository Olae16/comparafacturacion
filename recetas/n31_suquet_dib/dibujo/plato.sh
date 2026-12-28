#!/bin/bash
# láminas de las dos propuestas del plato
cd "$(dirname "$0")/.." && bash dibujo/junta.sh && python3 - <<'P'
import json
js=open('custom.js').read(); c=open('custom.css').read()
for n in 'AB': json.dump({"theme":"SQ","total":4,"customJS":js,"customCSS":c,"scenes":[{"type":"x","step":False,"trick":True,"start":0,"end":4,"illus":{"type":"plato"+n}}]},open(f'build/p{n}.json','w'))
P
for n in A B; do node dibujo/ver.cjs build/p$n.json build/p$n- 1 & done; wait; convert build/pA-1.png build/pB-1.png +append -crop x1000+0+600 build/pp.png
