// Leche frita (n03): trazador de rayos propio (campos de distancia). Motor (luz, ruido, cámara) de n01_pastel_patata y n01_espinacas_crema; porciones, crema,
// plato, cazo, fuente, rebozado y sartén, nuevos.  g++ -O3 -march=native -ffast-math -fopenmp 3d/leche.cpp -o build/leche ; ./leche salida clave=valor…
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
int scene,comp;F az_,cuch,ang,jig,wet,leche,nivel,mante,choro,maiz,corta,sube,reb,harin,huev,dorado,burb,lleno,tapa;V off;
enum{NADA,PLATO,RIM,CREMA,CORTEZA,ACERO,MANGO,OLLA,SARTEN,MADERA,LECHE,HARINA,HUEVO,ACEITE,CANELA,PIEL,FUENTE,BURB,BOL,CRUDO,AZU,FILM};
struct H{F d;int m;}; static inline void U(H&h,F d,int m){if(d<h.d){h.d=d;h.m=m;}}
static thread_local V LP;static thread_local int LID=0;static thread_local F LD=0;
// ---------- porción: caja blanda; corteza fina con granos de azúcar; por el corte asoma la crema, que abomba y cede
struct Pz{V c,ex,ey,ez,h;F cut;int id,tipo;F gol;}; // tipo 0 frita, 1 crema sin rebozar, 2 enharinada, 3 con huevo
static vector<Pz> PZ;
static Pz pieza(V c,F yaw,F pit,F rol,V h,F cut,int id,int tipo=0,F gol=1){F cy=cosf(yaw),sy=sinf(yaw),cp=cosf(pit),sp=sinf(pit),cr=cosf(rol),sr=sinf(rol);V ex=v3(cy*cp,sp,sy*cp),e0=norm(v3(-cy*sp,cp,-sy*sp)),z0=cross(ex,e0);return{c,ex,e0*cr+z0*sr,z0*cr-e0*sr,h,cut,id,tipo,gol};}
static F granos(V l,F&w){
 V p=l*39.f;int X=floorf(p.x),Y=floorf(p.y),Z=floorf(p.z);F bd=9;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){int x=X+i,y=Y+j,z=Z+k;unsigned h=hs(x,y,z);if(((h>>24)&255)/255.f>az_*.40f)continue;
  F dx=x+.15f+.7f*(h&255)/255.f-p.x,dy=y+.15f+.7f*((h>>8)&255)/255.f-p.y,dz=z+.15f+.7f*((h>>16)&255)/255.f-p.z,q=((h>>3)&7)/7.f-.5f,q2=((h>>11)&7)/7.f-.5f;F e=(max(fabsf(dx+q*dy),max(fabsf(dy-q*dx+q2*dz),fabsf(dz-q2*dy))))/(.7f+.6f*((h>>19)&7)/7.f);bd=min(bd,e);}
 w=ss(.40f,.27f,bd);return .0125f*w;}
