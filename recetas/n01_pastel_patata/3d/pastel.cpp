// Pastel de patata gratinado (n01): trazador de rayos propio (campos de distancia). Sin dependencias.
// g++ -O3 -march=native -ffast-math -fopenmp pastel.cpp -o pastel
// ./pastel salida.ppm clave=valor ...   (RGBA 8 bits crudo: cabecera "ancho alto\n")
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <map>
#include <string>
#include <vector>
#include <algorithm>
using namespace std; typedef float F;
struct V{F x,y,z;}; 
static inline V v3(F a,F b,F c){return{a,b,c};} static inline V operator+(V a,V b){return{a.x+b.x,a.y+b.y,a.z+b.z};}
static inline V operator-(V a,V b){return{a.x-b.x,a.y-b.y,a.z-b.z};} static inline V operator*(V a,F k){return{a.x*k,a.y*k,a.z*k};}
static inline V operator*(V a,V b){return{a.x*b.x,a.y*b.y,a.z*b.z};}
static inline F dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline F len(V a){return sqrtf(dot(a,a));} static inline V norm(V a){return a*(1/len(a));}
static inline V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
static inline F cl(F x,F a=0,F b=1){return x<a?a:x>b?b:x;} static inline F mixf(F a,F b,F t){return a+(b-a)*t;} static inline V mix(V a,V b,F t){return a+(b-a)*t;}
static inline F ss(F a,F b,F x){F t=cl((x-a)/(b-a));return t*t*(3-2*t);}
static inline F smin(F a,F b,F k){F h=cl(.5f+.5f*(b-a)/k);return mixf(b,a,h)-k*h*(1-h);}
static inline unsigned hs(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;h=(h^(h>>13))*1274126177u;return h^(h>>16);}
static inline F h1(int x,int y,int z){return (hs(x,y,z)&0xffffff)/16777215.f;}
static F noise(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);F u=p.x-x,v=p.y-y,w=p.z-z;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);
 F a=mixf(mixf(h1(x,y,z),h1(x+1,y,z),u),mixf(h1(x,y+1,z),h1(x+1,y+1,z),u),v),b=mixf(mixf(h1(x,y,z+1),h1(x+1,y,z+1),u),mixf(h1(x,y+1,z+1),h1(x+1,y+1,z+1),u),v);return mixf(a,b,w);}
static F fbm(V p,int o=3){F s=0,a=.5;for(int i=0;i<o;i++){s+=a*noise(p);p=p*2.03f+v3(7.1f,3.3f,5.7f);a*=.5f;}return s/(1-a*2);} // 0..1
struct W{F f1,f2;unsigned id;}; static W worley(V p){int X=floorf(p.x),Y=floorf(p.y),Z=floorf(p.z);W r{9,9,0};
 for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){int x=X+i,y=Y+j,z=Z+k;unsigned h=hs(x,y,z);F dx=x+(h&255)/255.f-p.x,dy=y+((h>>8)&255)/255.f-p.y,dz=z+((h>>16)&255)/255.f-p.z,d=dx*dx+dy*dy+dz*dz;
  if(d<r.f1){r.f2=r.f1;r.f1=d;r.id=h;}else if(d<r.f2)r.f2=d;}r.f1=sqrtf(r.f1);r.f2=sqrtf(r.f2);return r;}
