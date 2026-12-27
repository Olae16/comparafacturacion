// Flan de huevo (n04): trazador de rayos propio (campos de distancia). Motor (luz, ruido, cámara) de n03_leche_frita y n01_pastel_patata;
// flan, caramelo (absorción por grosor), flanera, agua, bol y baño María, nuevos.  g++ -O3 -march=native -ffast-math -fopenmp 3d/flan.cpp -o build/flan
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <map>
#include <string>
#include <vector>
#include <array>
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
int scene,comp;F cuch,ang,jig,goteo,charco,cuna,poros,boc,nivel,tost,azuc,chorro,mez,agua,hierve,alza,cuchi;V off;static thread_local bool SECO=false;
enum{NADA,PLATO,RIM,FLAN,CARA,ACERO,MANGO,OLLA,MOLDE,MADERA,MEZ,YEMA,CLARA,AGUA,AZU,FUENTE,BOL,LECHE};
struct H{F d;int m;}; static inline void U(H&h,F d,int m){if(d<h.d){h.d=d;h.m=m;}}
static thread_local F LT=0;static thread_local V LB={1,1,1};static thread_local F LD=0;static thread_local V LP;
static const F HF=.80f,R0=.99f,R1=.80f,YP=.054f; // alto y radios del flan; altura de la loza
// ---------- goterones: ángulo, media anchura, hasta dónde bajan (0 = no baja, 1 = llega al plato)
static const F GO[11][3]={{.35f,.085f,.62f},{.92f,.12f,1.05f},{1.42f,.075f,.45f},{1.93f,.13f,1.05f},{2.38f,.08f,.70f},{2.86f,.11f,1.05f},{3.4f,.09f,.5f},{3.95f,.12f,1.05f},{4.6f,.08f,.6f},{5.2f,.12f,1.05f},{5.85f,.09f,.75f}};
static F grosor(V l,F r){ // grosor del caramelo sobre la piel del flan
 F a=atan2f(l.z,l.x);if(a<0)a+=6.28318f;F y=l.y;
 F ond=.045f*sinf(a*5+.7f)+.03f*sinf(a*9+2.1f);F th=.036f*ss(HF-.17f+ond*.9f,HF-.05f+ond*.5f,y);
 for(auto&g:GO){F da=a-g[0];if(da>3.14159f)da-=6.28318f;if(da<-3.14159f)da+=6.28318f;F u=da*max(r,.5f)+.022f*sinf(y*9+g[0]*7);F yi=HF-HF*g[2]*goteo;F w=g[1]*(1+.75f*ss(HF-.26f,HF,y)+(g[2]>1?.7f*ss(.20f,.0f,y):0.f));if(fabsf(u)>w||r<.45f)continue;
  F v=max(0.f,yi+w-y);F q=(u*u+v*v)/(w*w);if(q<1){F t=(.032f+.026f*ss(.30f,.0f,y-yi))*sqrtf(1-q)*ss(.45f,.72f,r);th=max(th,t)+.35f*min(th,t)*0;}}
 return th;}