static void dpieza(V p,const Pz&z,H&h){V u=p-z.c;F R=len(z.h)+.12f,q=dot(u,u);if(q>(R+.25f)*(R+.25f)){U(h,sqrtf(q)-R,CORTEZA);return;}
 V l={dot(u,z.ex),dot(u,z.ey),dot(u,z.ez)};F yy=(l.y+z.h.y);l.x-=jig*.10f*yy*(z.cut<9);l.z-=jig*.05f*yy*(z.cut<9);V s=l+v3(z.id*3.1f,z.id*1.7f,z.id*2.3f);
 F pil=.035f*(1-cl(l.x*l.x/(z.h.x*z.h.x)))*(1-cl(l.z*l.z/(z.h.z*z.h.z)));V hh=z.h;hh.y+=l.y>0?pil:0;
 F n=.035f*(noise(s*3.1f)-.5f)+.018f*(noise(s*8.f)-.5f);F d0=box(l,v3(0,0,0),hh,z.tipo==1?.035f:.095f)-(z.tipo==1?n*.35f:n);
 if(d0>.12f){U(h,d0*.85f,CORTEZA);return;}
 if(z.tipo){F e=z.tipo==1?0:z.tipo==2?.010f*(noise(s*17)-.3f)+.005f*noise(s*50):.004f*noise(s*9);F d=(d0-e)*.8f;if(d<h.d){h.d=d;h.m=z.tipo==1?CREMA:CRUDO;LP=l;LID=z.id+1000*z.tipo;LD=0;}return;}
 F g,gr=granos(s,g);W b=worley(s*6.5f);F bub=.013f*ss(.45f,.1f,b.f1)*(((b.id>>9)&3)/3.f);F ds=d0-bub-.005f*(noise(s*26)-.5f)-gr;
 if(z.cut<9){F wob=.030f*(noise(v3(l.y*7,z.id,l.z*7))-.5f)+.014f*(noise(v3(l.y*21,z.id,l.z*21))-.5f);F pc=l.x-z.cut-wob;{F sx=(l.z+z.h.z*.42f)/(z.h.z*.62f),sy=(l.y-z.h.y*.75f)/(z.h.y*1.5f);pc+=z.id==4?.13f*powf(max(0.f,1-sx*sx),2.f)*ss(1.f,.2f,fabsf(sy)):0;}F sh=max(max(ds,-(d0+.034f)),pc);sh=-smin(-sh,-(-(d0+.034f)>pc?-(d0+.034f):pc),.004f);
  F ry=cl(l.y/z.h.y,-1,1),rz=cl(l.z/z.h.z,-1,1);F cu=l.x-z.cut-.075f*(1-rz*rz*rz*rz)*(1-powf(fabsf(ry),4.f))-.085f*ss(.4f,-1.f,ry)*(1-rz*rz)+.035f*ss(.4f,1.f,ry)-.030f*(noise(v3(l.y*5,z.id+4.f,l.z*5))-.5f)-.008f*(noise(l*19.f)-.5f);
  {F sx=(l.z+z.h.z*.42f)/(z.h.z*.62f),sy=(l.y-z.h.y*.75f)/(z.h.y*1.5f);cu+=z.id==4?.17f*powf(max(0.f,1-sx*sx),2.f)*ss(1.05f,.25f,fabsf(sy)):0;}F cr=-smin(-(d0+.026f),-cu,.05f);
  // lengua de crema que cede al pie del corte
  V t=l-v3(z.cut+.05f,-z.h.y+.01f,.22f*z.h.z);F te=1+.25f*sinf(l.z*11+z.id);t.x/=.20f*te;t.y/=.085f;t.z/=z.h.z*.66f;F lk=len(t);F le=(lk-1)*.085f;le=max(le,-(l.y+z.h.y));cr=smin(cr,le,.06f);
  if(sh*.75f<h.d){h.d=sh*.75f;h.m=CORTEZA;LP=s;LID=z.id;LD=d0;}if(cr*.75f<h.d){h.d=cr*.75f;h.m=CREMA;LP=s;LID=z.id;}
 }else if(ds*.75f<h.d){h.d=ds*.75f;h.m=CORTEZA;LP=s;LID=z.id;LD=g>.3f?.1f:0;}
}
static F plato(V p,H&h,F R=1.56f){F r=hypotf(p.x,p.z);F yp=.03f+.13f*ss(R*.62f,R*.98f,r);F d=max(fabsf(p.y-yp)-.024f,r-R);U(h,d*.75f-.008f,r>R-.075f?RIM:PLATO);return yp;}
// ---------- cuchara con el bocado: mango a la derecha y arriba
static F cuenco(V q){V e={.38f,.15f,.26f};F k=len(v3(q.x/e.x,q.y/e.y,q.z/e.z));return (k-1)*k/max(1e-3f,len(v3(q.x/(e.x*e.x),q.y/(e.y*e.y),q.z/(e.z*e.z))));}
static V giro(V p){V q=p-off;F c=.985f,s=.17f;return v3(q.x*c+q.y*s,-q.x*s+q.y*c,q.z);}
static Pz BOC;
static void cuchara(V p,H&h){V q=giro(p);F bb=len(v3(max(fabsf(q.x)-.42f,0.f),max(fabsf(q.y)-.4f,0.f),max(fabsf(q.z)-.3f,0.f)));
 V a={.35f,.0f,0},b={.60f,.12f,-.02f},c={3.4f,1.10f,-.75f};U(h,smin(caps(q,a,b,.040f,.036f),caps(q,b,c,.036f,.075f),.012f),ACERO);if(bb>.2f){U(h,bb,ACERO);return;}
 F k=cuenco(q);U(h,max(fabsf(k)-.011f,q.y)*.7f,ACERO);
 if(cuch>1){F rr=hypotf(q.x/.35f,q.z/.23f);F top=.075f*sqrtf(max(0.f,1-rr*rr))+.02f*(noise(q*8)-.5f)-.02f;F dc=max(max(q.y-top,q.y<0?k:-1.f),(rr-1)*.22f)*.6f;if(dc<h.d){h.d=dc;h.m=CREMA;LP=q;LID=77;}dpieza(q,BOC,h);}}
static void ramita(V p,V c,F yaw,F L,H&h){V u=p-c;F cy=cosf(yaw),sy=sinf(yaw);V l={u.x*cy+u.z*sy,u.y,-u.x*sy+u.z*cy};if(len(l)>L+.4f){U(h,len(l)-L-.2f,CANELA);return;}
 for(int s=-1;s<2;s+=2){F yy=l.y,zz=l.z-s*.052f;F a=atan2f(yy,zz*s),r=hypotf(yy,zz);F rr=.058f-.006f*a*.6f;F d=max(fabsf(r-rr)-.009f,fabsf(l.x)-L-.02f*s*.6f);d=min(d,max(fabsf(r-.028f)-.008f,fabsf(l.x)-L));if(d<h.d){h.d=d*.8f;h.m=CANELA;LP=l;}}}
