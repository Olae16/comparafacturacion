// Espinacas a la crema gratinadas (n01): trazador de rayos propio (campos de distancia). Sin dependencias.
// g++ -O3 -march=native -ffast-math -fopenmp espinacas.cpp -o espinacas
// ./espinacas salida.ppm clave=valor ...   (RGBA 8 bits crudo: cabecera "ancho alto\n")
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
int scene,stage;F dorado,hole,cuch,carga,strings,ang,wet,encoge,mante,harina,leche,nivel,aprieta,gota,hojasn; V off;F fase;
enum{NADA,BARRO,RIM,CREMA,COSTRA,QUESO,HILO,ACERO,MANGO,LIQ,SARTEN,MADERA,OLLA,HOJA,MANTE,HARINA,PLATO,ROUX,LECHE,COLA,GOTA,BOL};
struct H{F d;int m;}; static inline void U(H&h,F d,int m){if(d<h.d){h.d=d;h.m=m;}}

// ---------- hojas de espinaca: láminas curvas y arrugadas, con rabillo; cuadrícula en xz para que salga barato
struct Hoja{V c,ex,ey,ez;F L,W,bend,cup,cr;int id;};
static thread_local F LX,LZ;static thread_local int LID=0;
static Hoja hoja(V c,F yaw,F pit,F rol,F L,F W,F bend,F cup,F cr,int id){F cy=cosf(yaw),sy=sinf(yaw),cp=cosf(pit),sp=sinf(pit),cr_=cosf(rol),sr=sinf(rol);V ex=v3(cy*cp,sp,sy*cp),e0=norm(v3(-cy*sp,cp,-sy*sp)),z0=cross(ex,e0);V ey=e0*cr_+z0*sr,ez=cross(ex,ey);return{c,ex,ey,ez,L,W,bend,cup,cr,id};}
static F dhoja(V p,const Hoja&h){V u=p-h.c;F R=h.L*1.5f+.03f,q=dot(u,u);if(q>R*R)return sqrtf(q)-R+.05f;V l={dot(u,h.ex),dot(u,h.ey),dot(u,h.ez)};
 l.y+=h.bend*l.x*l.x/h.L+h.cup*l.z*l.z/h.W-h.cr*(sinf(l.x*27/(.6f+h.L*2)+h.id)*sinf(l.z*31/(.6f+h.L*2)+h.id*2.1f)+.6f*(noise(v3(l.x*16,h.id*3.f,l.z*16))-.5f)*2);
 F X=(l.x+h.L)/(2*h.L),w=-.03f;if(X>0&&X<1)w=h.W*powf(sinf(3.14159f*powf(X,.72f)),.75f)*(1+.10f*sinf(X*17+h.id));
 F e=max(fabsf(l.z)-w,fabsf(l.x)-h.L);F d=hypotf(max(e,0.f),max(fabsf(l.y)-.007f-.004f*ss(.02f,.0f,fabsf(l.z)),0.f))+min(max(e,fabsf(l.y)-.007f),0.f)-.003f;
 F st=caps(l,v3(-h.L*1.45f,-.02f,0),v3(-h.L*.8f,0,0),.012f,.012f);d=min(d,st);LX=X;LZ=l.z/h.W;LID=h.id;return d*.5f;}
static const F CEL=.1f,MAR=.10f;static const int NG=44;struct Campo{vector<Hoja> v;vector<int> g[NG*NG];F y0=9,y1=-9,rm=0;
 void add(Hoja h){int k=v.size();v.push_back(h);rm=max(rm,hypotf(h.c.x,h.c.z)+h.L*1.5f);F R=h.L*1.5f+MAR;y0=min(y0,h.c.y-h.L);y1=max(y1,h.c.y+h.L);for(int i=0;i<NG;i++)for(int j=0;j<NG;j++){F x=(i+.5f)*CEL-2.2f-h.c.x,z=(j+.5f)*CEL-2.2f-h.c.z;if(x*x+z*z<(R+.08f)*(R+.08f))g[i*NG+j].push_back(k);}}
 F d(V p)const{if(v.empty())return 9;F a=max(p.y-y1,y0-p.y);if(a>MAR)return a;int i=floorf((p.x+2.2f)/CEL),j=floorf((p.z+2.2f)/CEL);F lej=max(MAR,(hypotf(p.x,p.z)-rm)*.95f);if(i<0||j<0||i>=NG||j>=NG)return lej;F r=lej,bx=0,bz=0;int bi=0;for(int k:g[i*NG+j]){F q=dhoja(p,v[k]);if(q<r){r=q;bx=LX;bz=LZ;bi=LID;}}LX=bx;LZ=bz;LID=bi;return r;}};