static void dflan(V p,H&h){V l=p-v3(0,YP,0);if(l.y>2.2f||hypotf(l.x,l.z)>1.8f){U(h,max(l.y-HF-.1f,hypotf(l.x,l.z)-1.2f),FLAN);return;}
 F e=powf(cl(l.y/HF,0,1.2f),1.5f);l.x-=jig*.105f*e;l.z-=jig*.035f*e;l.y/=1+.018f*jig*jig*.5f*(1)-.012f*fabsf(jig);
 F r=hypotf(l.x,l.z);F y=l.y;F R=mixf(R0,R1,cl(y/HF,-.1f,1.1f))-.02f*sinf(3.1416f*cl(y/HF))*-1.f;F rd=.085f;F sag=.020f*(1-cl(r*r/(R1*R1)));
 F dx=(r-R)*.975f+rd,dy=max(y-(HF-sag)+rd,-y-.0f+rd-.08f);F d0=min(max(dx,dy),0.f)+hypotf(max(dx,0.f),max(dy,0.f))-rd;d0-=.004f*(noise(l*7.f)-.5f);
 if(d0>.16f){U(h,d0*.85f-.03f,FLAN);return;}
 F th=grosor(l,r);{F tp=ss(HF-.10f,HF-.03f,y);th+=tp*.0028f*(sinf(l.x*5+1.3f*sinf(l.z*4+1))*sinf(l.z*6+l.x*2)+.6f*sinf(l.x*11-l.z*7));}F d=d0-th;F cut=-9;
 if(boc>0){ // hueco de la cuchara, con las marcas de la pasada
  V c={.30f,HF+.10f,.80f};V q=l-c;F ca=.90f,sa=.43f;V k={(q.x*ca+q.z*sa)/.50f,q.y/.56f,(-q.x*sa+q.z*ca)/.42f};F kl=len(k);cut=-(kl-1)*.42f-.010f*sinf(k.x*9+k.y*3)*.5f-.012f*(noise(l*6.f)-.5f);}
 if(cuna>0){ // cuña que falta, dos caras limpias
  F a1=.90f,a2=2.02f;V c={cosf((a1+a2)/2)*.10f,0,sinf((a1+a2)/2)*.10f};F X=l.x-c.x,Z=l.z-c.z;F w1=X*-sinf(a1)+Z*cosf(a1),w2=X*sinf(a2)-Z*cosf(a2);F wb=.010f*(noise(v3(l.x*4,l.y*4,l.z*4))-.5f);cut=max(cut,-smin(-min(w1,w2),-9,.01f)*1.f+wb);cut=min(w1,w2)+wb;}
 bool in=cut>d;if(in){d=-smin(-d,-cut,.022f);
  if(poros>0&&d<.12f){for(int o=0;o<2;o++){F f=o?17.f:9.5f;V q={l.x*f,l.y*f*1.15f+o*3.3f,l.z*f};W w=worley(q);F rr=(.24f+.25f*(((w.id>>5)&15)/15.f))*((((w.id>>10)&7)>(o?3u:1u))?1.f:0.f)*poros;F b=(rr-w.f1)/f;d=max(d,b);}}}
 F k=(in&&boc+cuna>0)?.72f:.55f;if(d*k<h.d){h.d=d*k;LP=l;LD=in?-d0:0;LT=in?0:th*1.55f+.036f*ss(HF-.13f,HF-.02f,y)*ss(.012f,.030f,th)*(.75f+.7f*noise(l*3.1f));h.m=(!in&&th>.0025f)?CARA:FLAN;if(in&&d0>-.010f&&th>.004f){h.m=CARA;LT=.075f;}LB=v3(.86f,.52f,.10f);}}
static F loza(F r){return .03f+.17f*ss(1.10f,1.60f,r);}
static F plato(V p,H&h,F R=1.58f){F r=hypotf(p.x,p.z);F yp=loza(r);F d=max(fabsf(p.y-yp)-.024f,r-R);F e=d*.75f-.008f;if(e<h.d){h.d=e;h.m=r>R-.07f?RIM:PLATO;}U(h,max(max(p.y-yp,.004f-p.y),r-1.06f)*.75f,PLATO);return yp;}
static void charc(V p,H&h){if(charco<=0||p.y>.45f)return;F r=hypotf(p.x,p.z);if(r>1.6f)return;F a=atan2f(p.z,p.x);F lob=.55f+.45f*sinf(a*3+.4f)*sinf(a*2+1.9f)+.22f*sinf(a*5+1.f);
 F lv=YP+.012f+charco*(.040f+.030f*lob);lv+=.030f*ss(.17f,.0f,fabsf(r-R0-.03f))*charco;F base=loza(r)+.03f;F lim=1.06f+charco*(.17f+.09f*lob);lv-=.10f*ss(lim-.09f,lim+.03f,r);F d=max((p.y-lv)*.6f,max(loza(r)-.012f-p.y,r-1.50f));if(d<h.d){h.d=d;h.m=CARA;LT=max(.004f,lv-base)*1.0f;LB=v3(.93f,.90f,.84f);LP=p;}}