static F box(V p,V c,V b,F r){V q={fabsf(p.x-c.x)-b.x+r,fabsf(p.y-c.y)-b.y+r,fabsf(p.z-c.z)-b.z+r};V m={max(q.x,0.f),max(q.y,0.f),max(q.z,0.f)};return len(m)+min(max(q.x,max(q.y,q.z)),0.f)-r;}
static F caps(V p,V a,V b,F r0,F r1){V pa=p-a,ba=b-a;F h=cl(dot(pa,ba)/dot(ba,ba));return len(pa-ba*h)-mixf(r0,r1,h);}
static F cyl(V p,F r,F y0,F y1,F rd){F dx=hypotf(p.x,p.z)-r+rd,dy=fabsf(p.y-(y0+y1)/2)-(y1-y0)/2+rd;return min(max(dx,dy),0.f)+hypotf(max(dx,0.f),max(dy,0.f))-rd;}
map<string,F> A; static F P(const char*k,F d){auto i=A.find(k);return i==A.end()?d:i->second;}
static thread_local bool SOMBRA=false; int fantasma=0,fuente=1;F crudo,verd,corte; int scene;F stage,hole,slice,strings,slump,wet,dorado,liq,ang,potato,spat,hojas,butter; V off;F lean;
enum{NADA,PORC,RIM,PURE,CARNE,COSTRA,QUESO,HILO,ACERO,MANGO,LIQ,SARTEN,MADERA,OLLA,HOJA,MANTE,PATATA,CARNEP,PLATO,ASA,NERV,TOM};
struct H{F d;int m;}; static inline void U(H&h,F d,int m){if(d<h.d){h.d=d;h.m=m;}}
// alturas de capas
static const F Y0=.07f,Y1=.245f,Y2=.545f,Y3=.80f;
static F yb1(V p){return Y1+.035f*(noise(v3(p.x*4,1,p.z*4))-.5f)+.018f*(noise(v3(p.x*13,2,p.z*13))-.5f);}
static F yb2(V p){return Y2+.05f*(noise(v3(p.x*3.4f,5,p.z*3.4f))-.5f)+.02f*(noise(v3(p.x*12,6,p.z*12))-.5f);}
static F topb(V p){F r=.05f*(noise(v3(p.x*3.1f,9,p.z*3.1f))-.5f)+.035f*(noise(v3(p.x*8,11,p.z*8))-.5f);return r;}
static F bubbles(V p){W w=worley(v3(p.x*6.5f+.3f*noise(p*5),3.5f,p.z*6.5f));F b=ss(.5f,.05f,w.f1)*ss(0,.22f,w.f2-w.f1)*(((w.id>>5)&7)/7.f);W w2=worley(v3(p.x*17,8.5f,p.z*17));return .032f*b+.012f*ss(.5f,.1f,w2.f1)*ss(0,.22f,w2.f2-w2.f1)*(((w2.id>>5)&3)/3.f);}
// comida: base = distancia a la caja sin detalle; devuelve distancia y material por capa
static H food(V p,F base,F top,int st){ // st: 1 puré,2 carne,3 puré2,4 queso crudo,5 gratinado
 F lim=st==1?Y1:st==2?Y2:Y3;H h{1e9f,PURE};
 F ty=top>0?top:lim; F dt=p.y-(ty+(st>=3?topb(p):st==2?.0f:0)); // techo ondulado
 F d=max(base,dt); if(d>.12f){h.d=d-.06f;return h;}
 F a=yb1(p),b=yb2(p); int L=p.y<a?0:p.y<b?1:2; if(st==1)L=0; if(st==2&&L==2)L=1;
 F dn=fabsf(p.y-(L==0?a:b)); (void)dn;
 if(L==1){W w=worley(p*16.f+v3(1,1,1)*(.5f*noise(p*22)));F g=.046f*(.62f-w.f1)+.022f*(noise(p*48)-.5f); h.d=d-g*ss(0,.03f,min(fabsf(p.y-a),st==2?1.f:fabsf(p.y-b)))-.004f;h.m=CARNE;return h;}
 F m=.030f*(fbm(p*7.f,2)-.5f)+.014f*(noise(p*26)-.5f); // cara de puré irregular
 if(L==0||st==3||st>=4){h.d=d-m-.004f; if(st==3||st==1){ // surcos de la cuchara
   F g=sinf((p.x*.85f+p.z*.5f+.12f*noise(p*4))*19);h.d-=.012f*g*ss(-.06f,0,dt);} 
   if(st!=5||L==0)return h;}
 // costra: rebosa por el borde con goteos cortos
 if(st==5){F per=noise(v3(p.x*7,20,p.z*7));F th=.045f+.12f*per*per; F dc=smin(9.f,d-.030f-bubbles(p)*ss(-.05f,0.f,dt)*ss(.0f,-.05f,base)-.006f*(noise(p*45)-.5f),.001f); F lo=-(dt+th); F e2=lo+.03f; dc=e2>0?max(dc+e2*e2*14.f,lo):dc; if(dc<h.d){h.d=dc;h.m=COSTRA;} return h;}
 h.d=d-m;h.m=PURE;return h;}
static F shred(V p,F y){F d=1e9f;for(int l=0;l<3;l++){F s=.085f;V q={p.x/s+l*.37f,0,p.z/s+l*.61f};int X=floorf(q.x),Z=floorf(q.z);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){int x=X+i,z=Z+j;if(h1(x,l*7,z)>.93f)continue;F an=h1(x,l+20,z)*6.28f,cx=(x+h1(x,l+40,z)-l*.37f)*s,cz=(z+h1(x,l+60,z)-l*.61f)*s,ll=.045f+.03f*h1(x,l+80,z);F yy=y+l*.014f+.012f*h1(x,l+90,z);V a={cx-cosf(an)*ll,yy,cz-sinf(an)*ll},b={cx+cosf(an)*ll,yy+.012f*(h1(x,l+95,z)-.3f),cz+sinf(an)*ll};d=min(d,caps(p,a,b,.0095f,.0095f));}}return d;}
// fuente: interior 1.42 x .98
static const V IN={1.40f,.60f,.95f}; static const V HC={.74f,.5f,.48f},HB={.59f,.7f,.50f}; // hueco: x .33..1.27, z .04...96
static F gz(F y){return 1+.07f*(y-.3f);} // paredes abiertas
static void dish(V p,H&h){p.y*=.78f;F bb=box(p,v3(0,.35f,0),v3(1.95f,.42f,1.17f),.05f);if(bb>.25f){U(h,bb,PORC);return;}
 F k=1/gz(p.y);V q={p.x*k,p.y,p.z*k};F o=box(q,v3(0,.35f,0),v3(1.50f,.35f,1.05f),.16f),i=box(q,v3(0,.66f,0),v3(1.42f,.60f,.97f),.13f);
 F d=-smin(-max(o,q.y-.68f),i,.02f)*1.f; d=max(max(o,q.y-.68f),-i);
 F lip=max(box(q,v3(0,.67f,0),v3(1.545f,.032f,1.095f),.03f),-box(q,v3(0,.7f,0),v3(1.425f,.3f,.975f),.13f)); // labio
 F as=box(q,v3(q.x>0?1.60f:-1.60f,.655f,0),v3(.24f,.038f,.42f),.036f); as=max(as,-box(q,v3(0,.66f,0),v3(1.47f,2.f,1.02f),.13f));
 F ah=box(q,v3(q.x>0?1.70f:-1.70f,.655f,0),v3(.055f,.2f,.2f),.05f); as=max(as,-ah);
 d=min(d,as); U(h,d*.9f,PORC);U(h,lip*.9f,PORC);U(h,max(lip-.003f,-(box(q,v3(0,.67f,0),v3(1.545f,2.f,1.095f),.13f)+.045f))*.9f,RIM);}