static Campo C1,C2; static vector<Hoja> CU; // C1: cazuela/plato/sartén; CU: cucharada
static F bubbles(V p){W w=worley(v3(p.x*6.5f+.3f*noise(p*5),3.5f,p.z*6.5f));F b=ss(.5f,.05f,w.f1)*ss(0,.22f,w.f2-w.f1)*(((w.id>>5)&7)/7.f);W w2=worley(v3(p.x*17,8.5f,p.z*17));return .032f*b+.012f*ss(.5f,.1f,w2.f1)*ss(0,.22f,w2.f2-w2.f1)*(((w2.id>>5)&3)/3.f);}
static F shred(V p,F y){F d=1e9f;for(int l=0;l<3;l++){F s=.085f;V q={p.x/s+l*.37f,0,p.z/s+l*.61f};int X=floorf(q.x),Z=floorf(q.z);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){int x=X+i,z=Z+j;if(h1(x,l*7,z)>.80f)continue;F an=h1(x,l+20,z)*6.28f,cx=(x+h1(x,l+40,z)-l*.37f)*s,cz=(z+h1(x,l+60,z)-l*.61f)*s,ll=.045f+.03f*h1(x,l+80,z);F yy=y+l*.014f+.012f*h1(x,l+90,z);V a={cx-cosf(an)*ll,yy,cz-sinf(an)*ll},b={cx+cosf(an)*ll,yy+.012f*(h1(x,l+95,z)-.3f),cz+sinf(an)*ll};d=min(d,caps(p,a,b,.0095f,.0095f));}}return d;}
// ---------- cazuela de barro: interior r 1.30; comida hasta y=.56
static const F RI=1.30f,YT=.56f; static const V HO={.22f,0,.40f}; static const F HR=.72f;
static F ondas(F x,F z){return .05f*(noise(v3(x*3.1f,9,z*3.1f))-.5f)+.03f*(noise(v3(x*8,11,z*8))-.5f);}
static F rho(F x,F z){F dx=x-HO.x,dz=(z-HO.z)*1.18f,a=atan2f(dz,dx);return hypotf(dx,dz)/max(.02f,hole*HR*(1+.07f*sinf(a*3+1)+.05f*sinf(a*7+2)+.03f*sinf(a*13)));} // <1: dentro del hueco
static F ycrema(F x,F z){F y=YT-.035f+ondas(x,z);if(hole>.02f){F r=rho(x,z);y-=hole*.25f*ss(1.02f,.40f,r);}return y+.02f*(noise(v3(x*9,4,z*9))-.5f);}
static void cazuela(V p,H&h){F r=hypotf(p.x,p.z);F bb=max(r-1.9f,p.y-.85f);if(bb>.25f){U(h,bb,BARRO);return;}
 F R=1.16f+.24f*powf(cl(p.y/.70f),.6f);F out=max(max((r-R-.0f)*.86f,p.y-.70f),-p.y),in=max(r-(R-.09f),.10f-p.y);F d=max(out,-in*.86f);d=min(d,hypotf(r-1.355f,p.y-.70f)-.052f);
 for(int s=-1;s<2;s+=2){V q=p-v3(s*1.42f,.60f,0);F t=hypotf(hypotf(q.x*.9f,q.z)-.20f,q.y-.05f*fabsf(q.x))-.062f;t=max(t,1.33f-r);d=smin(d,t,.05f);}U(h,d*.9f,BARRO);}
static void comida(V p,H&h){F r=hypotf(p.x,p.z);F lat=r-(1.16f+.24f*powf(cl(p.y/.70f),.6f)-.075f);F yt=YT+.12f;if(p.y>yt+.1f||lat>.15f){U(h,max(p.y-yt,lat),CREMA);return;}
 F y=ycrema(p.x,p.z),dc=(p.y-y)*.72f;F dl=C1.d(p);F lx=LX,lz=LZ;int li=LID;dc=smin(dc,dl+.013f,.075f);dc=max(dc,lat);dl=max(dl,lat);if(stage>=1){U(h,dc*.8f,CREMA);if(dl<h.d){h.d=dl;h.m=HOJA;LX=lx;LZ=lz;LID=li;}}
 if(stage==2){F ys=y+.018f;if(fabsf(p.y-ys)<.12f)U(h,max(shred(p,ys),lat)*.8f,QUESO);}
 if(stage>=3){F bub=bubbles(p),top=YT+.015f+ondas(p.x,p.z)+bub*.95f+.006f*(noise(p*45)-.5f)+.05f*ss(-.12f,0.f,lat);F th=.050f;F d=max(p.y-top,top-th-bub-p.y);
  if(hole>.02f){F rr=rho(p.x,p.z);F ce=(1-rr)*hole*HR*.8f+.035f*(noise(p*11)-.5f)+.02f*(noise(p*27)-.5f);// borde roto; el borde baja un poco hacia el hueco
    F e=ss(1.35f,1.f,rr);d=max(p.y-top+.035f*e,(top-th-.05f*e-p.y));d=smin(d,-9.f,.0f)*0+d; d=-smin(-d,-ce,.03f);
    // flecos de queso fundido que cuelgan del borde
    if(rr<1.15f&&rr>.7f){F a=atan2f((p.z-HO.z),p.x-HO.x);F k=noise(v3(a*5.f,31,2));F lo=top-.05f-.17f*k*k*k*2;F fr=max(max(fabsf(rr-1.02f)*hole*HR-.022f,p.y-top+.03f),lo-p.y);d=smin(d,fr,.03f);}}
  U(h,max(d,lat)*.62f,COSTRA);}}