static void piel(V p,V c,F yaw,F L,F curv,H&h){V u=p-c;F cy=cosf(yaw),sy=sinf(yaw);V l={u.x*cy+u.z*sy,u.y,-u.x*sy+u.z*cy};if(len(l)>L+.4f){U(h,len(l)-L-.2f,PIEL);return;}
 F y=l.y-curv*(.16f*cosf(l.x/L*2.4f)-.05f)+.25f*l.z*sinf(l.x/L*2.f)+.6f*l.z*l.z;F w=.095f*sqrtf(max(.02f,1-l.x*l.x/(L*L)))*(1+.1f*sinf(l.x*19));F d=hypotf(max(max(fabsf(l.z)-w,fabsf(l.x)-L),0.f),max(fabsf(y)-.012f,0.f))-.008f;if(d*.6f<h.d){h.d=d*.6f;h.m=PIEL;LP=v3(l.x,y,l.z);}}
static F lateral(V p){return 0;}
static void cazo(V p,H&h){F r=hypotf(p.x,p.z);F out=max(max(r-1.20f,p.y-.66f),-p.y),in=max(r-1.13f,-(p.y-.06f));U(h,max(out,-in)-.008f,OLLA);U(h,hypotf(r-1.17f,p.y-.66f)-.035f,OLLA);U(h,caps(p,v3(-1.15f,.58f,.35f),v3(-2.9f,.84f,.95f),.075f,.10f),MANGO);
 F a=atan2f(p.z,p.x)+ang;F esp=leche;F sp=sinf(r*15-a*2.f+1.5f*noise(p*2.2f));F am=mixf(.004f,.040f,esp);F y=nivel+am*sp*ss(.02f,.3f,r)*ss(1.15f,.95f,r)+mixf(.006f,.03f,esp)*(noise(v3(p.x*5,ang*2,p.z*5))-.5f);U(h,max(p.y-y,r-1.125f)*.6f,LECHE);
 if(wet>0){F f=.35f*sinf(ang*.35f);V c1={-.18f,nivel+.03f,.25f},c2={.46f,nivel+.035f,.34f},c3={.10f,nivel+.03f,-.36f};c1.y+=.008f*sinf(ang*2);c2.y+=.008f*sinf(ang*2+2);ramita(p,c1,.5f+f*.3f,.42f,h);piel(p,c2,-.5f-f*.4f,.26f,.55f,h);piel(p,c3,.2f+f*.3f,.24f,.45f,h);}
 if(maiz>0){ // azúcar que cae: montoncito que se disuelve
  F q=hypotf(p.x+.42f,p.z+.12f);U(h,max(p.y-nivel+.03f-maiz*(.20f*max(0.f,1-q/.34f)+.03f*noise(p*22)),q-.36f)*.6f,AZU);}
 if(choro>0){F w=.012f*sinf(p.y*9+ang*7);U(h,max(hypotf(p.x+.42f+w,p.z-.18f)-(.045f+.018f*p.y),max(nivel-.02f-p.y,p.y-2.6f))*.8f,LECHE);F q=hypotf(p.x+.42f,p.z-.18f);U(h,max(p.y-nivel-.022f-.05f*ss(.30f,.02f,q)-.018f*sinf(q*34-ang*9)*ss(.42f,.1f,q)-.03f*ss(.42f,.3f,q),q-.42f)*.45f,LECHE);}
 if(tapa>0){F ca=cosf(ang),sa=sinf(ang);V t={.22f+ca*.42f,nivel+.05f,-.02f+sa*.34f},e={1.0f,1.34f,-.55f};V dd=norm(e-t);U(h,caps(p,t,e,.045f,.055f),MADERA);V l=p-t;F al=dot(l,dd);V pr=l-dd*al;U(h,(sqrtf(dot(pr,pr)/(.17f*.17f)+(al-.05f)*(al-.05f)/(.25f*.25f))-1)*.12f,MADERA);
  if(esp>.3f){F q=len(v3((p.x-t.x)/.30f,(p.y-t.y+.02f)/.13f,(p.z-t.z)/.27f));F dd2=(q-1)*.12f*esp;if(dd2<h.d){h.d=smin(h.d,dd2,.08f)*.8f;h.m=LECHE;}}}}