static V tp,ta; 
static void strs(V p,H&h){ // hilos: del borde de la porción al borde del hueco
 struct S{V a,b;F r;}; static vector<S> L; static bool ini=false; 
 #pragma omp critical(ini)
 if(!ini){ini=true;F x0=HC.x-HB.x,z0=HC.z-HB.z; struct Q{F u;int side;F r;F du;};
  Q q[]={{.10f,0,.020f,-.02f},{.24f,0,.034f,.03f},{.40f,0,.015f,-.03f},{.55f,0,.028f,.04f},{.72f,0,.018f,.0f},{.88f,0,.024f,.02f},{.18f,1,.022f,.02f},{.42f,1,.032f,-.03f},{.62f,1,.016f,.02f},{.80f,1,.024f,.03f}};
  for(auto&k:q){V a,b; if(k.side==0){a={x0+k.u*.88f,Y3-.04f,z0+.01f};b={x0+(k.u+k.du)*.88f,Y3-.01f,z0-.02f};}else{a={x0+.0f,Y3-.10f,z0+k.u*.8f+.06f};b={x0-.05f,Y3+.0f,z0+(k.u+k.du)*.8f+.12f};}
   L.push_back({a+off,b,k.r});}}
 for(auto&s:L){V pa=p-s.a,ba=s.b-s.a;F t=cl(dot(pa,ba)/dot(ba,ba));F sg=t*(1-t)*4;V c=s.a+ba*t;V bn=norm(ba);c=c+(v3(0,-1,0)+bn*bn.y)*(.07f*sg);F e=sqrtf(max(0.f,1-sg));F r=s.r*(.52f+.75f*e*e*e)*mixf(1.f,.55f,cl(len(ba)-.9f)); if(strings<.999f)r=min(r,(max(strings*.5f-t,t-1+strings*.5f)+.03f)*.6f); F d=len(p-c)-r; U(h,d*.7f,HILO);}}
static V slumpf(V p){ return p; }
static void cubierta(V p,H&h){ } 
static void spatula(V p,H&h){ // bajo la porción: hoja y mango a la derecha
 V q=p-off; F y=.045f; F bl=box(q,v3(.80f,y,.48f),v3(.62f,.012f,.38f),.012f); U(h,bl,ACERO);
 V a={1.40f,y,.48f},b={1.72f,y+.22f,.50f},c={3.6f,y+.72f,.62f}; U(h,caps(q,a,b,.045f,.045f),ACERO); U(h,caps(q,b,c,.05f,.078f),MANGO);}