// ---------- cuchara con el bocado: mango a la derecha y arriba
static F cuenco(V q){V e={.38f,.15f,.26f};F k=len(v3(q.x/e.x,q.y/e.y,q.z/e.z));return (k-1)*k/max(1e-3f,len(v3(q.x/(e.x*e.x),q.y/(e.y*e.y),q.z/(e.z*e.z))));}
static void cuchara(V p,H&h){V q=p-off;F c=.985f,s=.17f;q=v3(q.x*c+q.y*s,-q.x*s+q.y*c,q.z);F bb=len(v3(max(fabsf(q.x)-.42f,0.f),max(fabsf(q.y)-.45f,0.f),max(fabsf(q.z)-.3f,0.f)));
 V a={.35f,.0f,0},b={.60f,.12f,-.02f},d={3.4f,1.10f,-.75f};U(h,smin(caps(q,a,b,.040f,.036f),caps(q,b,d,.036f,.075f),.002f),ACERO);if(bb>.2f){U(h,bb,ACERO);return;}
 F k=cuenco(q);U(h,max(fabsf(k)-.011f,q.y)*.7f,ACERO);
 V u=q-v3(-.015f,.035f,0);u.x-=jig*.10f*max(0.f,u.y);F n=noise(q*6.f+v3(3,1,2))-.5f;
 F kl=len(v3(u.x/.335f,u.y/.27f,u.z/.232f));F dd=(kl-1)*.23f-.020f*n; // bocado: cuchara por debajo, cara de arriba con su caramelo y un lado cedido
 V ce={-.40f,.24f,.17f};dd=-smin(-dd,(len(v3((u.x-ce.x)/.34f,(u.y-ce.y)/.26f,(u.z-ce.z)/.26f))-1)*.27f,.05f);
 F tp=u.y+.24f*u.x+.16f*u.z-.175f-.05f*n-.05f*u.x*u.x;F body=-smin(-dd,-tp,.055f);
 F ed=.030f*sinf(q.x*17+q.z*9)+.02f*sinf(q.z*23);F th=.030f*ss(-.115f+ed,-.045f+ed,tp);{V t=u-v3(.12f,0,.17f);F w=.052f;F v=max(0.f,-.02f-u.y);F k2=(t.x*t.x+v*v)/(w*w);if(k2<1&&u.z>0)th=max(th,.040f*sqrtf(1-k2)*ss(.03f,-.05f,tp));}
 {F rr=hypotf(q.x/.36f,q.z/.24f);F po=max(max(q.y+.052f,k),(rr-1)*.2f)*.7f;if(po<h.d){h.d=po;h.m=CARA;LT=.055f;LB=v3(.5f,.5f,.5f);LP=q;}} // caramelo que se junta en la cuchara
 F dt=(body-th)*.55f;if(dt<h.d){h.d=dt;LP=q;LD=th>.002f?0:.2f;LT=th*1.9f;h.m=th>.0025f?CARA:FLAN;LB=v3(.86f,.52f,.10f);}}
// ---------- flanera de metal, boca arriba (y = 0 es el fondo); liso, con reborde
static const F HM=.90f;
static void flanera(V q,H&h,F esc=1){F r=hypotf(q.x,q.z);if(r>2.4f||q.y>1.9f||q.y<-1.f){U(h,max(max(r-1.15f,q.y-1.f),-q.y),MOLDE);return;}F R=mixf(.84f,1.04f,q.y/HM);F o=max(max((r-R)*.97f,q.y-HM),-q.y),in=max((r-R+.035f)*.97f,.035f-q.y);F d=max(o,-in)-.006f;if(d*.85f<h.d){h.d=d*.85f;h.m=MOLDE;}
 F t=hypotf(r-1.055f,q.y-HM)-.036f;U(h,t,MOLDE);for(int i=0;i<2;i++){F y=.22f+.42f*i;U(h,(hypotf(r-mixf(.84f,1.04f,y/HM),q.y-y)-.016f)*.9f,MOLDE);}}