// ---------- cuchara: cuenco centrado en off; mango hacia la derecha y arriba
static F cuenco(V q){V e={.40f,.17f,.27f};F k=len(v3(q.x/e.x,q.y/e.y,q.z/e.z));return (k-1)*k/max(1e-3f,len(v3(q.x/(e.x*e.x),q.y/(e.y*e.y),q.z/(e.z*e.z))));}
static V giro(V p){V q=p-off;F c=.985f,s=.17f;return v3(q.x*c+q.y*s,-q.x*s+q.y*c,q.z);}
static void cuchara(V p,H&h){V q=giro(p);F bb=len(v3(max(fabsf(q.x)-.42f,0.f),max(fabsf(q.y)-.3f,0.f),max(fabsf(q.z)-.3f,0.f)));
 V a={.37f,.0f,0},b={.62f,.12f,-.02f},c={3.4f,1.02f,-.55f};U(h,smin(caps(q,a,b,.045f,.036f),caps(q,b,c,.036f,.085f),.03f),ACERO);
 if(bb>.2f){U(h,bb,ACERO);return;}
 F k=cuenco(q);F sh=max(fabsf(k)-.011f,q.y-.0f);U(h,sh*.7f,ACERO);
 if(carga>.01f){F rr=hypotf(q.x/.36f,q.z/.24f);F top=carga*(.145f*sqrtf(max(0.f,1-rr*rr))+.03f)+.05f*(noise(q*7+v3(3,0,0))-.5f)-.02f;F dc=max(max(q.y-top,k+.002f<0?-1.f:(q.y<.0f?k:-1.f)),(rr-1.02f)*.24f)*.6f;
  F dl=9;F lx=0,lz=0;int li=0;for(auto&f:CU){F d=dhoja(q,f);if(d<dl){dl=d;lx=LX;lz=LZ;li=LID;}}dc=smin(dc,dl+.018f,.045f);U(h,dc,CREMA+100);if(dl<h.d){h.d=dl;h.m=HOJA+100;LX=lx;LZ=lz;LID=li;}
  // trozo de costra encima
  V t=q-v3(.06f,.225f,-.09f);F cs=.96f,sn=.28f;V u={t.x*cs+t.y*sn,-t.x*sn+t.y*cs+.25f*t.z,t.z};u.y+=.5f*u.x*u.x+.35f*u.z*u.z;F bo=hypotf(u.x/.21f,u.z/.13f)-1-.35f*(noise(q*8)-.5f)-.18f*(noise(q*21)-.5f);F dk=max(fabsf(u.y-bubbles(q+v3(5,0,2))*.7f)-.028f,bo*.17f);U(h,(dk-.006f)*.6f,COSTRA+100);
  // goterón de crema bajo el cuenco
  }}
static vector<array<F,7>> HL; // hilos: a, b, r
static void hilos(V p,H&h){for(auto&s:HL){V a=v3(s[0],s[1],s[2])+off,b={s[3],s[4],s[5]};V pa=p-a,ba=b-a;F t=cl(dot(pa,ba)/dot(ba,ba));F sg=t*(1-t)*4;V c=a+ba*t;V bn=norm(ba);c=c+(v3(0,-1,0)+bn*bn.y)*(.09f*sg);F e=sqrtf(max(0.f,1-sg));F r=s[6]*(.50f+1.1f*e*e*e*e)*mixf(1.f,.6f,cl(len(ba)-.6f));F d=len(p-c)-r;U(h,d*.7f,HILO);}}
static F yplato(F x,F z){F r=hypotf(x+.02f,z)*(1+.09f*sinf(atan2f(z,x)*3+2)+.05f*sinf(atan2f(z,x)*5));F k=1-wet*.40f;return .05f+(.36f*k)*powf(max(0.f,1-powf(r/(.80f+.10f*wet),2.6f)),.7f)+.03f*(noise(v3(x*6,3,z*6))-.5f)*ss(.95f,.7f,r);}
static void cazo(V p,H&h){F r=hypotf(p.x,p.z);F out=max(max(r-1.20f,p.y-.62f),-p.y),in=max(r-1.13f,-(p.y-.06f));U(h,max(out,-in)-.008f,OLLA);U(h,hypotf(r-1.17f,p.y-.62f)-.035f,OLLA);U(h,caps(p,v3(-1.15f,.55f,.35f),v3(-2.9f,.80f,.95f),.075f,.10f),MANGO);
 F a=atan2f(p.z,p.x)+ang;F sp=sinf(r*17-a*2.f+1.5f*noise(p*2.2f));F am=mixf(.022f,.030f,cl(leche));F y=nivel+am*sp*ss(.02f,.3f,r)*ss(1.15f,.95f,r)+.02f*(noise(p*5)-.5f);if(leche<.01f)y+=.022f*noise(p*19);U(h,max(p.y-y,r-1.125f)*.6f,ROUX);
 if(mante>.02f){F k=mante;V q=p-v3(-.42f,nivel+.10f*k,.22f);F ca=.8f,sa=.6f;V w={q.x*ca+q.z*sa,q.y,-q.x*sa+q.z*ca};U(h,box(w,v3(0,0,0),v3(.23f*k+.02f,.13f*k,.17f*k+.02f),.035f*k),MANTE);}
 if(harina>.02f){F q=hypotf(p.x-.40f,(p.z-.30f));U(h,max(p.y-nivel+.05f-harina*(.42f*max(0.f,1-q/.52f)+.05f*fbm(p*7.f))+.05f*ss(.4f,.55f,q),q-.60f)*.6f,HARINA);}
 if(fase>0){F w=.012f*sinf(p.y*9+ang*7);U(h,max(hypotf(p.x+.42f+w,p.z-.18f)-(.050f+.018f*p.y),max(nivel-.02f-p.y,p.y-2.6f))*.8f,LECHE);F q=hypotf(p.x+.42f,p.z-.18f);F qa=q*(1+.12f*sinf(atan2f(p.z-.18f,p.x+.42f)*3+ang));U(h,max(p.y-nivel-.022f-.05f*ss(.30f,.02f,qa)-.018f*sinf(qa*34-ang*9)*ss(.42f,.1f,qa)-.03f*ss(.42f,.3f,qa),qa-.42f)*.45f,LECHE);}
 F ca=cosf(ang),sa=sinf(ang);V t={.25f+ca*.42f,nivel+.05f,-.02f+sa*.34f},e={1.35f,1.75f,-.75f};V dd=norm(e-t);U(h,caps(p,t,e,.045f,.055f),MADERA);V l=p-t;F al=dot(l,dd);V pr=l-dd*al;U(h,(sqrtf(dot(pr,pr)/(.17f*.17f)+(al-.05f)*(al-.05f)/(.25f*.25f))-1)*.12f,MADERA);}