static V rot(V p){F a=ang*.13f,c=cosf(a),n=sinf(a);return{p.x*c+p.z*n,p.y,-p.x*n+p.z*c};}
static H mapa(V p){H h{1e9f,NADA};
 if(scene==1){ if(fuente)dish(p,h); if(fuente&&stage>=1){int st=(int)stage; F k=1/gz(p.y*.78f);V q={p.x*k,p.y,p.z*k};F b=box(q,v3(0,.86f,0),v3(1.415f,.79f,.965f),.13f); if(hole>0)b=max(b,-box(p,HC+v3(.3f,0,.3f),HB+v3(.3f,.4f,.3f),.03f));
   F lift=0; H f=food(p,b,0,st);f.d*=.62f;
   if(corte>0){F X0=HC.x-HB.x,Z0=HC.z-HB.z,u1=cl(corte*2),u2=cl(corte*2-1);F xe=mixf(1.30f,X0,u1),ze=mixf(Z0,.93f,u2);F g=box(p,v3((xe+1.40f)/2,.85f,Z0),v3((1.40f-xe)/2,.32f,.011f),.004f);if(u2>0)g=min(g,box(p,v3(X0,.85f,(Z0+ze)/2),v3(.011f,.32f,(ze-Z0)/2+.01f),.004f));f.d=max(f.d,-g);}
   U(h,f.d,f.m);
   if(corte>0&&corte<1){F X0=HC.x-HB.x,Z0=HC.z-HB.z,u1=cl(corte*2),u2=cl(corte*2-1);bool sg=corte>.5f;V tip=sg?v3(X0,.62f+.05f*sinf(corte*60),mixf(Z0,.86f,u2)):v3(mixf(1.25f,X0,u1),.62f+.05f*sinf(corte*60),Z0);V q=p-tip;V l=sg?v3(q.z,q.y,q.x):v3(q.x,q.y,q.z);F ca=.62f,sn=.785f;V k={l.x*ca+l.y*sn,-l.x*sn+l.y*ca,l.z};F w=.105f*sqrtf(cl(k.x/.35f));F bl=max(max(fabsf(k.y-.0f)-w,fabsf(k.z)-.008f),max(-k.x,k.x-1.05f));U(h,bl*.7f,ACERO);U(h,box(k,v3(1.50f,.03f,0),v3(.46f,.075f,.045f),.04f),MANGO);} if(st==4){F y=Y3+topb(p)+.012f;if(b<.02f&&fabsf(p.y-y)<.14f)U(h,max(shred(p,y),b)*.8f,QUESO);} }
  if(slice>0&&(!fantasma||SOMBRA)){V q=p-off;F bb=box(q,HC-v3(0,.05f,0),HB+v3(.08f,-.18f,.08f),.0f);if(bb>.2f)U(h,bb,PURE);else{F b=box(q,v3(HC.x,.55f,HC.z),v3(HB.x-.015f,.55f-Y0,HB.z-.015f),.035f);H f=food(q,b,0,5);f.d*=.62f;U(h,f.d,f.m);} if(spat>0)spatula(p,h); if(strings>0)strs(p,h);} }
 if(scene==2){ // plato con la porción; slump: se desmorona
  F r=hypotf(p.x,p.z); F yp=.03f+.10f*ss(.95f,1.45f,r); F pl=max(fabsf(p.y-yp)-.022f,r-1.5f); U(h,pl*.7f-.008f,r>1.44f?RIM:PLATO);
  V q=p; q.y-=.045f; F s=slump; F hh=cl(q.y/.75f); 
  if(s>0){ F sp=1+s*(.30f*(1-hh)+.06f); q.x/=sp; q.z/=sp; F of=.13f*ss(.18f,.34f,hh)+.40f*ss(.58f,.76f,hh); q.x-=s*of; q.z-=s*(.10f*ss(.18f,.34f,hh)+.20f*ss(.58f,.76f,hh)); F edge=cl((fabsf(q.x)+fabsf(q.z))*1.1f); q.y/=(1-s*(.30f+.22f*edge)); }
  V w=q+v3(HC.x,Y0-.0f,HC.z); F bb=box(q,v3(0,.38f,0),v3(HB.x+.06f,.46f,HB.z+.06f),0);if(bb>.2f)U(h,bb*.6f,PURE);else{F b=box(w,v3(HC.x,.55f,HC.z),v3(HB.x-.015f,.55f-Y0,HB.z-.015f),.035f+s*.05f);H f=food(w,b,0,5);f.d*=s>0?.42f:.62f;U(h,f.d,f.m);}
  if(s>.02f){F dx=p.x+.48f,dz=p.z-.50f,rr=hypotf(dx,dz)*(1+.18f*sinf(atan2f(dz,dx)*4+1));F e=s*ss(.62f,.05f,rr);if(p.y<.45f){W w0=worley(p*16.f+v3(1,1,1)*(.5f*noise(p*22)));F g=.05f*(.62f-w0.f1)+.02f*(noise(p*48)-.5f);U(h,max(p.y-.02f-.20f*e-g*ss(0,.12f,e),max(rr-.62f*s,.02f-p.y))*.5f,CARNEP);}}
  if(wet>0){F a=atan2f(p.z,p.x);F R=(.55f+.50f*wet)*(1+.10f*sinf(a*3+1)+.06f*sinf(a*7)+.03f*sinf(a*13));F e=cl((R-r)/.10f);F d=max(p.y-(.055f+.022f*sqrtf(e)),r-R);U(h,d*.6f,LIQ);}
  if(hojas>0){ F bb=len(p-v3(-1.0f,.15f,.25f))-.85f; if(bb>.15f)U(h,bb,HOJA); else{ for(int i=0;i<13;i++){F t0=h1(i,3,1)*6.28f;V c={-1.02f+.26f*(h1(i,1,2)-.5f)*2,.13f+.012f*i,.10f+.62f*(h1(i,9,2)-.5f)};V u=p-c;if(dot(u,u)>.16f)continue;F ca=cosf(t0),sa=sinf(t0);V l={u.x*ca+u.z*sa,u.y,-u.x*sa+u.z*ca};l.y+=.9f*l.x*l.x+.5f*l.z*l.z*(h1(i,4,4)-.3f)*4+.015f*sinf(l.x*24+i);F X=(l.x+.24f)/.48f;F w=(X<0||X>1)?-.02f:(.012f+.085f*ss(.22f,.62f,X)*sqrtf(max(0.f,1-X)*1.9f)*(1+.42f*sinf(X*24+i)));F e=max(fabsf(l.z)-w,fabsf(l.x)-.24f);U(h,max(e,fabsf(l.y)-.0035f)*.42f,fabsf(l.z)<.007f?NERV:HOJA);}
   V T[3]={{-.64f,.19f,.70f},{-.88f,.20f,.80f},{-1.02f,.21f,.56f}};for(int i=0;i<3;i++)U(h,len(p-T[i])-.135f-.004f*i,TOM);} }}
 if(scene==3){ // sartén con la carne; liq: 1 caldoso → 0 reducido
  F r=hypotf(p.x,p.z); F R=1.22f+.12f*p.y/.4f*1.f; F out=max(max(r-R-.035f,p.y-.40f),-p.y),in=max(r-R,-(p.y-.05f)); F d=max(out,-in); U(h,d*.85f-.006f,SARTEN);
  U(h,caps(p,v3(1.15f,.34f,.55f),v3(2.7f,.62f,1.35f),.075f,.09f),MANGO);
  F pile=.20f-.06f*verd+.07f*fbm(v3(rot(p).x*2.4f,1,rot(p).z*2.4f),2)+.02f-.05f*ss(.8f,1.2f,r); if(p.y<.5f){V z=rot(p);W w=worley(z*11.f+v3(1,1,1)*(.5f*noise(z*15)));F g=.065f*(.62f-w.f1)+.028f*(noise(z*33)-.5f);U(h,max(p.y-pile-g,r-R+.004f)*.55f,CARNEP);}
  if(liq>0){F bz=0; W b=worley(v3(p.x*7,ang*2,p.z*7)); bz=.02f*ss(.35f,.1f,b.f1)*liq; F y=mixf(.17f,.262f,liq)+.010f*(noise(v3(p.x*5+ang,ang,p.z*5))-.5f)+bz;U(h,max(p.y-y,r-R+.004f)*.7f,LIQ);}
  F ca=cosf(ang),sa=sinf(ang);V t={ca*.55f,.27f,sa*.42f},e={-1.25f,1.75f,-.55f};V dd=norm(e-t);U(h,caps(p,t,e,.045f,.055f),MADERA);V l=p-t;F al=dot(l,dd);V pr=l-dd*al;U(h,(sqrtf(dot(pr,pr)/(.17f*.17f)+(al-.05f)*(al-.05f)/(.23f*.23f))-1)*.12f+0.f,MADERA);}
 if(scene==4){ // olla baja con patatas → puré
  F r=hypotf(p.x,p.z); F out=max(max(r-1.20f,p.y-.78f),-p.y),in=max(r-1.13f,-(p.y-.06f)); U(h,max(out,-in)-.008f,OLLA); F tor=hypotf(r-1.17f,p.y-.78f)-.035f;U(h,tor,OLLA);
  for(int s=-1;s<2;s+=2){V q=p-v3(s*1.2f,.60f,0);F t=hypotf(hypotf(q.x,q.z)-.20f,q.y)-.042f;U(h,max(t,1.17f-r),OLLA);}
  if(potato>.5f){ for(int i=0;i<30;i++){F a=i*2.399f,rr=.98f*sqrtf((i+.5f)/30);V c={cosf(a)*rr,.52f+.16f*h1(i,2,3)+(1-rr)*.10f,sinf(a)*rr};V q=p-c;if(dot(q,q)>.18f){U(h,len(q)-.26f,PATATA);continue;}F t=h1(i,7,1)*3.f,b=h1(i,8,1)*1.2f-.6f;V u={q.x*cosf(t)+q.z*sinf(t),q.y,-q.x*sinf(t)+q.z*cosf(t)};V w={u.x*cosf(b)+u.y*sinf(b),-u.x*sinf(b)+u.y*cosf(b),u.z};U(h,(box(w,v3(0,0,0),v3(.17f,.13f,.145f),.055f)-.055f*(noise(p*6)-.5f))*.8f,PATATA);} U(h,max(p.y-.42f,r-1.13f),PATATA);}
  else{F a=atan2f(p.z,p.x)+ang;F sp=sinf(r*19-a*2.f+1.5f*noise(p*2.2f));F y=.60f+.06f*(fbm(v3(p.x*2.5f,2,p.z*2.5f),2)-.5f)+.10f*(1-r*r)*.8f+.038f*sp*ss(.02f,.3f,r)*ss(1.15f,.95f,r)+.012f*(noise(p*17)-.5f);U(h,max(p.y-y,r-1.125f)*.6f,PURE);
   if(butter>0){F k=butter;V q=p-v3(-.18f,.70f+.06f*k,.18f);F ca=.8f,sa=.6f;V w={q.x*ca+q.z*sa,q.y,-q.x*sa+q.z*ca};U(h,box(w,v3(0,0,0),v3(.17f*k+.02f,.10f*k,.14f*k+.02f),.03f*k),MANTE);F rr=hypotf(p.x+.18f,p.z-.18f),Rr=(.24f+.24f*(1-k))*(1+.14f*sinf(atan2f(p.z-.18f,p.x+.18f)*3+1)+.07f*sinf(atan2f(p.z-.18f,p.x+.18f)*7));U(h,max(p.y-y-.006f-.016f*cl((Rr-rr)*9),rr-Rr)*.55f,MANTE);} }
  if(spat>0){F ca=cosf(ang),sa=sinf(ang);V t={.35f+ca*.18f,.72f,-.05f+sa*.14f},e={1.35f,1.95f,-.75f};V dd=norm(e-t);U(h,caps(p,t,e,.045f,.055f),MADERA);V l=p-t;F al=dot(l,dd);V pr=l-dd*al;U(h,(sqrtf(dot(pr,pr)/(.17f*.17f)+(al-.05f)*(al-.05f)/(.25f*.25f))-1)*.12f,MADERA);} }
 return h;}