static void llenado(V q,F lv,int m,H&h){F r=hypotf(q.x,q.z);F R=mixf(.84f,1.04f,q.y/HM)-.03f;F y=lv+.012f*ss(.10f,.0f,R-r);F d=max(q.y-y,r-R)*.7f;if(d<h.d){h.d=d;h.m=m;LP=q;LD=.2f;LT=m==CARA?.10f:0;LB=v3(.8f,.8f,.78f);}}
static void hilo(V p,V c,F r0,F y0,int m,H&h){F w=.014f*sinf(p.y*8+ang*7);F q=hypotf(p.x-c.x+w,p.z-c.z);F d=max(q-(r0+.012f*p.y),max(y0-p.y,p.y-3.2f))*.8f;if(d<h.d){h.d=d;h.m=m;LT=.05f;LB=v3(.95f,.62f,.20f);LP=p;}}
static void cazo(V p,H&h){F r=hypotf(p.x,p.z);F out=max(max(r-1.20f,p.y-.66f),-p.y),in=max(r-1.13f,-(p.y-.06f));U(h,max(out,-in)-.008f,OLLA);U(h,hypotf(r-1.17f,p.y-.66f)-.035f,OLLA);U(h,caps(p,v3(1.15f,.58f,.20f),v3(3.0f,.90f,.55f),.075f,.10f),MANGO);
 F y=.21f+.010f*sinf(r*13-ang*2+2*noise(p*2.f))+.012f*(noise(v3(p.x*4,ang,p.z*4))-.5f);F d=max(p.y-y,r-1.125f)*.6f;if(d<h.d){h.d=d;h.m=CARA;LT=mixf(.012f,.085f,tost)*(.8f+.4f*noise(v3(p.x*2.2f,ang*.25f,p.z*2.2f)));LB=v3(.93f,.88f,.78f);LP=p;}
 if(azuc>0){F n=.12f*noise(p*4.f)+.03f*noise(p*24.f);F q=hypotf(p.x+.05f,p.z+.05f)/(.95f*sqrtf(azuc));F t=.21f+(.26f*azuc)*(1-q*q)+n*azuc-.06f;d=max(p.y-t,r-1.12f)*.5f;if(d<h.d){h.d=d;h.m=AZU;LP=p;}}
 if(tost>.5f||azuc<.3f){W w=worley(v3(p.x*6,.5f,p.z*6));F ph=h1(w.id&1023,3,4)+ang*.35f;ph-=floorf(ph);F rr=.055f*sinf(3.14f*ph)*(((w.id>>4)&3)>1);if(rr>.006f&&r<1.0f){F e=(hypotf(w.f1/6,p.y-y+.02f)-rr)*.6f;if(e<h.d){h.d=e;h.m=CARA;LT=mixf(.008f,.05f,tost);LB=v3(.95f,.85f,.65f);LP=p;}}}}
// ---------- bol con huevos, azúcar y leche; cuchara de madera que remueve sin batir
static void bol(V p,H&h){F r=hypotf(p.x,p.z);F al=.92f;F Rr=1.38f*(.58f+.42f*sqrtf(cl(p.y/al)));F o=max(max(r-Rr,p.y-al),-p.y),in=max(r-Rr+.07f,.07f-p.y);U(h,max(o,-in)*.65f-.006f,BOL);U(h,hypotf(r-1.35f,p.y-al)-.042f,RIM);
 F lv=nivel;F a=atan2f(p.z,p.x)+ang;F y=lv+.016f*sinf(r*13-a*2+1.5f*noise(p*2.f))*mez*ss(.05f,.4f,r)*ss(1.2f,.9f,r);F d=max(p.y-y,r-Rr+.05f)*.6f;if(d<h.d){h.d=d;h.m=mez>0?MEZ:CLARA;LP=p;}
 if(mez<=0){static const F Y[4][2]={{-.42f,.30f},{.30f,.42f},{-.18f,-.38f},{.50f,-.22f}};for(int i=0;i<4;i++){V c={Y[i][0]*1.05f,lv-.02f,Y[i][1]*1.05f};V q=p-c;F dd=(len(v3(q.x/.30f,q.y/.20f,q.z/.30f))-1)*.19f;if(dd<h.d+.06f){F s=smin(h.d,dd,.03f);if(dd<h.d)h.m=YEMA;h.d=s*.9f;LP=q;}}
  if(azuc>0){F q=hypotf(p.x-.02f,p.z-.02f)/(.52f);F t=lv-.05f+azuc*.42f*(1-q)+.025f*noise(p*22.f)*azuc;d=max(p.y-t,q*.52f-.55f)*.5f;if(d<h.d){h.d=d;h.m=AZU;LP=p;}F w=hypotf(p.x-.02f,p.z-.02f);W c=worley(v3(p.x*26,p.y*13+ang*6,p.z*26));if(w<.10f&&p.y>lv&&azuc<.98f){F e=max(c.f1/26-.012f,w-.09f)*.5f;U(h,max(e,.0f),AZU);}else if(azuc<.98f&&p.y>lv)U(h,max(w-.085f,.01f)*.6f,AZU);}}
 if(chorro>0)hilo(p,v3(-.50f,0,-.10f),.050f,lv-.03f,LECHE,h);
 if(mez>0){F ca=cosf(ang),sa=sinf(ang);V t={.12f+ca*.48f,lv+.0f,.02f+sa*.40f},e={1.25f,1.75f,-.60f};V dd=norm(e-t);U(h,caps(p,t,e,.045f,.058f),MADERA);V l=p-t;F al2=dot(l,dd);V pr=l-dd*al2;U(h,(sqrtf(dot(pr,pr)/(.19f*.19f)+(al2-.05f)*(al2-.05f)/(.28f*.28f))-1)*.12f,MADERA);}}