static H mapa(V p){H h{1e9f,NADA};
 if(scene==1){cazuela(p,h);comida(p,h);if(cuch>0){cuchara(p,h);if(strings>0)hilos(p,h);}}
 if(scene==2){F r=hypotf(p.x,p.z);F yp=.03f+.12f*ss(.95f,1.5f,r);F pl=max(fabsf(p.y-yp)-.022f,r-1.55f);U(h,pl*.7f-.008f,r>1.49f?RIM:PLATO);
  if(p.y>=.95f)U(h,p.y-.85f,CREMA);else if(hypotf(p.x,p.z)>1.42f)U(h,(hypotf(p.x,p.z)-1.32f)*.9f,CREMA);else{F y=yplato(p.x,p.z);F dc=max(p.y-y,.045f-p.y)*.62f;F rp=hypotf(p.x,p.z);dc=max(dc,(rp-1.08f)*.7f);F dl=C1.d(p);F lx=LX,lz=LZ;int li=LID;dc=smin(dc,dl+.013f,.075f);dc=max(dc,.04f-p.y);U(h,dc*.8f,CREMA);if(dl<h.d){h.d=dl;h.m=HOJA;LX=lx;LZ=lz;LID=li;}
   if(wet<=0){F ex=.055f,yc=yplato(p.x,p.z)*.86f+.115f+ex*noise(v3(p.x*4,8,p.z*4));F a=atan2f(p.z+.16f,p.x+.10f),R=.50f*(1+.13f*sinf(a*2+.6f)+.08f*sinf(a*5+1)+.04f*sinf(a*11));F bo=hypotf((p.x+.10f)*.92f,p.z+.16f)-R-.05f*(noise(p*9)-.5f)-.02f*(noise(p*25)-.5f);yc-=.16f*ss(-.22f,.02f,bo);F tp=p.y-yc-bubbles(p+v3(5,0,0));F d=max(tp,yc-.050f-p.y);d=-smin(-d,-bo,.045f);
     F b2=hypotf(p.x-.48f,(p.z-.36f)*1.2f)-.21f-.10f*(noise(p*8)-.5f)-.02f*(noise(p*25)-.5f),y2=yplato(p.x,p.z)+.05f;F d2=max(p.y-y2-bubbles(p+v3(1,0,4)),y2-.045f-p.y);d2=-smin(-d2,-b2,.035f);U(h,min(d,d2)*.55f,COSTRA);}
   if(wet<=0)for(auto&s:HL){V a={s[0],s[1],s[2]},b={s[3],s[4],s[5]};U(h,caps(p,a,b,s[6],s[6]*.8f)*.7f,HILO);}}
  if(wet>0){F a=atan2f(p.z,p.x);F R=(.84f+.42f*wet)*(1+.07f*sinf(a*3+1)+.04f*sinf(a*7)+.02f*sinf(a*13));F e=cl((R-r)/.10f);U(h,max(p.y-(.058f+.045f*sqrtf(e)),r-R)*.6f,LIQ);}}
 if(scene==3){F r=hypotf(p.x,p.z);F R=1.22f+.12f*p.y/.4f;F out=max(max(r-R-.035f,p.y-.40f),-p.y),in=max(r-R,-(p.y-.05f));U(h,max(out,-in)*.85f-.006f,SARTEN);U(h,caps(p,v3(1.15f,.34f,.55f),v3(2.7f,.62f,1.35f),.075f,.09f),MANGO);
  F dl=C1.d(p);F lx=LX,lz=LZ;int li=LID;if(dl<h.d){h.d=dl;h.m=HOJA;LX=lx;LZ=lz;LID=li;}
  F q=len(v3(p.x/1.0f,(p.y-.05f)/max(.12f,.85f*(1-encoge)),p.z/1.0f));if(encoge<.8f)U(h,(q-.86f)*.45f*(1-encoge*.75f),GOTA+20);}
 if(scene==4)cazo(p,h);
 if(scene==5){ // colador metálico sobre un bol; la cuchara aprieta
  V q=p-v3(0,1.40f,0);F r=hypotf(p.x,p.z);F s=len(v3(q.x,q.y*1.15f,q.z));F d=max(fabsf(s-1.02f)-.012f,q.y);if(d<.12f&&q.y<-.12f){F a=atan2f(p.z,p.x),ph=acosf(cl(-q.y*1.15f/s,-1,1));F n=max(5.f,floorf(38*sinf(floorf(ph*9)/9+.055f)));F u=(a/6.28318f*n);u=(u-floorf(u)-.5f)*6.28318f*sinf(ph)/n;F v=(ph*9-floorf(ph*9)-.5f)/9;F ho=.034f-hypotf(u,v)*1.02f;d=max(d,ho);}U(h,d*.7f,COLA);
  U(h,hypotf(r-1.03f,q.y)-.035f,COLA);U(h,caps(p,v3(-1.03f,1.40f,.30f),v3(-2.6f,1.56f,.80f),.06f,.08f),MANGO);
  F dl=C1.d(p);F lx=LX,lz=LZ;int li=LID;dl=max(dl,(s-1.0f)*.7f);if(dl<h.d){h.d=dl;h.m=HOJA;LX=lx;LZ=lz;LID=li;}
  // bol con el agua verde
  F R=.80f+.30f*sqrtf(cl(p.y/.42f));F o=max(max(r-R,p.y-.42f),-p.y),in=max(r-R+.06f,.05f-p.y);U(h,max(o,-in)*.7f-.006f,BOL);U(h,max(p.y-.24f-.006f*sinf(r*26-ang*6.9115f),r-R+.05f)*.7f,LIQ);
  for(int i=0;i<16;i++){F a=i*2.4f,rr=.80f*sqrtf((i+.5f)/16);F f=ang*1.1f+h1(i,3,3);f-=floorf(f);F yy=mixf(.50f+.40f*rr*rr,.22f,f*f);V c={cosf(a)*rr,yy,sinf(a)*rr+.10f};if(h1(i,9,(int)floorf(ang*1.1f+h1(i,3,3)))<gota){V u=p-c;u.y*=.55f;U(h,(len(u)-.042f)*.8f,GOTA);}}
  V t={.12f,1.22f+.12f*(1-aprieta),.18f},e={1.25f,2.67f,-.75f};V dd=norm(e-t);U(h,caps(p,t,e,.045f,.058f),MADERA);V l=p-t;F al=dot(l,dd);V pr=l-dd*al;U(h,(sqrtf(dot(pr,pr)/(.21f*.21f)+(al-.05f)*(al-.05f)/(.30f*.30f))-1)*.14f,MADERA);}
 return h;}