static V nrm(V p,F e){V n={mapa(p+v3(e,0,0)).d-mapa(p-v3(e,0,0)).d,mapa(p+v3(0,e,0)).d-mapa(p-v3(0,e,0)).d,mapa(p+v3(0,0,e)).d-mapa(p-v3(0,0,e)).d};return norm(n+v3(0,1e-6f,0));}
static F shadow0(V o,V d,F k){F r=1,t=.02f;for(int i=0;i<46&&t<4;i++){F q=mapa(o+d*t).d;if(q<.0006f)return 0;r=min(r,k*q/t);t+=cl(q,.014f,.22f);}return r*r*(3-2*r);}
static F shadow(V o,V d,F k){SOMBRA=true;F r=shadow0(o,d,k);SOMBRA=false;return r;}
static F ao(V p,V n){F s=0,w=1;for(int i=1;i<6;i++){F h=.028f*i*i*.55f+.008f;s+=w*max(0.f,h-mapa(p+n*h).d);w*=.62f;}return cl(1-2.5f*s);}
static V env(V r){F up=r.y;V c=mix(v3(.16f,.12f,.11f),v3(.42f,.36f,.33f),cl(up*.5f+.5f));F bx=ss(.55f,.68f,up)*ss(-.95f,-.8f,r.x)*ss(.35f,.2f,r.x);F b2=ss(.25f,.4f,r.x)*ss(.1f,.25f,up)*ss(.75f,.6f,up)*ss(.2f,-.1f,r.z);return c+v3(1,.95f,.86f)*(2.3f*bx)+v3(.9f,.8f,.7f)*(.8f*b2);}
static V hexl(unsigned h){auto f=[](F c){return powf(c/255,2.2f);};return{f(h>>16&255),f(h>>8&255),f(h&255)};}
struct M{V c;F sp,gl,sss,rf;}; // color, especular, brillo, translucidez, reflejo
static V carneC(V p,F f,M&m){W w=worley(p*f+v3(1,1,1)*(.5f*noise(p*(f>12?22.f:15.f))));F u=(w.id&1023)/1023.f,t=((w.id>>10)&255)/255.f;F in=ss(.70f,.42f,w.f1);V grain=mix(hexl(0x9C5A36),hexl(0xC58A5C),u);grain=mix(grain,hexl(0x7E4226),.5f*noise(p*34));V salsa=mix(hexl(0xB23A14),hexl(0xD2601F),noise(p*9));V c=mix(salsa,grain,.18f+in*.68f);
 if(t>.93f){c=mix(hexl(0xF08A1D),hexl(0xFFA63A),noise(p*20));}else if(t<.05f)c=hexl(0xF1D7A0);
 m.sp=.6f;m.gl=45;m.sss=.10f;m.rf=.07f;return c;}