// ---------- baño María: fuente honda, flanera con la crema y agua hasta media altura
static const F FX=1.50f,FZ=1.36f;
static void bano(V p,H&h){F o=box(p,v3(0,.30f,0),v3(FX+.08f+.06f*p.y,.30f,FZ+.08f+.06f*p.y),.16f),in=box(p,v3(0,.46f,0),v3(FX+.05f*p.y,.40f,FZ+.05f*p.y),.13f);U(h,max(o,-in)*.8f,FUENTE);{F e=box(v3(p.x,0,p.z),v3(0,0,0),v3(FX+.10f,1,FZ+.10f),.19f);U(h,hypotf(e,p.y-.585f)-.04f,RIM);for(int s=-1;s<2;s+=2)U(h,box(p,v3(s*(FX+.22f),.56f,0),v3(.16f,.038f,.36f),.03f),RIM);}
 V q=p-v3(0,.07f,0);flanera(q,h);llenado(q,.78f,MEZ,h);
 if(agua>0&&!SECO){F r=hypotf(p.x,p.z);F y=.07f+agua*.43f;y+=.006f*sinf(p.x*7+ang*1.7f)*sinf(p.z*6-ang*1.3f);if(chorro>0){F c=hypotf(p.x+1.22f,p.z-.92f);y+=.022f*sinf(c*30-ang*8)*ss(.9f,.1f,c);}
  if(hierve>0){y+=hierve*.045f*(noise(v3(p.x*6,ang*2.2f,p.z*6))-.4f);W w=worley(v3(p.x*6.5f+.3f*sinf(ang),.5f,p.z*6.5f));F ph=h1(w.id&1023,3,4)+ang*.55f;ph-=floorf(ph);F rr=hierve*(.035f+.045f*(((w.id>>4)&7)/7.f))*sinf(3.14f*ph);if(rr>.01f&&r>1.03f){F e=(hypotf(w.f1/6.5f,p.y-y)-rr)*.55f;if(max(fabsf(p.x)-FX,fabsf(p.z)-FZ)<-.05f)U(h,e,AGUA);}}
  F d=max(max(p.y-y,.10f-p.y),box(p,v3(0,.4f,0),v3(FX+.03f,.5f,FZ+.03f),.13f))*.7f;U(h,d,AGUA);if(chorro>0){F w=.010f*sinf(p.y*9+ang*7);U(h,max(hypotf(p.x+1.22f+w,p.z-.92f)-.050f-.012f*p.y,max(y-.03f-p.y,p.y-3.2f))*.8f,AGUA);}}
}
static H mapa(V p){H h{1e9f,NADA};
 if(scene==1){plato(p,h);charc(p,h);dflan(p,h);if(cuch>0)cuchara(p,h);if(alza>0){V q=p-v3(0,YP+.02f+HM+(alza-.02f)*2.0f,0);F s=.22f*ss(.05f,.6f,alza);V k={q.x*cosf(s)+q.y*sinf(s),-(-q.x*sinf(s)+q.y*cosf(s)),q.z};flanera(k,h);}}
 if(scene==3)cazo(p,h);
 if(scene==4){flanera(p,h);F r=hypotf(p.x,p.z);if(nivel>0){F lv=nivel+(chorro>0?.02f*sinf(r*22-ang*6)*ss(.6f,.1f,r):0);llenado(p,lv,nivel>.5f?FLAN:CARA,h);}if(chorro>0)hilo(p,v3(-.12f,0,.05f),.048f,nivel-.02f,CARA,h);
  if(cuchi>0){F c=cosf(ang),s=sinf(ang);V l={p.x*c+p.z*s,p.y,-p.x*s+p.z*c};l.x-=.965f;V b={l.x-.16f*(l.y-.5f),l.y,l.z};F bl=max(max(fabsf(b.x)-.010f,fabsf(b.y-.95f)-.55f),fabsf(b.z)-.085f+.03f*ss(.8f,.4f,b.y));U(h,bl*.8f,ACERO);U(h,caps(l,v3(.16f,1.50f,0),v3(.34f,2.45f,0),.075f,.085f),MANGO);}}
 if(scene==5)bol(p,h);
 if(scene==6)bano(p,h);
 return h;}