static void prepara(){auto R=[](int i,int k){return h1(i,k,77);};
 if(scene==1){int n=stage>=1?(stage>=3?170:230):0;for(int i=0;i<n;i++){F a=i*2.39996f,r=1.18f*sqrtf((i+.5f)/n),x=cosf(a)*r+.08f*(R(i,1)-.5f),z=sinf(a)*r+.08f*(R(i,2)-.5f);if(stage>=2){F k=rho(x,z);if(hole<.02f||k>1.12f)continue;}
   F L=.13f+.075f*R(i,3);C1.add(hoja(v3(x,ycrema(x,z)+.008f+.030f*R(i,4),z),R(i,5)*6.28f,(R(i,6)-.5f)*.7f,(R(i,7)-.5f)*.9f,L,L*.62f,(R(i,8)-.25f)*.7f,(R(i,9)-.3f)*.6f,.016f,i+1));}
  if(stage>=3&&hole>.02f)for(int i=0;i<44;i++){F a=i*2.39996f,r=hole*HR*.98f*sqrtf((i+.5f)/44),x=HO.x+cosf(a)*r,z=HO.z+sinf(a)*r/1.18f;F L=.15f+.085f*R(i,13);C1.add(hoja(v3(x,ycrema(x,z)-.004f+.036f*R(i,14),z),R(i,15)*6.28f,(R(i,16)-.5f)*.9f,(R(i,17)-.5f)*1.0f,L,L*.64f,(R(i,18)-.2f)*1.1f,(R(i,19)-.2f)*1.0f,.024f,300+i));}
  for(int i=0;i<20;i++){F a=i*2.39996f+.6f,r=.25f*sqrtf((i+.5f)/20);F x=cosf(a)*r*1.25f,z=sinf(a)*r*.95f;F L=.13f+.06f*R(i,23);bool bo=r>.17f;CU.push_back(hoja(v3(x,.05f+.13f*(1-r*r/.075f)+.035f*R(i,24),z),bo?atan2f(z,x):R(i,25)*6.28f,bo?-.55f:(R(i,26)-.5f)*.8f,(R(i,27)-.5f)*.8f,L,L*.66f,.55f*R(i,28)+.15f,(R(i,29)-.2f)*.9f,.020f,500+i));}
  F Q[][5]={{-.30f,.02f,.10f,3.35f,.024f},{-.34f,.02f,-.04f,3.65f,.016f},{-.25f,-.04f,.19f,2.75f,.030f},{-.10f,-.08f,.25f,2.15f,.020f},{.08f,-.09f,.25f,1.62f,.026f},{-.26f,.0f,-.14f,4.05f,.028f},{-.05f,.0f,-.24f,4.6f,.020f},{.17f,-.05f,.20f,.95f,.017f}};
  for(auto&q:Q){F a=q[3],rr=hole*HR*1.03f;F x=HO.x+cosf(a)*rr,z=HO.z+sinf(a)*rr/1.18f;HL.push_back({q[0],q[1],q[2],x,YT-.03f,z,q[4]*.85f*strings});}}
 if(scene==2){int n=80;for(int i=0;i<n;i++){F a=i*2.39996f,r=(.78f+.10f*wet)*sqrtf((i+.5f)/n),x=cosf(a)*r,z=sinf(a)*r;F L=.14f+.085f*R(i,3);C1.add(hoja(v3(x,max(.10f,yplato(x,z)-.006f+.032f*R(i,4)),z),R(i,5)*6.28f,(R(i,6)-.5f)*.8f,(R(i,7)-.5f)*.9f,L,L*.64f,(R(i,8)-.2f)*1.1f,(R(i,9)-.2f)*1.0f,.024f,i+1));}
  F Q[][7]={{-.32f,.45f,.0f,-.42f,.22f,.42f,.018f},{.16f,.42f,.36f,.30f,.16f,.62f,.022f},{.40f,.40f,.10f,.66f,.14f,.38f,.018f},{-.12f,.42f,.36f,-.16f,.16f,.66f,.014f}};for(auto&q:Q)HL.push_back({q[0],q[1],q[2],q[3],q[4],q[5],q[6]});}
 if(scene==3){int n=230;F e=encoge;for(int i=0;i<n;i++){F u=h1(i,41,1),a=i*2.39996f,ct=powf(u,.75f),s=sqrtf(max(0.f,1-ct*ct));F R0=.98f+.06f*R(i,2);V A={cosf(a)*s*R0,.12f+ct*.86f*R0,sinf(a)*s*R0};F r1=1.0f*sqrtf((i*7%n+.5f)/n);V B={cosf(a)*r1,.09f+.16f*R(i,4)*(1.15f-r1),sinf(a)*r1};F k=ss(0,1,cl(e*1.35f-.35f*R(i,5)));V c=mix(A,B,k);c.y+=.0f;F L=mixf(.23f+.07f*R(i,3),.135f+.05f*R(i,3),k);
   F yw=a+(R(i,6)-.5f)*2.4f+ang*.25f*k;C1.add(hoja(c,yw,mixf(-asinf(s)*.75f+(R(i,7)-.5f)*.5f,(R(i,7)-.5f)*.9f,k),(R(i,8)-.5f)*mixf(.8f,1.3f,k),L,L*mixf(.66f,.58f,k),mixf(.35f,(R(i,9)-.2f)*1.f,k),mixf(.2f,(R(i,10)-.3f)*.9f,k),mixf(.008f,.018f,k),i+1));}}
 if(scene==5){int n=110;for(int i=0;i<n;i++){F a=i*2.39996f,r=.80f*sqrtf((i+.5f)/n),x=cosf(a)*r,z=sinf(a)*r;F L=.14f+.06f*R(i,3);F y=1.20f+.20f*(1-r*r)-(.13f*aprieta)*ss(.62f,.05f,hypotf(x-.12f,z-.18f))+.05f*R(i,4);C1.add(hoja(v3(x,y,z),R(i,5)*6.28f,(R(i,6)-.5f)*.9f,(R(i,7)-.5f)*1.1f,L,L*.6f,(R(i,8)-.2f)*.9f,(R(i,9)-.3f)*.8f,.018f,i+1));}
  for(int i=0;i<60;i++){F a=i*2.39996f,r=.86f*sqrtf((i+.5f)/60);C1.add(hoja(v3(cosf(a)*r,1.14f,sinf(a)*r),R(i,35)*6.28f,0,0,.2f,.15f,0,0,.02f,400+i));}}
}
static V nrm(V p,F e){V n={mapa(p+v3(e,0,0)).d-mapa(p-v3(e,0,0)).d,mapa(p+v3(0,e,0)).d-mapa(p-v3(0,e,0)).d,mapa(p+v3(0,0,e)).d-mapa(p-v3(0,0,e)).d};return norm(n+v3(0,1e-6f,0));}
static F shadow0(V o,V d,F k){F r=1,t=.02f;for(int i=0;i<46&&t<4;i++){F q=mapa(o+d*t).d;if(q<.0006f)return 0;r=min(r,k*q/t);t+=cl(q,.014f,.22f);}return r*r*(3-2*r);}
static F shadow(V o,V d,F k){return shadow0(o,d,k);}
static F ao(V p,V n){F s=0,w=1;for(int i=1;i<6;i++){F h=.028f*i*i*.55f+.008f;s+=w*max(0.f,h-mapa(p+n*h).d);w*=.62f;}return cl(1-2.5f*s);}
static V env(V r){F up=r.y;V c=mix(v3(.16f,.12f,.11f),v3(.42f,.36f,.33f),cl(up*.5f+.5f));F bx=ss(.55f,.68f,up)*ss(-.95f,-.8f,r.x)*ss(.35f,.2f,r.x);F b2=ss(.25f,.4f,r.x)*ss(.1f,.25f,up)*ss(.75f,.6f,up)*ss(.2f,-.1f,r.z);return c+v3(1,.95f,.86f)*(2.3f*bx)+v3(.9f,.8f,.7f)*(.8f*b2);}
static V hexl(unsigned h){auto f=[](F c){return powf(c/255,2.2f);};return{f(h>>16&255),f(h>>8&255),f(h&255)};}
struct M{V c;F sp,gl,sss,rf;}; // color, especular, brillo, translucidez, reflejo
static V costraC(V p,M&m,F dor){F a=fbm(v3(p.x*3.2f,4,p.z*3.2f),3),b=bubbles(p)/.04f,c=noise(p*22);F t=cl((a-.23f)*2.15f+.5f*b+.22f*(c-.5f));V pal=hexl(0xF3B246),dorc=hexl(0xE68F28),tos=hexl(0xB9591A),osc=hexl(0x7C340F);V k=mix(pal,dorc,ss(.05f,.42f,t));k=mix(k,tos,ss(.45f,.85f,t));k=mix(k,osc,ss(.86f,1.1f,t+.10f*c)*.75f);k=mix(hexl(0xF8E08F),k,dor);m.sp=.6f;m.gl=55;m.sss=.22f;m.rf=.05f;return k;}
static V hojaC(V p,M&m,F verde){F u=h1(LID,5,5),n=noise(p*13);V c=mix(hexl(0x1F6A17),hexl(0x4A9626),cl(u*.7f+n*.5f-.1f));c=mix(c,hexl(0x1E5F18),.35f*ss(.6f,.9f,noise(p*5+v3(LID,0,0))));
 F az=fabsf(LZ);F nv=ss(.09f,.02f,az);F X=LX;F v=fabsf(fmodf(fabsf(X*7.f-az*2.2f+10.f),1.f)-.5f);nv=max(nv,.65f*ss(.10f,.0f,v)*ss(1.f,.5f,az));if(X<.02f)nv=1;c=mix(c,hexl(0xB9D96A),nv*.55f);m.sp=.8f;m.gl=80;m.sss=.35f;m.rf=.035f;return c*verde;}