static V costraC(V p,M&m,F dor){F a=fbm(v3(p.x*3.2f,4,p.z*3.2f),3),b=bubbles(p)/.04f,c=noise(p*22);F t=cl((a-.23f)*2.15f+.5f*b+.22f*(c-.5f));V pal=hexl(0xF3B246),dorc=hexl(0xE68F28),tos=hexl(0xB9591A),osc=hexl(0x7C340F);V k=mix(pal,dorc,ss(.05f,.42f,t));k=mix(k,tos,ss(.45f,.85f,t));k=mix(k,osc,ss(.86f,1.1f,t+.10f*c)*.75f);k=mix(hexl(0xF8E08F),k,dor);m.sp=.65f;m.gl=50;m.sss=.22f;m.rf=.09f;return k;}
static M mat(int id,V p,V pw){M m{{.5f,.5f,.5f},.3f,30,0,0};V q=p; switch(id){
 case PORC: m.c=hexl(0xF6F2EA);m.sp=.5f;m.gl=120;m.rf=.13f;break; case PLATO:{F r=hypotf(pw.x,pw.z);m.c=hexl(0xF8F5EE);if(fabsf(r-1.36f)<.012f)m.c=hexl(0x2C5C8C);m.sp=.5f;m.gl=120;m.rf=.12f;break;}
 case RIM: m.c=hexl(0x1D4678);m.sp=.8f;m.gl=140;m.rf=.16f;break;
 case PURE:{F f=noise(q*30),g=fbm(q*6,2);m.c=mix(hexl(0xFFE3A4),hexl(0xF8C878),cl(g*1.1f-.15f));m.c=mix(m.c,hexl(0xFFEFC4),.45f*ss(.55f,.8f,f));m.sp=.22f;m.gl=24;m.sss=.40f;m.rf=.02f;break;}
 case CARNE: m.c=carneC(q,16,m);break; case CARNEP:{ m.c=carneC(q,scene==2?16:11,m)*(scene==2?1.f:.80f);m.c=mix(m.c,mix(hexl(0xB5362F),hexl(0xDB7468),noise(q*14)),crudo);if(verd>0){W w=worley(q*11.f+v3(1,1,1)*(.5f*noise(q*15)));F u=((w.id>>3)&1023)/1023.f,t=((w.id>>14)&255)/255.f;if(u<verd*1.02f)m.c=t<.42f?mix(hexl(0xE8751A),hexl(0xF69A34),noise(q*15)):t<.90f?mix(hexl(0xE2BE72),hexl(0xF0D79C),noise(q*12)):hexl(0xE2C27A);}m.rf=.05f;break;}
 case COSTRA: m.c=costraC(q,m,dorado);if(scene==2&&slump>0)m.rf*=1-.75f*slump;break; case QUESO:m.c=mix(hexl(0xF9CE62),hexl(0xFFE59A),noise(q*18));m.sp=.25f;m.gl=30;m.sss=.4f;break;
 case HILO:m.c=hexl(0xF9BC4C);m.sp=.8f;m.gl=70;m.sss=.45f;m.rf=.08f;break; case ACERO:m.c=hexl(0x9aa3ab);m.sp=1;m.gl=90;m.rf=.55f;break; case OLLA:m.c=hexl(0xB2432C);m.c=hexl(0x2F6C78);m.sp=.8f;m.gl=110;m.rf=.13f;break;
 case MANGO:m.c=hexl(0x2B2A2C);m.sp=.6f;m.gl=60;m.rf=.10f;break; case SARTEN:m.c=hexl(0x3A3D42);m.sp=.7f;m.gl=50;m.rf=.16f;break;
 case MADERA:{F g=noise(v3(q.x*6+q.y*3,q.y*5,q.z*26));m.c=mix(hexl(0xC98A4B),hexl(0xE0AC6C),g);m.sp=.2f;m.gl=20;break;}
 case LIQ:m.c=mix(hexl(0xA82808),hexl(0xC84410),noise(q*5));m.sp=.9f;m.gl=130;m.sss=.15f;m.rf=.07f;break;
 case HOJA:{m.c=mix(hexl(0x2F6B1E),hexl(0x5E9A34),noise(q*9));m.sp=.4f;m.gl=40;m.sss=.35f;m.rf=.04f;break;}
 case NERV:m.c=hexl(0xC5DE8E);m.sp=.3f;m.gl=30;m.sss=.3f;break; case TOM:m.c=mix(hexl(0xC81E12),hexl(0xE4391C),noise(q*3));m.sp=1.2f;m.gl=160;m.sss=.15f;m.rf=.12f;break;
 case MANTE:m.c=hexl(0xFFD84F);m.sp=.8f;m.gl=70;m.sss=.45f;m.rf=.08f;break; case PATATA:m.c=mix(hexl(0xF6C95C),hexl(0xFCDD8C),fbm(q*8,2));m.sp=.3f;m.gl=30;m.sss=.4f;m.rf=.03f;break;}
 return m;}