// ---------- fuente rectangular con la crema cuajada; surcos del cuchillo (2 × 4 porciones)
static const F FX=1.42f,FZ=.98f;
static void fuente(V p,H&h){F o=box(p,v3(0,.24f,0),v3(FX+.10f+.10f*p.y,.24f,FZ+.10f+.10f*p.y),.12f),in=box(p,v3(0,.36f,0),v3(FX+.08f*p.y,.30f,FZ+.08f*p.y),.10f);U(h,max(o,-in)*.8f,FUENTE);
 {F e=box(v3(p.x,0,p.z),v3(0,0,0),v3(FX+.15f,1,FZ+.15f),.16f);U(h,hypotf(e,p.y-.47f)-.035f,RIM);for(int s=-1;s<2;s+=2)U(h,box(p,v3(s*(FX+.27f),.45f,0),v3(.16f,.035f,.34f),.03f),RIM);}
 F y=.36f*lleno+.010f*(noise(v3(p.x*2.4f,3,p.z*2.4f))-.5f)+.05f*ss(-.05f,.02f,max(fabsf(p.x)-FX,fabsf(p.z)-FZ));
 if(tapa>0&&p.y>.2f){ // film pegado a la crema, con arrugas y sobrante por el borde
  F e=max(fabsf(p.x)-FX-.02f,fabsf(p.z)-FZ-.02f);W w=worley(v3(p.x*1.7f+.3f*noise(p*2),.5f,p.z*2.3f));F ar=.020f*ss(.16f,.0f,w.f2-w.f1)+.006f*sinf(p.x*9+p.z*15+5*noise(p*1.5f));F yf=y+.012f+ar;F d=max(max(p.y-yf,yf-.02f-p.y),e)*.5f;if(d<h.d){h.d=d;h.m=FILM;LP=p;}}
 if(corta>0){F s=1e9;for(int k=-1;k<2;k++){F lim=corta*4-(k+1);if(lim>0){F zt=-FZ+2*FZ*cl(lim);if(p.z<zt)s=min(s,fabsf(p.x-k*FX*.5f));}}F l4=corta*4-3;if(l4>0&&p.x<-FX+2*FX*cl(l4))s=min(s,fabsf(p.z));y-=.13f*ss(.030f,.010f,s)-.012f*ss(.06f,.03f,s);}
 F d=max(p.y-y,-(p.y-.05f));d=max(d,box(p,v3(0,.36f,0),v3(FX+.05f*p.y+.02f,.40f,FZ+.05f*p.y+.02f),.10f));if(d*.6f<h.d){h.d=d*.6f;h.m=CREMA;LP=p;LID=50;}
 if(corta>0&&corta<1){F kx,kz;F t=corta*4;int k=(int)t;F f=t-k;if(k<3){kx=(k-1)*FX*.5f;kz=-FZ+2*FZ*f;V q=p-v3(kx,.30f,kz);F bl=max(max(fabsf(q.x)-.012f-.02f*cl(q.y/.4f),fabsf(q.y-.28f)-.24f+.12f*ss(.1f,.9f,q.z+.5f)*0),fabsf(q.z+.35f)-.55f);U(h,bl*.8f,ACERO);U(h,caps(q,v3(0,.42f,.22f),v3(.0f,.72f,1.25f),.06f,.07f),MANGO);}
  else{kz=0;kx=-FX+2*FX*f;V q=p-v3(kx,.30f,kz);U(h,max(max(fabsf(q.z)-.012f-.02f*cl(q.y/.4f),fabsf(q.y-.28f)-.24f),fabsf(q.x+.35f)-.55f)*.8f,ACERO);U(h,caps(q,v3(.22f,.42f,0),v3(1.25f,.72f,.0f),.06f,.07f),MANGO);}}}
static void cuenc(V p,V c,F R,F alto,H&h,F lvl,int m){V q=p-c;F r=hypotf(q.x,q.z);F bb=max(r-R-.15f,q.y-1.2f);if(bb>.3f){U(h,bb,BOL);return;}F Rr=R*(.62f+.38f*sqrtf(cl(q.y/alto)));F o=max(max(r-Rr,q.y-alto),-q.y),in=max(r-Rr+.06f,.05f-q.y);U(h,max(o,-in)*.7f-.006f,BOL);U(h,hypotf(r-R+.02f,q.y-alto)-.032f,RIM);
 F y=lvl;if(m==HARINA)y+=.10f*(noise(v3(q.x*3.2f,5,q.z*3.2f))-.4f)+.018f*noise(p*19)-.05f*harin*ss(.6f,.2f,r);else y+=.012f*sinf(r*16-ang*8)*huev*ss(1.f,.2f,r);U(h,max(q.y-y,r-Rr+.05f)*.6f,m);}