static M mat(int id,V p,V pw){M m{{.5f,.5f,.5f},.3f,30,0,0};V q=p; switch(id){
 case BARRO:{F n=fbm(v3(pw.x*3,pw.y*9,pw.z*3),3);m.c=mix(hexl(0x9E4522),hexl(0xC56A35),n);F r=hypotf(pw.x,pw.z);if(r<1.33f&&pw.y>.3f)m.c=m.c*.8f;m.c=mix(m.c,hexl(0x6E2A14),.55f*ss(.62f,.74f,pw.y));m.sp=.9f;m.gl=90;m.rf=.12f;break;}
 case PLATO:{F r=hypotf(pw.x,pw.z);m.c=hexl(0xF8F5EE);if(fabsf(r-1.40f)<.012f)m.c=hexl(0xB2552E);m.sp=.5f;m.gl=120;m.rf=.12f;break;} case BOL:m.c=hexl(0xF6F2EA);m.sp=.5f;m.gl=120;m.rf=.12f;break;
 case RIM:m.c=hexl(0xB2552E);m.sp=.8f;m.gl=140;m.rf=.16f;break;
 case CREMA:{F n=noise(q*7),f=noise(q*41);m.c=mix(hexl(0xFFEDC0),hexl(0xF7DC9A),cl(n*1.1f));m.c=mix(m.c,hexl(0xCFE09A),.45f*ss(.58f,.85f,noise(q*4+v3(2,2,2))));m.c=mix(m.c,hexl(0x5E9A3A),.7f*ss(.86f,.93f,f));if(wet>0)m.c=mix(m.c,hexl(0xDDE5B8),.6f*wet);m.sp=.9f;m.gl=85;m.sss=.42f;m.rf=.05f;break;}
 case ROUX:{F n=fbm(q*4,2);V a=mix(hexl(0xF3C34E),hexl(0xFBDD84),n),b=mix(hexl(0xFFF6E2),hexl(0xFBEBC4),n);m.c=mix(a,b,cl(leche));m.sp=.8f;m.gl=70;m.sss=.4f;m.rf=.05f;break;}
 case LECHE:m.c=hexl(0xFFFDF6);m.sp=.8f;m.gl=90;m.sss=.45f;m.rf=.06f;break; case HARINA:m.c=mix(hexl(0xFFFBF2),hexl(0xF1E6CF),noise(q*24));m.sp=.05f;m.gl=10;m.sss=.4f;break;
 case COSTRA:m.c=costraC(q,m,dorado);break; case QUESO:m.c=mix(hexl(0xF9CE62),hexl(0xFFE59A),noise(q*18));m.sp=.25f;m.gl=30;m.sss=.4f;break;
 case HILO:m.c=hexl(0xFBC95E);m.sp=.8f;m.gl=70;m.sss=.45f;m.rf=.08f;break; case ACERO:m.c=hexl(0xA8B0B8);m.sp=1;m.gl=90;m.rf=.55f;break; case COLA:m.c=hexl(0xB4BBC2);m.sp=1;m.gl=70;m.rf=.4f;break; case OLLA:m.c=hexl(0xA83A28);m.sp=.8f;m.gl=110;m.rf=.13f;break;
 case MANGO:m.c=hexl(0x2B2A2C);m.sp=.6f;m.gl=60;m.rf=.10f;break; case SARTEN:m.c=hexl(0x3A3D42);m.sp=.7f;m.gl=50;m.rf=.16f;break;
 case MADERA:{F g=noise(v3(q.x*6+q.y*3,q.y*5,q.z*26));m.c=mix(hexl(0xC98A4B),hexl(0xE0AC6C),g);m.sp=.2f;m.gl=20;break;}
 case LIQ:m.c=scene==5?mix(hexl(0x7FA63A),hexl(0x9CBC4E),noise(q*5)):mix(hexl(0x9DB552),hexl(0xBBCB78),noise(q*5));m.sp=1.1f;m.gl=140;m.sss=.2f;m.rf=.14f;break; case GOTA:m.c=hexl(0xA9C85A);m.sp=1.2f;m.gl=140;m.sss=.3f;m.rf=.2f;break;
 case GOTA+20:m.c=hexl(0x235C18);break;
 case HOJA:{m.c=hojaC(q,m,1);if(scene==3){m.c=mix(m.c*1.12f,m.c*.86f,encoge);m.sp=mixf(.5f,1.1f,encoge);}else if(scene!=5){F k=ss(scene==1?.60f:.57f,scene==1?.74f:.72f,noise(q*7+v3(LID*1.7f,0,0))+.25f*(noise(q*23)-.5f));m.c=mix(m.c,hexl(0xF9E6B4),k*.80f);}break;}
 case MANTE:m.c=hexl(0xFFD84F);m.sp=.8f;m.gl=70;m.sss=.45f;m.rf=.08f;break;}
 return m;}
