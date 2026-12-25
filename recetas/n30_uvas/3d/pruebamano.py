from mano import *
import sys,time
reset(pct=35, spp=16); world(); backdrop()
h=Hand(True)
print({k:[round(c,1) for c in v] for k,v in h.J.items() if 'tip' in k or 'prox' in k})
h.pose({'index-finger':[45,45,20],'middle-finger':[60,60,30],'ring-finger':[70,65,35],'pinky-finger':[75,60,30],'thumb':[0,0,0,0]}, world=Matrix.Translation((-6,0,14)))
h2=Hand(True); h2.pose({},world=Matrix.Translation((6,0,14)))
hero_lights((0,0,8)); camera((34,-14,12),(0,0,7),50)
render(sys.argv[1])