static H mapa(V p){H h{1e9f,NADA};
 if(scene==1){plato(p,h);for(auto&z:PZ)dpieza(p,z,h);if(cuch>0)cuchara(p,h);if(comp==0){ramita(p,v3(-.98f,.135f,.52f),-.95f,.30f,h);piel(p,v3(.98f,.17f,.56f),.7f,.26f,.75f,h);}else{ramita(p,v3(.05f,.135f,1.0f),.15f,.30f,h);piel(p,v3(-.95f,.17f,.55f),-.6f,.27f,.8f,h);}
  // charquito de azúcar suelto en el plato
  if(p.y<.16f&&az_>.05f){F r=hypotf(p.x,p.z);if(r<1.35f){W a=worley(v3(p.x*15,.5f,p.z*15));if(((a.id>>7)&255)/255.f<.38f*az_*ss(1.35f,.8f,r)){F yp=.06f+.13f*ss(1.0f,1.58f,r);F d=(hypotf(max(0.f,a.f1/15-.006f),p.y-yp)-.011f)*.6f;if(d<h.d&&a.f1<.45f){h.d=d;h.m=AZU;}}}}}
 if(scene==2){plato(p,h);for(auto&z:PZ)dpieza(p,z,h); // rota: la crema se sale
  F r=hypotf(p.x-.05f,(p.z-.42f)*1.15f);{F a=atan2f(p.z-.42f,p.x-.05f);F R=(.30f+.72f*wet)*(1+.13f*sinf(a*3+1)+.07f*sinf(a*5+2)+.03f*sinf(a*11));F e=cl(1-r/R);F y=.045f+(.27f-.09f*wet)*powf(e,.55f)+.05f*(noise(p*5)-.5f)*ss(0,.4f,e);F d=(r<R?(p.y-y):hypotf(r-R,max(0.f,p.y-.045f)))*.5f;if(d<h.d){h.d=d;h.m=CREMA;LP=p;LID=9;}else if(h.m==CREMA)h.d=smin(h.d,d,.05f);}}
 if(scene==3)cazo(p,h);
 if(scene==4)fuente(p,h);
 if(scene==5){cuenc(p,v3(-.98f,0,.05f),.98f,.36f,h,.24f,HARINA);cuenc(p,v3(1.02f,0,.05f),.94f,.42f,h,.27f,HUEVO);for(auto&z:PZ)dpieza(p,z,h);
  if(sube>0){for(int i=0;i<3;i++){V c=PZ[0].c+v3(-.28f+.27f*i,-.24f,.24f-.05f*i);F L=sube*(.12f+.16f*h1(i,3,8));U(h,smin(caps(p,c,c-v3(0,L,0),.030f,.014f),len(p-c+v3(0,L+.02f,0))-.034f,.03f)*.8f,HUEVO);}}}
 if(scene==7){ // vasito de loza: leche fría y maicena que se disuelve
  F r=hypotf(p.x,p.z),R=.80f+.12f*p.y;F o=max(max(r-R,p.y-1.12f),-p.y),in=max(r-R+.065f,.07f-p.y);U(h,max(o,-in)*.8f-.008f,BOL);U(h,hypotf(r-R+.03f,p.y-1.12f)-.042f,RIM);U(h,max(fabsf(r-R)-.006f,fabsf(p.y-.30f)-.02f)*.8f,RIM);
  F a=atan2f(p.z,p.x)+ang;F y=.86f+.012f*sinf(r*22-a*2+ang)*ss(.05f,.4f,r);U(h,max(p.y-y,r-R+.05f)*.6f,LECHE);
  if(maiz>0){F q=hypotf(p.x+.18f,p.z-.12f);F t=y-.05f+maiz*(.34f*max(0.f,1-q/.50f)+.03f*noise(p*14));U(h,max(p.y-t,q-.55f)*.55f,HARINA);}
  F ca=cosf(ang),sa=sinf(ang);V t={.18f+ca*.26f,.80f,.02f+sa*.24f},e={1.0f,1.95f,-.40f};V dd=norm(e-t);U(h,caps(p,t,e,.028f,.05f),ACERO);V l=p-t;F al=dot(l,dd);V pr=l-dd*al;U(h,(sqrtf(dot(pr,pr)/(.13f*.13f)+(al-.05f)*(al-.05f)/(.19f*.19f))-1)*.1f,ACERO);}
 if(scene==6){F r=hypotf(p.x,p.z);F R=1.40f+.14f*p.y/.4f;F out=max(max(r-R-.035f,p.y-.42f),-p.y),in=max(r-R,-(p.y-.05f));U(h,max(out,-in)*.85f-.006f,SARTEN);U(h,caps(p,v3(1.32f,.36f,.55f),v3(2.9f,.66f,1.35f),.075f,.09f),MANGO);
  for(auto&z:PZ)dpieza(p,z,h);
  F dp=9;for(auto&z:PZ){V u=p-z.c;V l={dot(u,z.ex),0,dot(u,z.ez)};dp=min(dp,box(l,v3(0,0,0),v3(z.h.x,1,z.h.z),.08f));}
  F y=.20f+.0f+.008f*noise(v3(p.x*4,ang,p.z*4));U(h,max(p.y-y,r-R)*.7f,ACEITE);
  if(p.y<.34f&&dp<.30f){V q={p.x*13,.5f,p.z*13};W a=worley(q);F ph=h1(a.id&1023,3,4)+ang*.9f;ph-=floorf(ph);F rr=(.018f+.030f*(((a.id>>4)&15)/15.f))*sinf(3.14f*ph)*ss(.24f,.08f,dp)*burb;if(rr>.004f){F d=hypotf(a.f1/13,p.y-y)-rr;if(d*.6f<h.d){h.d=d*.6f;h.m=BURB;}}}}
 return h;}