int main(int n,char**v){for(int i=2;i<n;i++){char*e=strchr(v[i],'=');*e=0;A[v[i]]=atof(e+1);}
 scene=P("scene",1);stage=P("stage",5);fantasma=P("fantasma",0);fuente=P("fuente",1);crudo=P("crudo",0);verd=P("verd",0);corte=P("corte",0);hole=P("hole",0);slice=P("slice",0);strings=P("strings",0);slump=P("slump",0);wet=P("wet",0);dorado=P("dorado",1);liq=P("liq",0);ang=P("ang",0);potato=P("potato",0);spat=P("spat",0);hojas=P("hojas",0);butter=P("butter",0);
 off={P("ox",0),P("oy",0),P("oz",0)};int WW=P("w",540),HH=P("h",480),AA=P("aa",2);F az=P("az",-24)*M_PI/180,el=P("el",34)*M_PI/180,dist=P("dist",9),fov=P("fov",24);V ta={P("tx",0),P("ty",.35f),P("tz",0)};int solo=P("solo",0);F gs=P("suelo",1);
 V ro=ta+v3(sinf(az)*cosf(el),sinf(el),cosf(az)*cosf(el))*dist,f=norm(ta-ro),r=norm(cross(f,v3(0,1,0))),u=cross(r,f);F s=tanf(fov*M_PI/360);
 V L=norm(v3(P("lx",-.62f),.95f,P("lz",.42f)));V L2=norm(v3(.75f,.5f,-.55f));V L3=norm(v3(.45f,.35f,.8f));
 vector<unsigned char> o(WW*HH*4);
 struct Sm{V c;F a;}; auto samp=[&](int x,int y,F jx,F jy){V C={0,0,0};F al=0;F px=((x+jx)/WW*2-1)*s,py=(1-(y+jy)/HH*2)*s*HH/WW;V rd=norm(f+r*px+u*py);
  F t=dist-3.6f;bool hit=false;H h{0,0};F tg=rd.y<0?-ro.y/rd.y:1e9f;for(int i=0;i<260&&t<dist+4.5f;i++){h=mapa(ro+rd*t);if(h.d<.0007f){hit=true;break;}t+=h.d;if(t>tg)break;}
  if(hit&&t<tg+.01f){V p=ro+rd*t;V N=nrm(p,.0022f);V lp=p; if(scene==1&&slice>0&&!fantasma){V q=p-off;F bb=box(q,HC-v3(0,.05f,0),HB+v3(.07f,-.18f,.07f),0);if(bb<.03f)lp=q;}
   if(scene==2&&(h.m==PURE||h.m==CARNE||h.m==COSTRA)){V q=p;q.y-=.045f;F S=slump,hh=cl(q.y/.75f);if(S>0){F sp=1+S*(.30f*(1-hh)+.06f);q.x/=sp;q.z/=sp;F of=.13f*ss(.18f,.34f,hh)+.40f*ss(.58f,.76f,hh);q.x-=S*of;q.z-=S*(.10f*ss(.18f,.34f,hh)+.20f*ss(.58f,.76f,hh));F e=cl((fabsf(q.x)+fabsf(q.z))*1.1f);q.y/=(1-S*(.30f+.22f*e));}lp=q+v3(HC.x,Y0,HC.z);}
   if(scene==3&&h.m==CARNEP)lp=rot(p);M m=mat(h.m,lp,p);F sh=shadow(p+N*.006f,L,9),a=ao(p,N);F nl=dot(N,L);F df=cl(nl)*sh;F wr=cl((nl+.6f)/1.6f)*(.45f+.55f*sh);F dif=mixf(df,wr,m.sss);
   V lit=v3(1,.93f,.82f)*(2.55f*dif)+v3(1,.78f,.6f)*(.5f*cl(dot(N,L2)))*a+v3(1,.9f,.8f)*(.62f*cl(dot(N,L3)*.7f+.3f)*a)+mix(v3(.34f,.24f,.20f),v3(.62f,.56f,.54f),N.y*.5f+.5f)*(.62f*a);
   V c=m.c*lit*.62f; if(m.sss>.2f)c=c+m.c*m.c*v3(1.f,.55f,.25f)*(.35f*m.sss*(1-df)*a);
   V hv=norm(L-rd);F spc=powf(cl(dot(N,hv)),m.gl)*sh*m.sp*1.5f;V rr=rd-N*(2*dot(N,rd));F fr=m.rf+(1-m.rf)*powf(cl(1+dot(N,rd)),5)*(m.rf>0?.35f:0.f);F oc=cl(a*1.1f);
   c=c*(1-fr)+v3(1,.95f,.88f)*spc+env(rr)*(fr*oc); C=c;al=1;}
  else if(gs>0&&tg<1e8f&&!solo){V p=ro+rd*tg;F R=hypotf(p.x,p.z);if(R<3.4f){F sh=shadow(p+v3(0,.004f,0),L,4);F a=0;for(int i=1;i<7;i++){F hh=.06f*i;a+=max(0.f,hh-mapa(p+v3(0,hh,0)).d)/hh/6;}F q=cl(.55f*(1-sh)+.75f*a)*.75f*ss(3.3f,1.6f,R);al=q;}}return Sm{C,al};};
 vector<Sm> P1(WW*HH);
 #pragma omp parallel for schedule(dynamic,2)
 for(int y=0;y<HH;y++)for(int x=0;x<WW;x++)P1[y*WW+x]=samp(x,y,AA>1?.25f:.5f,AA>1?.25f:.5f);
 auto lu=[&](int x,int y){x=max(0,min(WW-1,x));y=max(0,min(HH-1,y));Sm&q=P1[y*WW+x];F l=min(1.2f,.3f*q.c.x+.6f*q.c.y+.1f*q.c.z);return sqrtf(max(l,0.f))*.9f+q.a;};
 #pragma omp parallel for schedule(dynamic,2)
 for(int y=0;y<HH;y++)for(int x=0;x<WW;x++){Sm q0=P1[y*WW+x];V C=q0.c;F al=q0.a;F nA=1;
  if(AA>1){F l=lu(x,y),d=max(max(fabsf(l-lu(x-1,y)),fabsf(l-lu(x+1,y))),max(fabsf(l-lu(x,y-1)),fabsf(l-lu(x,y+1))));if(d>.035f){F J[3][2]={{.75f,.25f},{.25f,.75f},{.75f,.75f}};for(auto&j:J){Sm q=samp(x,y,j[0],j[1]);C=C+q.c;al+=q.a;}nA=4;}}
  F a=al/nA;V c=al>0?C*(1/al):v3(0,0,0);auto tm=[](F x){x*=.92f;x=x*(2.51f*x+.03f)/(x*(2.43f*x+.59f)+.14f);return (int)(255*powf(cl(x),1/2.2f)+.5f);};
  unsigned char*q=&o[(y*WW+x)*4];q[0]=tm(c.x*1.02f);q[1]=tm(c.y*.945f);q[2]=tm(c.z);q[3]=(int)(255*cl(a)+.5f);}
 FILE*fp=fopen(v[1],"wb");fprintf(fp,"%d %d\n",WW,HH);fwrite(o.data(),1,o.size(),fp);fclose(fp);}