int main(int n,char**v){for(int i=2;i<n;i++){char*e=strchr(v[i],'=');*e=0;A[v[i]]=atof(e+1);}
 scene=P("scene",1);stage=P("stage",3);dorado=P("dorado",1);hole=P("hole",0);cuch=P("cuch",0);carga=P("carga",0);strings=P("strings",0);ang=P("ang",0);wet=P("wet",0);encoge=P("encoge",0);mante=P("mante",0);harina=P("harina",0);leche=P("leche",0);nivel=P("nivel",.16);aprieta=P("aprieta",0);gota=P("gota",0);fase=P("fase",0);
 off={P("ox",0),P("oy",0),P("oz",0)};int WW=P("w",540),HH=P("h",480),AA=P("aa",2);F az=P("az",-24)*M_PI/180,el=P("el",34)*M_PI/180,dist=P("dist",9),fov=P("fov",24);V ta={P("tx",0),P("ty",.35f),P("tz",0)};int solo=P("solo",0);F gs=P("suelo",1);
 prepara();
 V ro=ta+v3(sinf(az)*cosf(el),sinf(el),cosf(az)*cosf(el))*dist,f=norm(ta-ro),r=norm(cross(f,v3(0,1,0))),u=cross(r,f);F s=tanf(fov*M_PI/360);
 V L=norm(v3(P("lx",-.62f),.95f,P("lz",.42f)));V L2=norm(v3(.75f,.5f,-.55f));V L3=norm(v3(.45f,.35f,.8f));
 vector<unsigned char> o(WW*HH*4);
 struct Sm{V c;F a;}; auto samp=[&](int x,int y,F jx,F jy){V C={0,0,0};F al=0;F px=((x+jx)/WW*2-1)*s,py=(1-(y+jy)/HH*2)*s*HH/WW;V rd=norm(f+r*px+u*py);
  F t=dist-4.2f;bool hit=false;H h{0,0};F tg=rd.y<0?-ro.y/rd.y:1e9f;for(int i=0;i<260&&t<dist+4.5f;i++){h=mapa(ro+rd*t);if(h.d<.0007f){hit=true;break;}t+=h.d;if(t>tg)break;}
  if(hit&&t<tg+.01f){V p=ro+rd*t;V N=nrm(p,.0022f);V lp=p; if(h.m>=100){h.m-=100;lp=giro(p)+v3(2.f,0,1.f);} mapa(p);M m=mat(h.m,lp,p);F sh=shadow(p+N*.006f,L,9),a=ao(p,N);F nl=dot(N,L);F df=cl(nl)*sh;F wr=cl((nl+.6f)/1.6f)*(.45f+.55f*sh);F dif=mixf(df,wr,m.sss);
   V lit=v3(1,.93f,.82f)*(2.55f*dif)+v3(1,.78f,.6f)*(.5f*cl(dot(N,L2)))*a+v3(1,.9f,.8f)*(.62f*cl(dot(N,L3)*.7f+.3f)*a)+mix(v3(.34f,.24f,.20f),v3(.62f,.56f,.54f),N.y*.5f+.5f)*(.62f*a);
   V c=m.c*lit*.62f; if(m.sss>.2f)c=c+m.c*m.c*v3(1.f,.55f,.25f)*(.35f*m.sss*(1-df)*a);
   V hv=norm(L-rd);F spc=powf(cl(dot(N,hv)),m.gl)*sh*m.sp*1.5f;V rr=rd-N*(2*dot(N,rd));F fr=m.rf+(1-m.rf)*powf(cl(1+dot(N,rd)),5)*(m.rf>0?.35f:0.f);F oc=cl(a*1.1f);
   c=c*(1-fr)+v3(1,.95f,.88f)*spc+env(rr)*(fr*oc); C=c;al=1;}
  else if(gs>0&&tg<1e8f&&!solo){V p=ro+rd*tg;F R=hypotf(p.x,p.z);F Rm=scene==2?2.35f:3.3f;if(R<Rm){F sh=shadow(p+v3(0,.004f,0),L,4);F a=0;for(int i=1;i<7;i++){F hh=.06f*i;a+=max(0.f,hh-mapa(p+v3(0,hh,0)).d)/hh/6;}F q=cl(.55f*(1-sh)+.75f*a)*.75f*ss(Rm,scene==2?1.45f:1.6f,R);al=q;}}return Sm{C,al};};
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