static void prepara(){}
static V nrm(V p,F e){V n={mapa(p+v3(e,0,0)).d-mapa(p-v3(e,0,0)).d,mapa(p+v3(0,e,0)).d-mapa(p-v3(0,e,0)).d,mapa(p+v3(0,0,e)).d-mapa(p-v3(0,0,e)).d};return norm(n+v3(0,1e-6f,0));}
static F shadow0(V o,V d,F k){F r=1,t=.02f;for(int i=0;i<46&&t<4;i++){F q=mapa(o+d*t).d;if(q<.0006f)return 0;r=min(r,k*q/t);t+=cl(q,.014f,.22f);}return r*r*(3-2*r);}
static F shadow(V o,V d,F k){return shadow0(o,d,k);}
static F ao(V p,V n){F s=0,w=1;for(int i=1;i<6;i++){F h=.028f*i*i*.55f+.008f;s+=w*max(0.f,h-mapa(p+n*h).d);w*=.62f;}return cl(1-2.5f*s);}
static V env(V r){F up=r.y;V c=mix(v3(.16f,.12f,.11f),v3(.42f,.36f,.33f),cl(up*.5f+.5f));F bx=ss(.40f,.56f,up)*ss(-.95f,-.75f,r.x)*ss(.30f,.05f,r.x);F b2=ss(.25f,.4f,r.x)*ss(.1f,.25f,up)*ss(.75f,.6f,up)*ss(.2f,-.1f,r.z);return c+v3(1,.95f,.86f)*(2.3f*bx)+v3(.9f,.8f,.7f)*(.8f*b2);}
static V hexl(unsigned h){auto f=[](F c){return powf(c/255,2.2f);};return{f(h>>16&255),f(h>>8&255),f(h&255)};}
struct M{V c;F sp,gl,sss,rf,tr;}; // color, especular, brillo, translucidez, reflejo, borde translúcido
static V absor(V b,F t){V a=hexl(0xEFA62E),c=hexl(0xC9760F),d=hexl(0x96500A),e=hexl(0x5C2C06);V k=mix(b,a,ss(0,.012f,t));k=mix(k,c,ss(.008f,.030f,t));k=mix(k,d,ss(.026f,.058f,t));return mix(k,e,ss(.055f,.11f,t));} // ámbar según el grosor
static M mat(int id,V p){M m{{.5f,.5f,.5f},.3f,30,0,0,0};V q=p;switch(id){
 case PLATO:{F r=hypotf(p.x,p.z);m.c=hexl(0xF8F6F1);if(fabsf(r-1.44f)<.010f)m.c=hexl(0x4C2160);m.sp=.5f;m.gl=120;m.rf=.10f;break;} case BOL:m.c=hexl(0xF4F3EF);m.sp=.5f;m.gl=120;m.rf=.10f;break;
 case RIM:m.c=hexl(0x4C2160);m.sp=.8f;m.gl=140;m.rf=.12f;break; case FUENTE:m.c=hexl(0xF1EEE6);m.sp=.5f;m.gl=120;m.rf=.10f;break;
 case FLAN:{F n=noise(LP*4.f);V piel=mix(hexl(0xF9B142),hexl(0xF39C2C),n),dentro=mix(hexl(0xFFD684),hexl(0xFCC765),cl(n*1.1f-.05f));if(LD>0){m.c=mix(hexl(0xD98A1C),dentro,ss(.0f,.075f,LD));m.sp=1.1f;m.gl=70;m.rf=.08f;}else{F y=cl(LP.y/HF);m.c=mix(piel,hexl(0xDF8F1C),.60f*ss(.45f,1.f,y+.10f*(noise(LP*3.f)-.5f)));m.sp=1.3f;m.gl=95;m.rf=.11f;}m.sss=.60f;m.tr=1;break;}
 case CARA:{m.c=absor(LB,LT);m.sp=2.4f;m.gl=240;m.sss=.40f;m.rf=.09f;m.tr=.35f;break;}
 case MEZ:{F r=hypotf(q.x,q.z),a=atan2f(q.z,q.x)+ang;F s=.5f+.5f*sinf(r*9-a*2+4*noise(q*2.2f));V am=hexl(0xF6B63A),cr=hexl(0xFFE9AE);F k=scene==5?mez:1;m.c=mix(mix(am,hexl(0xFFF3D6),s*ss(0,.4f,k)*(1-ss(.6f,1.f,k))),cr,ss(.3f,1.f,k)*.85f);m.sp=1.f;m.gl=110;m.sss=.5f;m.rf=.09f;break;}
 case YEMA:m.c=mix(hexl(0xF79A12),hexl(0xFBB228),cl(LP.y*4+.3f));m.sp=1.6f;m.gl=170;m.sss=.5f;m.rf=.11f;m.tr=.5f;break; case CLARA:m.c=mix(hexl(0xF3EBC8),hexl(0xF0E2A8),noise(q*3.f));m.sp=1.4f;m.gl=150;m.sss=.4f;m.rf=.13f;break;
 case LECHE:m.c=hexl(0xFFFCF4);m.sp=.8f;m.gl=90;m.sss=.5f;m.rf=.05f;break; case AZU:m.c=mix(hexl(0xFFFDFA),hexl(0xEFE7DC),noise(q*60.f));m.sp=.8f;m.gl=40;m.sss=.45f;m.rf=.03f;break;
 case AGUA:m.c=hexl(0x9CCDE0);m.sp=2.2f;m.gl=200;m.sss=.4f;m.rf=.16f;break;
 case ACERO:m.c=hexl(0xA8B0B8);m.sp=1;m.gl=90;m.rf=.55f;break; case MOLDE:m.c=hexl(0x7F878F);m.sp=1.4f;m.gl=70;m.rf=.42f;break; case OLLA:m.c=hexl(0x868E96);m.sp=1.4f;m.gl=80;m.rf=.40f;break;
 case MANGO:m.c=hexl(0x2B2A2C);m.sp=.6f;m.gl=60;m.rf=.10f;break;
 case MADERA:{F g=noise(v3(q.x*6+q.y*3,q.y*5,q.z*26));m.c=mix(hexl(0xC98A4B),hexl(0xE0AC6C),g);m.sp=.2f;m.gl=20;break;}}
 return m;}