static void prepara(){V T={.54f,.175f,.385f};F b=T.y+.055f;
 BOC=pieza(v3(.02f,.115f,.0f),2.05f,.05f,-.06f,v3(.21f,.135f,.20f),.07f,31);
 if(scene==1&&comp==0){ // A: dos detrás, una cruzada encima y la abierta delante
  PZ.push_back(pieza(v3(-.60f,b,-.42f),.42f,0,0,T,99,1));PZ.push_back(pieza(v3(.52f,b,-.48f),-.30f,0,0,T,99,2));
  PZ.push_back(pieza(v3(-.02f,b+.375f,-.42f),.13f,.03f,.05f,T,99,3));
  PZ.push_back(pieza(v3(-.10f,b,.46f),2.02f-.10f,0,0,v3(.56f,T.y,.43f),cuch>0||P("abre",0)>0?.20f:99,4));}
 if(scene==1&&comp==1){ // B: torre con la de arriba partida en dos
  PZ.push_back(pieza(v3(-.42f,b,-.10f),1.25f,0,0,T,99,1));PZ.push_back(pieza(v3(.45f,b,-.14f),1.75f,0,0,T,99,2));
  PZ.push_back(pieza(v3(-.05f,b+.375f,-.16f),2.25f,0,.02f,v3(.56f,T.y,.42f),.10f,3));
  PZ.push_back(pieza(v3(.60f,b,.52f),1.55f,.0f,.0f,v3(.40f,T.y,.40f),.06f,4));}
 if(scene==2){PZ.push_back(pieza(v3(-.30f,b-.03f,-.34f),1.2f,-.08f,.0f,v3(.5f,T.y,.42f),.10f,1));PZ.push_back(pieza(v3(.62f,b-.09f,-.10f),2.4f,-.22f,.25f,v3(.34f,T.y*.8f,.36f),.0f,2));}
 if(scene==5){int tp=P("tipo",1);PZ.push_back(pieza(v3(P("px",-1),P("py",1),P("pz",.1f)),P("yaw",.35f),P("pit",0),P("rol",.18f),v3(.52f,.21f,.36f),99,7,tp));}
 if(scene==6){F y=.29f;for(int i=0;i<4;i++){F x=(i&1?.56f:-.52f)+.04f*(i>1),z=(i>1?.44f:-.46f);PZ.push_back(pieza(v3(x,y+.012f*sinf(ang*2+i),z),(i==0?.22f:i==1?-.28f:i==2?-.18f:.2f),0,0,v3(.46f,.21f,.34f),99,i+1,0));}}
}
static V nrm(V p,F e){V n={mapa(p+v3(e,0,0)).d-mapa(p-v3(e,0,0)).d,mapa(p+v3(0,e,0)).d-mapa(p-v3(0,e,0)).d,mapa(p+v3(0,0,e)).d-mapa(p-v3(0,0,e)).d};return norm(n+v3(0,1e-6f,0));}
static F shadow0(V o,V d,F k){F r=1,t=.02f;for(int i=0;i<46&&t<4;i++){F q=mapa(o+d*t).d;if(q<.0006f)return 0;r=min(r,k*q/t);t+=cl(q,.014f,.22f);}return r*r*(3-2*r);}
static F shadow(V o,V d,F k){return shadow0(o,d,k);}
static F ao(V p,V n){F s=0,w=1;for(int i=1;i<6;i++){F h=.028f*i*i*.55f+.008f;s+=w*max(0.f,h-mapa(p+n*h).d);w*=.62f;}return cl(1-2.5f*s);}
static V env(V r){F up=r.y;V c=mix(v3(.16f,.12f,.11f),v3(.42f,.36f,.33f),cl(up*.5f+.5f));F bx=ss(.55f,.68f,up)*ss(-.95f,-.8f,r.x)*ss(.35f,.2f,r.x);F b2=ss(.25f,.4f,r.x)*ss(.1f,.25f,up)*ss(.75f,.6f,up)*ss(.2f,-.1f,r.z);return c+v3(1,.95f,.86f)*(2.3f*bx)+v3(.9f,.8f,.7f)*(.8f*b2);}
static V hexl(unsigned h){auto f=[](F c){return powf(c/255,2.2f);};return{f(h>>16&255),f(h>>8&255),f(h&255)};}
struct M{V c;F sp,gl,sss,rf;}; // color, especular, brillo, translucidez, reflejo
static V frito(V p,M&m){F a=fbm(p*2.6f,3),c=noise(p*24);F t=cl((a-.28f)*2.2f+.25f*(c-.5f));t=cl(t+.35f*(noise(p*11)-.5f));V pal=hexl(0xEA9A34),dorc=hexl(0xD67A1E),tos=hexl(0xA94C14);V k=mix(pal,dorc,ss(.05f,.5f,t));k=mix(k,tos,ss(.5f,1.f,t)*.75f);k=mix(mix(hexl(0xF9D98A),hexl(0xFBE6B0),noise(p*6)),k,dorado);m.sp=.7f;m.gl=38;m.sss=.22f;m.rf=.05f;return k;}
static M mat(int id,V p){M m{{.5f,.5f,.5f},.3f,30,0,0};V q=p; switch(id){
 case PLATO:{F r=hypotf(p.x,p.z);m.c=hexl(0xF7F6F2);if(fabsf(r-1.36f)<.012f)m.c=hexl(0x2C56A8);m.sp=.5f;m.gl=120;m.rf=.10f;break;} case BOL:case FUENTE:m.c=hexl(0xF4F3EF);m.sp=.5f;m.gl=120;m.rf=.10f;break;
 case RIM:m.c=hexl(0x2C56A8);m.sp=.8f;m.gl=140;m.rf=.12f;break;
 case CREMA:{F n=noise(LP*5);m.c=mix(hexl(0xFFEFC4),hexl(0xFBE2A6),cl(n*1.1f-.1f));if(LID==9)m.c=m.c*v3(1.f,.93f,.72f);m.sp=1.3f;m.gl=75;m.sss=.55f;m.rf=.09f;break;}
 case CORTEZA:{V l=LP;F g,gr=granos(l,g);m.c=frito(l,m);
  F can=ss(.62f,.72f,noise(l*44+v3(5,5,5)))*ss(.25f,.55f,noise(l*4+v3(9,1,3)));m.c=mix(m.c,hexl(0x6E3210),.75f*can*cl(az_*1.3f));
  F vel=az_*.13f*ss(.3f,.8f,noise(l*30+v3(1,7,2)));m.c=mix(m.c,hexl(0xFFF3DC),vel);if(g>.25f){m.c=mix(m.c,hexl(0xFFFDF8),cl(g*1.25f));m.sp=1.6f;m.gl=60;m.rf=.12f;m.sss=.45f;}break;}
 case CRUDO:{int t=LID/1000;V l=LP;if(t==2){m.c=mix(hexl(0xFFFBF2),hexl(0xF3E7CF),noise(l*14));m.sp=.05f;m.gl=10;m.sss=.4f;}else{m.c=mix(hexl(0xF7B836),hexl(0xF3A424),noise(l*5));m.sp=1.2f;m.gl=110;m.sss=.4f;m.rf=.10f;}break;}
 case LECHE:m.c=mix(hexl(0xFFFDF6),hexl(0xFFF3D6),leche);m.sp=.8f;m.gl=90;m.sss=.5f;m.rf=.05f;break; case HARINA:m.c=mix(hexl(0xFFFBF2),hexl(0xF1E6CF),noise(q*24));m.sp=.05f;m.gl=10;m.sss=.4f;break;
 case FILM:{m.c=mix(hexl(0xFFF3D4),hexl(0xF3F1EA),.45f);m.sp=2.2f;m.gl=150;m.sss=.4f;m.rf=.22f;break;}
 case AZU:m.c=hexl(0xFFFDFA);m.sp=1.3f;m.gl=60;m.sss=.4f;m.rf=.10f;break;
 case HUEVO:m.c=mix(hexl(0xF3A01C),hexl(0xF8B83A),noise(v3(q.x*4,ang*.5f,q.z*4)));m.sp=1.1f;m.gl=130;m.sss=.4f;m.rf=.10f;break;
 case ACEITE:{F n=noise(q*3);m.c=mix(hexl(0xD98F1E),hexl(0xEDB23C),n);m.sp=1.2f;m.gl=160;m.sss=.35f;m.rf=.12f;break;} case BURB:m.c=hexl(0xF9DC8E);m.sp=1.3f;m.gl=120;m.sss=.4f;m.rf=.18f;break;
 case CANELA:{F n=noise(v3(LP.x*5,LP.y*40,LP.z*40));m.c=mix(hexl(0x55260F),hexl(0x8F4A20),n);m.sp=.25f;m.gl=25;break;}
 case PIEL:{F n=noise(LP*46);m.c=LP.y>-.002f?mix(hexl(0xF7C81E),hexl(0xFFE04A),n):hexl(0xFFF6D8);m.sp=.6f;m.gl=50;m.sss=.3f;m.rf=.03f;break;}
 case ACERO:m.c=hexl(0xA8B0B8);m.sp=1;m.gl=90;m.rf=.55f;break; case OLLA:m.c=hexl(0x2F5FB0);m.sp=.8f;m.gl=110;m.rf=.13f;break;
 case MANGO:m.c=hexl(0x2B2A2C);m.sp=.6f;m.gl=60;m.rf=.10f;break; case SARTEN:m.c=hexl(0x3A3D42);m.sp=.7f;m.gl=50;m.rf=.16f;break;
 case MADERA:{F g=noise(v3(q.x*6+q.y*3,q.y*5,q.z*26));m.c=mix(hexl(0xC98A4B),hexl(0xE0AC6C),g);m.sp=.2f;m.gl=20;break;}}
 return m;}