int main(int n,char**v){for(int i=2;i<n;i++){char*e=strchr(v[i],'=');*e=0;A[v[i]]=atof(e+1);}
 scene=P("scene",1);comp=P("comp",0);cuch=P("cuch",0);ang=P("ang",0);jig=P("jig",0);goteo=P("goteo",1);charco=P("charco",1);cuna=P("cuna",0);poros=P("poros",0);boc=P("boc",0);nivel=P("nivel",.3);tost=P("tost",1);azuc=P("azuc",0);chorro=P("chorro",0);mez=P("mez",0);agua=P("agua",0);hierve=P("hierve",0);alza=P("alza",0);cuchi=P("cuchi",0);
 off={P("ox",0),P("oy",0),P("oz",0)};int WW=P("w",540),HH=P("h",480),AA=P("aa",2);F az=P("az",-24)*M_PI/180,el=P("el",34)*M_PI/180,dist=P("dist",9),fov=P("fov",24);V ta={P("tx",0),P("ty",.35f),P("tz",0)};int solo=P("solo",0);F gs=P("suelo",1);
 prepara();
 V ro=ta+v3(sinf(az)*cosf(el),sinf(el),cosf(az)*cosf(el))*dist,f=norm(ta-ro),r=norm(cross(f,v3(0,1,0))),u=cross(r,f);F s=tanf(fov*M_PI/360);
 V L=norm(v3(P("lx",-.62f),.95f,P("lz",.42f)));V L2=norm(v3(.75f,.5f,-.55f));V L3=norm(v3(.45f,.35f,.8f));
 vector<unsigned char> o(WW*HH*4);
 struct Sm{V c;F a;}; auto samp=[&](int x,int y,F jx,F jy){V C={0,0,0};F al=0;F px=((x+jx)/WW*2-1)*s,py=(1-(y+jy)/HH*2)*s*HH/WW;V rd=norm(f+r*px+u*py);
  F t=dist-4.2f;bool hit=false;H h{0,0};F tg=rd.y<0?-ro.y/rd.y:1e9f;for(int i=0;i<260&&t<dist+4.5f;i++){h=mapa(ro+rd*t);if(h.d<.0007f){hit=true;break;}t+=h.d;if(t>tg)break;}
  if(hit&&t<tg+.01f){V p=ro+rd*t;V N=nrm(p,.0022f);h=mapa(p);M m=mat(h.m,p);
   if(h.m==AGUA){SECO=true;V r2=norm(rd-N*.22f);F t2=.004f;H g{0,0};for(int i=0;i<90&&t2<2.5f;i++){g=mapa(p+r2*t2);if(g.d<.001f)break;t2+=g.d;}V p2=p+r2*t2;V N2=nrm(p2,.003f);mapa(p2);M m2=mat(g.m,p2);F a2=ao(p2,N2);SECO=false;V ca=m2.c*(.55f+.45f*cl(dot(N2,L)))*(.4f+.6f*a2);F q=1-expf(-1.1f*t2);m.c=mix(ca*v3(.86f,.96f,1.f),hexl(0x5BA6C8),.22f+.5f*q);}F sh=shadow(p+N*.006f,L,9),a=ao(p,N);F fin=m.tr>0?cl(1+mapa(p-N*.22f-L*.10f).d/.26f):0;F nl=dot(N,L);F df=cl(nl)*sh;F wr=cl((nl+.6f)/1.6f)*(.45f+.55f*sh);F dif=mixf(df,wr,m.sss);
   V lit=v3(1,.93f,.82f)*(2.55f*dif)+v3(1,.78f,.6f)*(.5f*cl(dot(N,L2)))*a+v3(1,.9f,.8f)*(.62f*cl(dot(N,L3)*.7f+.3f)*a)+mix(v3(.34f,.24f,.20f),v3(.62f,.56f,.54f),N.y*.5f+.5f)*(.62f*a);
   V c=m.c*lit*.62f; if(m.sss>.2f)c=c+m.c*m.c*v3(1.f,.55f,.25f)*(.35f*m.sss*(1-df)*a);
   c=c+m.c*v3(1.f,.70f,.30f)*(.40f*fin*m.tr);V hv=norm(L-rd);F spc=powf(cl(dot(N,hv)),m.gl)*sh*m.sp*1.5f;V rr=rd-N*(2*dot(N,rd));F fr=m.rf+(1-m.rf)*powf(cl(1+dot(N,rd)),5)*(m.rf>0?.35f:0.f);F oc=cl(a*1.1f);
   c=c*(1-fr)+v3(1,.95f,.88f)*spc+env(rr)*(fr*oc); C=c;al=1;}
  else if(gs>0&&tg<1e8f&&!solo){V p=ro+rd*tg;F R=hypotf(p.x,p.z);F Rm=scene<3?2.6f:3.3f;if(R<Rm){F sh=shadow(p+v3(0,.004f,0),L,4);F a=0;for(int i=1;i<7;i++){F hh=.06f*i;a+=max(0.f,hh-mapa(p+v3(0,hh,0)).d)/hh/6;}F q=cl(.55f*(1-sh)+.75f*a)*.75f*ss(Rm,scene<3?1.5f:1.6f,R);al=q;}}return Sm{C,al};};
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