int main(int n,char**v){for(int i=2;i<n;i++){char*e=strchr(v[i],'=');*e=0;A[v[i]]=atof(e+1);}
 scene=P("scene",1);comp=P("comp",0);az_=P("azu",1);cuch=P("cuch",0);ang=P("ang",0);jig=P("jig",0);wet=P("wet",0);leche=P("leche",0);nivel=P("nivel",.36);choro=P("choro",0);maiz=P("maiz",0);corta=P("corta",0);sube=P("sube",0);harin=P("harin",0);huev=P("huev",0);dorado=P("dorado",1);burb=P("burb",1);lleno=P("lleno",1);tapa=P("tapa",0);
 off={P("ox",0),P("oy",0),P("oz",0)};int WW=P("w",540),HH=P("h",480),AA=P("aa",2);F az=P("az",-24)*M_PI/180,el=P("el",34)*M_PI/180,dist=P("dist",9),fov=P("fov",24);V ta={P("tx",0),P("ty",.35f),P("tz",0)};int solo=P("solo",0);F gs=P("suelo",1);
 prepara();
 V ro=ta+v3(sinf(az)*cosf(el),sinf(el),cosf(az)*cosf(el))*dist,f=norm(ta-ro),r=norm(cross(f,v3(0,1,0))),u=cross(r,f);F s=tanf(fov*M_PI/360);
 V L=norm(v3(P("lx",-.62f),.95f,P("lz",.42f)));V L2=norm(v3(.75f,.5f,-.55f));V L3=norm(v3(.45f,.35f,.8f));
 vector<unsigned char> o(WW*HH*4);
 struct Sm{V c;F a;}; auto samp=[&](int x,int y,F jx,F jy){V C={0,0,0};F al=0;F px=((x+jx)/WW*2-1)*s,py=(1-(y+jy)/HH*2)*s*HH/WW;V rd=norm(f+r*px+u*py);
  F t=dist-4.2f;bool hit=false;H h{0,0};F tg=rd.y<0?-ro.y/rd.y:1e9f;for(int i=0;i<260&&t<dist+4.5f;i++){h=mapa(ro+rd*t);if(h.d<.0007f){hit=true;break;}t+=h.d;if(t>tg)break;}
  if(hit&&t<tg+.01f){V p=ro+rd*t;V N=nrm(p,.0022f);mapa(p);M m=mat(h.m,p);F sh=shadow(p+N*.006f,L,9),a=ao(p,N);F nl=dot(N,L);F df=cl(nl)*sh;F wr=cl((nl+.6f)/1.6f)*(.45f+.55f*sh);F dif=mixf(df,wr,m.sss);
   V lit=v3(1,.93f,.82f)*(2.55f*dif)+v3(1,.78f,.6f)*(.5f*cl(dot(N,L2)))*a+v3(1,.9f,.8f)*(.62f*cl(dot(N,L3)*.7f+.3f)*a)+mix(v3(.34f,.24f,.20f),v3(.62f,.56f,.54f),N.y*.5f+.5f)*(.62f*a);
   V c=m.c*lit*.62f; if(m.sss>.2f)c=c+m.c*m.c*v3(1.f,.55f,.25f)*(.35f*m.sss*(1-df)*a);
   V hv=norm(L-rd);F spc=powf(cl(dot(N,hv)),m.gl)*sh*m.sp*1.5f;V rr=rd-N*(2*dot(N,rd));F fr=m.rf+(1-m.rf)*powf(cl(1+dot(N,rd)),5)*(m.rf>0?.35f:0.f);F oc=cl(a*1.1f);
   c=c*(1-fr)+v3(1,.95f,.88f)*spc+env(rr)*(fr*oc); C=c;al=1;}
  else if(gs>0&&tg<1e8f&&!solo){V p=ro+rd*tg;F R=hypotf(p.x,p.z);F Rm=scene<3?2.5f:3.3f;if(R<Rm){F sh=shadow(p+v3(0,.004f,0),L,4);F a=0;for(int i=1;i<7;i++){F hh=.06f*i;a+=max(0.f,hh-mapa(p+v3(0,hh,0)).d)/hh/6;}F q=cl(.55f*(1-sh)+.75f*a)*.75f*ss(Rm,scene<3?1.5f:1.6f,R);al=q;}}return Sm{C,al};};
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
