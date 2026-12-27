// Migas de pastor (plato_migas): trazador propio. Motor (luz, ruido, cámara) de n03_leche_frita; nuevos: migas una a una con física de partículas (choques, saltos),
// chorizo, panceta, ajos, uvas, sartén de hierro, lebrillo, cuchara de madera, hogaza y paño.  g++ -O3 -march=native -ffast-math -fopenmp 3d/migas.cpp -o build/migas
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

// ---------- partículas: migas, chorizo, panceta, ajos, uvas, gotas y pimentón
enum{NADA,HIERRO,MADERA,BARRO,ESMALTE,MASA,ACEITE,PANO,HOGAZA,FONDO,MIGA,CHOR,PANC,AJO,UVA,GOTA,POLVO};
struct H{F d;int m;}; static inline void U(H&h,F d,int m){if(d<h.d){h.d=d;h.m=m;}}
static thread_local V LP;static thread_local int LID=0;static thread_local F DS=9,DP=9; // distancias reales a lo fijo y a las partículas (para sombra y oclusión)

struct Pt{V p,q,v,ex,ey,ez;F r,rc;int t,id;V h;V n[3];F dn[3];bool vivo,pega;V l0;F espera,py;};
static vector<Pt> T;
int esc;F tue,pim,moja,ang,dor,masa,oil,pano,hogaza,suelta;int REC=0; // REC 0 sartén, 1 lebrillo
static F BH=.34f,B0=.02f;bool cucha=false;V CP,CD;F cy_=0; // montón, cuchara: posición de la pala y dirección del mango
static unsigned sd=7;static F rn(){sd=sd*1664525u+1013904223u;return ((sd>>8)&0xffffff)/16777216.f;}
static F Rin(F y){return REC==0?1.30f+.20f*cl(y/.42f):.62f+.86f*sqrtf(cl(y/.66f)*.92f+.08f)-.06f;} static F ALT(){return REC==0?.42f:.66f;}
static F fondo(F r){F R=Rin(ALT());F k=cl(1-r*r/(R*R));return B0+BH*k;}
static void rot(Pt&a,V ax,F an){F l=len(ax);if(l<1e-6f)return;ax=ax*(1/l);F c=cosf(an),s=sinf(an);auto R=[&](V v){return v*c+cross(ax,v)*s+ax*(dot(ax,v)*(1-c));};a.ex=norm(R(a.ex));a.ey=R(a.ey);a.ey=norm(a.ey-a.ex*dot(a.ex,a.ey));a.ez=cross(a.ex,a.ey);}
static Pt nueva(int t,V p,F r){Pt a;a.t=t;a.p=a.q=p;a.v=v3(0,0,0);a.r=r;a.id=T.size()+1;a.vivo=true;a.pega=false;a.espera=0;a.ex=v3(1,0,0);a.ey=v3(0,1,0);a.ez=v3(0,0,1);
 if(t==MIGA||t==AJO||t==UVA)for(int i=0;i<3;i++)rot(a,v3(rn()-.5f,rn()-.5f,rn()-.5f),rn()*6.28f);else{rot(a,v3(0,1,0),rn()*6.28f);rot(a,v3(rn()-.5f,0,rn()-.5f),(rn()-.3f)*.9f);}
 a.h=v3(r*(.62f+.38f*rn()),r*(.50f+.34f*rn()),r*(.55f+.40f*rn()));for(int i=0;i<3;i++){a.n[i]=norm(v3(rn()-.5f,rn()-.5f,rn()-.5f));a.dn[i]=r*(.36f+.34f*rn());}
 a.rc=t==MIGA?r*.70f:t==CHOR?.105f:t==PANC?.10f:t==AJO?.10f:t==UVA?.125f:0;if(t==CHOR)a.r=.195f+.03f*rn();if(t==PANC)a.r=.36f;if(t==AJO)a.r=.19f;if(t==UVA)a.r=.165f;return a;}
// rejilla para choques y para el trazador
static const F C=.14f,X0=-2.24f,Y0=-.14f;static const int NX=32,NY=26;static vector<vector<int>> G(NX*NX*NY);static vector<unsigned char> DD(NX*NX*NY);
static inline int gi(int x,int y,int z){return (y*NX+z)*NX+x;}
static void paso(F dt){ static vector<vector<int>> S(24*24*24);const F c=.24f;for(auto&v:S)v.clear();
 for(auto&a:T)if(a.vivo&&!a.pega){if(a.espera>0){a.espera-=dt;a.q=a.p;continue;}a.v.y-=9.f*dt;a.v=a.v*.985f;a.q=a.p;a.p=a.p+a.v*dt;a.py=a.p.y;}
 auto cel=[&](V p,int&x,int&y,int&z){x=min(23,max(0,(int)((p.x+2.8f)/c)));y=min(23,max(0,(int)((p.y+.2f)/c)));z=min(23,max(0,(int)((p.z+2.8f)/c)));};
 for(size_t i=0;i<T.size();i++){auto&a=T[i];if(!a.vivo||a.pega||a.rc<=0||a.espera>0)continue;int x,y,z;cel(a.p,x,y,z);S[(y*24+z)*24+x].push_back(i);}
 for(int it=0;it<4;it++){for(int y=0;y<24;y++)for(int z=0;z<24;z++)for(int x=0;x<24;x++)for(int i:S[(y*24+z)*24+x]){Pt&a=T[i];
   for(int dy=0;dy<2;dy++)for(int dz=dy?-1:0;dz<2;dz++)for(int dx=(dy||dz)?-1:0;dx<2;dx++){int X=x+dx,Y=y+dy,Z=z+dz;if(X<0||Z<0||X>23||Y>23||Z>23)continue;bool mis=!dx&&!dy&&!dz;
    for(int j:S[(Y*24+Z)*24+X]){if(mis&&j<=i)continue;Pt&b=T[j];V d=b.p-a.p;F R=a.rc+b.rc,q=dot(d,d);if(q>=R*R||q<1e-9f)continue;q=sqrtf(q);F wa=1/(a.rc*a.rc),wb=1/(b.rc*b.rc);V e=d*((R-q)/q*.8f/(wa+wb));a.p=a.p-e*wa;b.p=b.p+e*wb;}}}
  for(auto&a:T){if(!a.vivo||a.pega||a.rc<=0||a.espera>0)continue;F r=hypotf(a.p.x,a.p.z);
   if(cucha){V d=a.p-CP;V s=v3(d.x/1.f,d.y*1.9f,d.z);F q=len(s),R=.22f+a.rc*.8f;if(q<R&&q>1e-4f){V u=v3(d.x,fabsf(d.y)*1.3f+.03f,d.z);a.p=a.p+norm(u)*((R-q)*.55f);}
    F al=cl(dot(d,CD),0,1.5f);V pr=d-CD*al;F l=len(pr);if(al>.1f&&l<.05f+a.rc)a.p=a.p+pr*((.05f+a.rc-l)/max(l,1e-3f)*.6f);}
   r=hypotf(a.p.x,a.p.z);F Rm=Rin(max(a.p.y,.05f))-(a.t==CHOR?.20f:a.t==PANC?.24f:a.t==AJO?.16f:a.r*1.02f);if(r>Rm){a.p.x*=Rm/r;a.p.z*=Rm/r;r=Rm;}F f=fondo(r)+a.rc*.75f;if(a.p.y<f)a.p.y=f;}}
 for(auto&a:T)if(a.vivo&&!a.pega&&a.espera<=0){V d=a.p-a.q;F l=len(d);if(a.rc<=0){if(a.p.y<fondo(hypotf(a.p.x,a.p.z))+.10f)a.vivo=false;continue;}if(l<.0035f&&a.p.y>a.py+1e-5f){a.p=a.q;a.v=v3(0,0,0);continue;}F m=.075f;if(l>m)d=d*(m/l);a.v=d*(1/dt);bool aire=a.p.y>fondo(hypotf(a.p.x,a.p.z))+.34f;if(!aire){a.v.x*=.80f;a.v.z*=.80f;if(a.v.y>0)a.v.y*=.6f;}
   V ax=cross(v3(0,1,0),d);F k=aire?.9f:.5f;if(a.t==CHOR||a.t==PANC)k*=.25f;rot(a,ax+v3(1e-5f,0,0),min(.4f,len(d)/max(a.rc,.03f)*k));}
 for(auto&a:T)if(a.t==CHOR&&a.vivo&&a.espera<=0&&fabsf(a.ey.y)<.90f&&a.p.y<fondo(hypotf(a.p.x,a.p.z))+.6f){V up={0,a.ey.y<0?-1.f:1.f,0};rot(a,cross(a.ey,up),.05f);}
}
static void rejilla(){for(auto&v:G)v.clear();fill(DD.begin(),DD.end(),30);const F m=.9f*C;
 for(size_t i=0;i<T.size();i++){auto&a=T[i];if(!a.vivo||a.espera>0)continue;F R=a.r*1.12f+m;int l[3],u[3];l[0]=floorf((a.p.x-R-X0)/C);u[0]=floorf((a.p.x+R-X0)/C);l[1]=floorf((a.p.y-R-Y0)/C);u[1]=floorf((a.p.y+R-Y0)/C);l[2]=floorf((a.p.z-R-X0)/C);u[2]=floorf((a.p.z+R-X0)/C);
  for(int y=max(0,l[1]);y<=min(NY-1,u[1]);y++)for(int z=max(0,l[2]);z<=min(NX-1,u[2]);z++)for(int x=max(0,l[0]);x<=min(NX-1,u[0]);x++){V c={X0+C*(x+.5f),Y0+C*(y+.5f),X0+C*(z+.5f)};if(len(c-a.p)<R+C*.87f){G[gi(x,y,z)].push_back(i);DD[gi(x,y,z)]=0;}}}
 for(int s=0;s<2;s++)for(int Y=0;Y<NY;Y++)for(int Z=0;Z<NX;Z++)for(int X=0;X<NX;X++){int x=s?NX-1-X:X,y=s?NY-1-Y:Y,z=s?NX-1-Z:Z;int b=DD[gi(x,y,z)];for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){int a=x+i,e=y+j,g=z+k;if(a<0||e<0||g<0||a>=NX||e>=NY||g>=NX)continue;b=min(b,DD[gi(a,e,g)]+1);}DD[gi(x,y,z)]=b;}}
static inline F smax(F a,F b,F k){return -smin(-a,-b,k);}
static void dpart(V p,const Pt&a,H&h){V u=p-a.p;F q=dot(u,u),lim=a.r*1.12f+max(h.d,0.f);if(q>lim*lim)return;V l={dot(u,a.ex),dot(u,a.ey),dot(u,a.ez)};F d;
 if(a.t==MIGA){d=box(l,v3(0,0,0),a.h,a.r*.20f);for(int i=0;i<3;i++)d=smax(d,dot(l,a.n[i])-a.dn[i],a.r*.10f);if(d<.05f){V s=l+v3(a.id*1.7f,a.id*.9f,0);F f=.62f/a.r;d-=a.r*(suelta>0?.16f:.30f)*(noise(s*f*1.9f)-.5f);if(a.r>.05f){F po=noise(s*f*5.2f);d+=a.r*(suelta>0?.13f:.24f)*ss(.50f,.74f,po)-a.r*.05f*po;d-=.010f*(noise(s*72.f)-.5f);}}d*=.72f;}
 else if(a.t==CHOR){F r=hypotf(l.x,l.z);F cu=.16f*(r*r/(a.r*a.r))*.35f*(a.id%2?1:-1);F e=.010f*sinf(atan2f(l.z,l.x)*5+a.id);F dx=r-a.r+.03f+e,dy=fabsf(l.y-cu+.02f)-.052f+.03f;d=min(max(dx,dy),0.f)+hypotf(max(dx,0.f),max(dy,0.f))-.03f;if(d<.04f)d-=.022f*(noise(l*19.f+v3(a.id,0,0))-.5f)+.010f*(noise(l*48.f+v3(a.id,0,0))-.5f);d*=.72f;}
 else if(a.t==PANC){F y=l.y-.055f*sinf(l.x*11+a.id)-.02f*sinf(l.x*23+a.id*2),z=l.z-.035f*sinf(l.x*7+a.id*3);d=box(v3(l.x,y,z),v3(0,0,0),v3(.25f+.04f*(a.id%3),.036f,.088f),.03f);if(d<.05f)d-=.026f*(noise(v3(l.x*16,a.id,z*20))-.5f)+.008f*sinf(z*62+a.id)+.012f*(noise(l*44.f+v3(a.id,0,0))-.5f);d*=.62f;}
 else if(a.t==AJO){F t=cl((l.x+.17f)/.34f);F rr=.098f*powf(max(1e-4f,sinf(3.1416f*powf(t,.72f))),.62f);F yy=l.y-.05f*(t-.5f)*(t-.5f)*4;F r=hypotf(yy*1.06f,l.z);F an=atan2f(l.z,yy);d=max(r-rr,fabsf(l.x)-.172f);d=max(r-rr,d);d-=.004f*sinf(an*7+l.x*9);if(l.x>.10f)d=min(d,hypotf(max(fabsf(l.x-.16f)-.045f,0.f),r)-.012f);d*=.62f;}
 else if(a.t==UVA){V e={l.x/.150f,l.y/.122f,l.z/.122f};F k=len(e);d=(k-1)*.118f;d=min(d,len(l-v3(.148f,0,0))-.014f);}
 else if(a.t==GOTA){F y=cl(l.y/a.r+.3f);d=len(v3(u.x,u.y*.62f,u.z))-a.r*.6f;l=u;}
 else d=len(l)-a.r;
 if(d<h.d){h.d=d;h.m=a.t;LP=l;LID=&a-&T[0];}}
static void cuchara(V p,H&h){V d=p-CP;V x=CD,z=norm(cross(x,v3(0,1,0))),y=cross(z,x);// la pala, algo más tumbada que el mango
 F bb=len(d-x*cl(dot(d,x),0,3.4f));if(bb>.6f){U(h,bb-.42f,MADERA);return;}
 V hx=norm(v3(x.x,x.y*.25f,x.z)),hz=z,hy=cross(hz,hx);V l={dot(d,hx),dot(d,hy),dot(d,hz)};
 F k=(len(v3(l.x/.33f,l.y/.115f,l.z/.235f)));F o=(k-1)*k/max(1e-3f,len(v3(l.x/(.33f*.33f),l.y/(.115f*.115f),l.z/(.235f*.235f))));F hu=(len(v3(l.x/.27f,(l.y-.075f)/.115f,l.z/.185f))-1)*.10f;o=smax(o,l.y-.035f,.03f);o=smax(o,-hu,.025f);
 V a=hx*.27f,b=hx*.27f+x*3.2f;F m=caps(d,a,b,.052f,.066f);o=smin(o,m,.06f);if(o*.75f<h.d){h.d=o*.75f;h.m=MADERA;LP=v3(dot(d,x),dot(d,y),dot(d,z));}}
static void sarten(V p,H&h){F r=hypotf(p.x,p.z);F y=cl(p.y,0,.42f);F R=1.345f+.20f*y/.42f;F o=max(max(r-R,p.y-.42f),-p.y),in=max(r-R+.055f,.055f-p.y);U(h,smin(max(o,-in)*.88f-.008f,hypotf(r-1.522f,p.y-.42f)-.036f,.035f),HIERRO);
 V a={1.40f,.36f,.42f},dd=norm(v3(1,.17f,.36f));V l=p-a;F x=dot(l,dd);V z=norm(cross(dd,v3(0,1,0)));V yy=cross(z,dd);F w=.115f-.03f*ss(.1f,.5f,x)+.045f*ss(1.0f,1.6f,x);F b=box(v3(x,dot(l,yy),dot(l,z)),v3(1.0f,0,0),v3(.93f,.038f,w),.035f);U(h,b*.8f,HIERRO);
 // pico vertedor y asa opuesta
 V q=p-v3(-1.55f,.34f,-.12f);F t=hypotf(hypotf(q.x+.03f,q.z)-.17f,q.y)-.042f;if(q.x<.1f||t>.2f)U(h,t,HIERRO);}
static void lebrillo(V p,H&h){F r=hypotf(p.x,p.z);F y=cl(p.y/.66f);F R=.62f+.86f*sqrtf(y*.92f+.08f);F o=max(max(r-R,p.y-.66f),-p.y),in=max(r-R+.075f,.08f-p.y);F d=max(o,-in)*.6f-.008f;if(d<h.d){h.d=d;h.m=r<R-.045f?ESMALTE:BARRO;}U(h,hypotf(r-1.455f,p.y-.66f)-.058f,ESMALTE);U(h,(hypotf(r-R,p.y-.44f)-.022f)*.8f,BARRO);}
static F ymasa(V p){F r=hypotf(p.x,p.z);F k=cl(1-r*r/1.9f);V s={p.x*2.3f,1.f,p.z*2.3f};return .15f+.30f*sqrtf(k)+.24f*(noise(s)-.4f)+.13f*(noise(s*2.7f)-.5f)+.05f*(noise(v3(p.x*13,3,p.z*13))-.5f);}
static F DPO=1;
static H mapa(V p){H h{1e9f,NADA};if(REC==0)sarten(p,h);else lebrillo(p,h);if(cucha)cuchara(p,h);
 F r=hypotf(p.x,p.z);F Rb=Rin(cl(p.y,0,ALT()))+.02f;
 if(masa>0){ // así no: una pasta
  F y=ymasa(p);F d=max(p.y-y,r-Rb)*.55f;
  if(cucha){V c=CP;F u=cl((p.y-.25f)/max(.05f,c.y-.25f));F w=.34f-.17f*sinf(3.14f*cl(u*1.0f))+.03f*noise(p*6);F st=max(hypotf(p.x-c.x,p.z-c.z)-w,p.y-c.y-.02f);d=smin(d,st*.6f,.16f);F bl=(len(v3((p.x-c.x)/.27f,(p.y-c.y-.08f)/.13f,(p.z-c.z)/.19f))-1)*.16f-.03f*(noise(p*7)-.5f);d=smin(d,bl*.7f,.10f);}
  if(d<h.d){h.d=d;h.m=MASA;LP=p;}}
 else if(oil>0){F y=.085f+.004f*sinf(p.x*9+ang)+.004f*sinf(p.z*11-ang*1.3f);if(p.y<.2f&&DPO>0){W w=worley(v3(p.x*12,.5f,p.z*12));F ph=h1(w.id&1023,3,4)+ang*.7f;ph-=floorf(ph);F rr=.034f*sinf(3.14f*ph)*(((w.id>>5)&3)>0)*DPO;y+=sqrtf(max(0.f,rr*rr-w.f1*w.f1/144.f));}U(h,max(p.y-y,r-Rb)*.7f,ACEITE);}
 else if(BH>0){F d=max(p.y-fondo(r)-.02f*noise(p*9),r-Rb)*.8f;if(d<h.d){h.d=d;h.m=FONDO;LP=p;}}
 if(pano>0){F a=atan2f(p.z,p.x);F R=1.50f;F fo=.10f*sinf(a*9+.6f*sinf(a*3))+.05f*sinf(a*17+1);F ar=max(0.f,r-R);F y=.735f-.05f*ss(1.45f,.2f,r)+.010f*(noise(v3(p.x*2.2f,1,p.z*2.2f))-.5f)*4-(ar>0?1.9f*ar*ar/(ar+.09f)*(1+.0f):0);y+=fo*ss(.0f,.32f,ar)*.9f+(1-pano)*1.6f;y=max(y,.02f+(1-pano)*1.6f);F lim=r-1.93f;F d=max(fabsf(p.y-y)-.016f,lim)*.36f;if(d<h.d){h.d=d;h.m=PANO;LP=v3(p.x*.94f+p.z*.34f,p.y,p.z*.94f-p.x*.34f);}}
 if(hogaza>0){V q=p-v3(1.62f,.0f,-1.30f);V n=norm(v3(-.42f,.10f,.90f));V e={q.x/.98f,(q.y-.30f)/.60f,q.z/.98f};F k=len(e);F d=(k-1)*.60f;if(d<.2f){d-=.05f*(noise(q*3)-.5f)+.012f*noise(q*13);}d=max(d,-q.y);F cu=dot(q,n)-.10f+.02f*noise(q*6);if(d<.1f&&cu>-.1f)cu+=.055f*ss(.56f,.80f,noise(q*11))+.03f*ss(.5f,.8f,noise(q*24));F f=max(d,cu)*.62f;if(f<h.d){h.d=f;h.m=HOGAZA;LP=v3(d,cu,0);}}
 // partículas
 DS=h.d;DP=9;
 V g={(p.x-X0)/C,(p.y-Y0)/C,(p.z-X0)/C};if(g.x<0||g.y<0||g.z<0||g.x>=NX||g.y>=NY||g.z>=NX){V q={max(max(-g.x,g.x-NX),0.f),max(max(-g.y,g.y-NY),0.f),max(max(-g.z,g.z-NX),0.f)};F d=len(q)*C+.03f;if(d<h.d){h.d=d;h.m=NADA;}return h;}
 int k=gi(g.x,g.y,g.z);F lb=.9f*C+max(0,DD[k]-1)*C;if(lb<h.d&&DD[k]>0){h.d=lb;h.m=NADA;return h;}
 H hp{.9f*C,NADA};V l0=LP;int i0=LID;for(int i:G[k])dpart(p,T[i],hp);DP=hp.m?hp.d:9;if(hp.d<h.d)return hp;LP=l0;LID=i0;return h;}
static V nrm(V p,F e){V n={mapa(p+v3(e,0,0)).d-mapa(p-v3(e,0,0)).d,mapa(p+v3(0,e,0)).d-mapa(p-v3(0,e,0)).d,mapa(p+v3(0,0,e)).d-mapa(p-v3(0,0,e)).d};return norm(n+v3(0,1e-6f,0));}
static F shadow0(V o,V d,F k){F r=1,t=.02f;for(int i=0;i<60&&t<4;i++){F q=mapa(o+d*t).d;if(q<.0006f)return 0;r=min(r,k*DS/t);if(DP<5)r=min(r,DP*max(k/t,1/(.85f*C)));t+=cl(q,.014f,.30f);}r=cl(r);return r*r*(3-2*r);}
static F shadow(V o,V d,F k){return shadow0(o,d,k);}
static F ao(V p,V n){F s=0,w=1;const F K[]={.02f,.05f,.085f,.12f,.24f};for(int i=0;i<5;i++){F h=K[i];mapa(p+n*h);s+=w*max(0.f,h-min(DS,DP))/h*.30f;w*=.80f;}return cl(1-1.05f*s);}
static V env(V r){F up=r.y;V c=mix(v3(.16f,.12f,.11f),v3(.42f,.36f,.33f),cl(up*.5f+.5f));F bx=ss(.55f,.68f,up)*ss(-.95f,-.8f,r.x)*ss(.35f,.2f,r.x);F b2=ss(.25f,.4f,r.x)*ss(.1f,.25f,up)*ss(.75f,.6f,up)*ss(.2f,-.1f,r.z);return c+v3(1,.95f,.86f)*(2.3f*bx)+v3(.9f,.8f,.7f)*(.8f*b2);}
static V hexl(unsigned h){auto f=[](F c){return powf(c/255,2.2f);};return{f(h>>16&255),f(h>>8&255),f(h&255)};}
struct M{V c;F sp,gl,sss,rf;}; // color, especular, brillo, translucidez, reflejo

static V hexl2(unsigned h){return hexl(h);}
static V tostado(F t){V a=hexl(0xFAE2BC),b=hexl(0xF2C878),c=hexl(0xDE9638),d=hexl(0x96541E);return t<.35f?mix(a,b,t/.35f):t<.7f?mix(b,c,(t-.35f)/.35f):mix(c,d,cl((t-.7f)/.4f));}
static M mat(int id,V p){M m{{.5f,.5f,.5f},.3f,30,0,0};V q=p;switch(id){
 case HIERRO:{F n=noise(p*26);m.c=hexl(0x34373B)*(.75f+.5f*n);m.sp=.75f;m.gl=34;m.rf=.13f;break;}
 case MADERA:{F g=noise(v3(LP.x*4.f,LP.y*46,LP.z*46));m.c=mix(hexl(0x9A5C2A),hexl(0xC98B4E),g);m.sp=.3f;m.gl=26;m.rf=.02f;break;}
 case BARRO:{F n=noise(p*17);m.c=mix(hexl(0xB4562B),hexl(0xCB6E3C),n);m.sp=.25f;m.gl=22;m.rf=.03f;break;}
 case ESMALTE:{F n=noise(p*5);m.c=mix(hexl(0xC97B33),hexl(0xB2602A),n);m.sp=1;m.gl=110;m.rf=.10f;break;}
 case MASA:{F n=noise(p*6);m.c=mix(hexl(0xE2CB9C),hexl(0xCDAA70),n);m.c=mix(m.c,hexl(0xC49A5C),.5f*ss(.6f,.75f,noise(p*13)));m.sp=.8f;m.gl=36;m.sss=.35f;m.rf=.05f;break;}
 case ACEITE:{F n=noise(p*3);m.c=mix(hexl(0x9A4E10),hexl(0xBC741C),n);m.sp=1.3f;m.gl=160;m.sss=.2f;m.rf=.05f;break;}
 case PANO:{m.c=hexl(0xF5F1E8);F u=fabsf(fabsf(LP.x)-1.05f),w=fabsf(fabsf(LP.z)-1.05f);F s=0;for(F o:{0.f,.13f}){s=max(s,ss(.045f,.035f,fabsf(fabsf(LP.x)-.95f-o)));s=max(s,ss(.045f,.035f,fabsf(fabsf(LP.z)-.95f-o)));}F te=noise(v3(LP.x*60,1,LP.z*60));m.c=mix(m.c,hexl(0xC23B2A),s*.9f)*(.92f+.12f*te);m.sp=.05f;m.gl=8;m.sss=.4f;break;}
 case HOGAZA:{if(LP.y>LP.x-.035f){F n=noise(p*9);m.c=mix(hexl(0xFBEFD2),hexl(0xF1DDB0),n);m.c=mix(m.c,hexl(0xB06A2C),ss(-.06f,-.015f,LP.x)*.9f);m.sss=.4f;m.sp=.05f;m.gl=10;}else{F n=fbm(p*4);m.c=mix(hexl(0x8E4A1B),hexl(0xC98240),n*1.3f-.15f);m.c=mix(m.c,hexl(0xF6E8CC),.75f*ss(.58f,.72f,noise(p*5+v3(9,1,1))));m.sp=.2f;m.gl=20;}break;}
 case FONDO:{F n=noise(p*13),t=tue;m.c=tostado(t*(.55f+.5f*n))*(.55f+.3f*n);m.sp=.1f;m.gl=10;break;}
 case MIGA:{const Pt&a=T[LID];F e=((a.id*2654435761u>>12)&255)/255.f;F k=len(v3(LP.x/a.h.x,LP.y/a.h.y,LP.z/a.h.z));F n=noise(LP*(1.5f/a.r)+v3(a.id*1.3f,0,2));F po=noise((LP+v3(a.id*1.7f,a.id*.9f,0))*(.62f/a.r*5.2f));
  F t=tue*(.26f+.36f*e*e+.55f*(n-.4f)+.42f*ss(.70f,1.30f,k));m.c=tostado(cl(t,0,1.1f));m.c=m.c*(1-.45f*ss(.48f,.74f,po));bool cor=((a.id*40503u>>7)&7)<2;if(cor){F s=ss(.30f,.42f,LP.x/a.h.x+.25f*(n-.5f));m.c=mix(m.c,mix(hexl(0xA85F26),hexl(0x74380F),n*.6f+.4f*tue),s*.92f);}
  m.c=m.c*(1-.20f*moja);m.c=mix(m.c,m.c*v3(1.06f,.60f,.32f)+v3(.02f,0,0),cl(pim*(.35f+.65f*noise(p*5))*.75f));m.sp=.06f+.20f*tue*(suelta<.5f)+.30f*moja;m.gl=16;m.sss=.38f;m.rf=.0f;break;}
 case CHOR:{const Pt&a=T[LID];F r=hypotf(LP.x,LP.z)/a.r;V s=LP+v3(a.id*3.1f,0,a.id*1.3f);V sw={s.x*13+1.6f*noise(s*21.f),s.y*7,s.z*13+1.6f*noise(s*21.f+v3(9,9,9))};W w=worley(sw);F gr=ss(.42f+.12f*noise(s*6),.24f,w.f1)*(((w.id>>8)&3)>0);F n=noise(s*8);m.c=mix(hexl(0xC04A1E),hexl(0x8C2A10),n);{W w2=worley(s*31.f);gr=max(gr,ss(.34f,.22f,w2.f1)*(((w2.id>>9)&3)==0));m.c=m.c*(1-.35f*ss(.55f,.75f,noise(s*27.f)));}m.c=mix(m.c,hexl(0xF3C79A),gr*.88f);m.c=mix(m.c,hexl(0x6E1E0A),ss(.86f,.97f,r)*.8f);m.c=mix(m.c,hexl(0x6A220A),.65f*dor*ss(.45f,.75f,noise(s*7.5f)));m.sp=.55f;m.gl=34;m.sss=.12f;m.rf=.025f;break;}
 case PANC:{const Pt&a=T[LID];F z=LP.z-.035f*sinf(LP.x*7+a.id*3);F b=sinf(z*50+a.id+2.4f*noise(v3(LP.x*5,a.id,0)));F n=noise(LP*20.f+v3(a.id,0,0));V gra=mix(hexl(0xF8E6CC),hexl(0xE59F45),dor*(.65f+.6f*n)),car=mix(hexl(0xD9705E),hexl(0x95360F),dor*(.8f+.3f*n));m.c=mix(gra,car,ss(-.35f,.45f,b));m.c=mix(m.c,hexl(0xB9651F),.38f*dor*n);F bo=ss(.17f,.27f,fabsf(LP.x))+ss(.055f,.09f,fabsf(z));m.c=mix(m.c,hexl(0x8A3E12),cl(bo*.75f*dor*(.5f+n)));m.sp=.9f;m.gl=40;m.sss=.35f;m.rf=.03f;break;}
 case AJO:{const Pt&a=T[LID];F an=atan2f(LP.z,LP.y);F li=noise(v3(LP.x*5,an*5.f,a.id));F n=noise(LP*13.f+v3(a.id,0,0));m.c=mix(hexl(0xFBF1DE),hexl(0xE9CFA6),li);m.c=mix(m.c,hexl(0xB98BA0),.35f*ss(.55f,.75f,li));m.c=mix(m.c,hexl(0xB87430),dor*.95f*ss(.35f,.75f,n+.25f*fabsf(LP.x)/.17f));m.c=mix(m.c,hexl(0x8A5A2C),ss(.11f,.16f,LP.x)*.7f);m.sp=.8f;m.gl=50;m.sss=.35f;m.rf=.05f;break;}
 case UVA:{F n=noise(LP*9.f+v3(LID,0,0));m.c=mix(hexl(0xA9C63A),hexl(0xCBDC62),n);if(LP.x>.144f)m.c=hexl(0x7A5A2A);m.c=mix(m.c,hexl(0xE4EC9A),.35f*ss(.07f,.14f,LP.x));m.sp=1.9f;m.gl=130;m.sss=.65f;m.rf=.09f;break;}
 case GOTA:m.c=hexl(0xBFE6FF);m.sp=2.4f;m.gl=90;m.sss=.6f;m.rf=.3f;break;
 case POLVO:m.c=hexl(0xD23A12);m.sp=.1f;m.gl=10;m.sss=.4f;break;}
 return m;}
// ---------- montaje de escenas
static void llena(int N,F menu=.24f){for(int i=0;i<N;i++){F R=Rin(ALT())-.12f,r=R*sqrtf(rn()),a=rn()*6.2832f;bool fi=rn()<menu;F s=fi?.032f+.02f*rn():.062f+.062f*rn()*rn()+.012f*rn();T.push_back(nueva(MIGA,v3(r*cosf(a),fondo(r)+.08f+rn()*.55f,r*sinf(a)),s));}}
static void pon(int t,F x,F z,F y=1.0f){T.push_back(nueva(t,v3(x,y,z),.2f));}
static void carga(int N){for(int i=0;i<N;i++){F a=rn()*6.2832f,r=sqrtf(rn());F s=.055f+.05f*rn();Pt k=nueva(MIGA,v3(0,0,0),s);k.pega=true;k.l0=v3(.27f*r*cosf(a),.02f+.17f*(1-r*r)*powf(rn(),.5f)+.02f,.20f*r*sinf(a));T.push_back(k);}}
static void ligada(){V x=CD,z=norm(cross(x,v3(0,1,0)));V hx=norm(v3(x.x,x.y*.25f,x.z)),hy=cross(z,hx);for(auto&a:T)if(a.pega)a.p=CP+hx*a.l0.x+hy*a.l0.y+z*a.l0.z;}
static F io(F t){t=cl(t);return t*t*(3-2*t);}
static void asienta(int n){for(int i=0;i<n;i++)paso(1/60.f);for(auto&a:T){a.v=v3(0,0,0);if(a.t==MIGA&&a.p.y>fondo(hypotf(a.p.x,a.p.z))+.42f)a.vivo=false;}}
static void salto(F vy,F R,F prob){for(auto&a:T)if(a.t==MIGA&&a.vivo&&!a.pega&&a.espera<=0){V d=a.p-CP;if(hypotf(d.x,d.z)<R&&d.y>-.12f&&d.y<.35f&&rn()<prob){a.v=v3((rn()-.5f)*1.5f+d.x*1.5f,vy*(.55f+.6f*rn()),(rn()-.5f)*1.5f+d.z*1.5f);a.p.y+=.03f;}}}
static void monta(){sd=11+esc*7;tue=1;pim=.35f;dor=1;moja=0;ang=0;oil=masa=pano=hogaza=suelta=0;CD=esc==1?norm(v3(1,.44f,.05f)):norm(v3(.92f,.52f,.12f));CP=v3(.2f,3,0);
 auto top=[&](bool uva){const F K[][2]={{-.62f,-.30f},{.10f,-.72f},{-.15f,.42f},{.62f,.62f},{-.86f,.35f},{.78f,-.45f},{-.30f,-.85f},{.18f,.93f}};for(auto&k:K)pon(CHOR,k[0],k[1]);
  const F Q[][2]={{-.40f,.78f},{-.98f,-.12f},{.42f,-.98f},{.95f,.18f},{-.20f,-.42f},{.30f,.50f},{-.72f,-.72f}};for(auto&k:Q)pon(PANC,k[0],k[1]);pon(AJO,-.62f,.10f);pon(AJO,.62f,.20f);pon(AJO,-.05f,-1.02f);pon(AJO,.42f,1.05f);pon(AJO,-.55f,1.02f);
  if(uva){const F W[][2]={{-1.10f,.55f},{-.88f,.72f},{-1.02f,.80f},{1.02f,-.72f},{.85f,-.86f},{.72f,.92f},{.92f,.78f}};for(auto&k:W)pon(UVA,k[0],k[1],1.2f);}};
 if(esc==1||esc==7){REC=0;BH=.50f;B0=.02f;llena(3000);asienta(120);if(esc==1){bool cae=P("cae",0)>0;top(!cae);asienta(120);if(cae){const F W[][2]={{-1.02f,.45f},{-.80f,.72f},{-.95f,.62f},{1.0f,-.62f},{.85f,-.76f},{.62f,.92f},{.85f,.72f}};int j=0;for(auto&k:W){pon(UVA,k[0],k[1],2.5f);T.back().espera=.10f+.13f*j++;}}cucha=true;carga(85);CP=v3(.28f,1.1f,.40f);}
  else{pim=0;cucha=true;carga(0);const F K[][2]={{-.62f,-.30f},{.10f,-.72f},{-.15f,.42f},{.62f,.62f},{-.86f,.35f},{.78f,-.45f},{-.30f,-.85f},{.18f,.93f}};int n=T.size();for(auto&k:K)pon(CHOR,k[0],k[1],2.4f);const F Q[][2]={{-.40f,.78f},{-.98f,-.12f},{.42f,-.98f},{.95f,.18f},{-.20f,-.42f},{.30f,.50f},{-.72f,-.72f}};for(auto&k:Q)pon(PANC,k[0],k[1],2.5f);pon(AJO,-.62f,.10f,2.6f);pon(AJO,.62f,.20f,2.6f);pon(AJO,-.05f,-1.02f,2.6f);pon(AJO,.42f,1.05f,2.6f);pon(AJO,-.55f,1.02f,2.6f);for(size_t i=n;i<T.size();i++)T[i].espera=.05f+rn()*.8f;
   for(int i=0;i<2600;i++){F a=rn()*6.28f,r=.75f*sqrtf(rn());Pt k=nueva(POLVO,v3(r*cosf(a)-.05f,2.6f,r*sinf(a)),(.0045f+.0055f*rn()));k.espera=1.55f+rn()*1.0f;T.push_back(k);}}}
 if(esc==2){REC=1;BH=.50f;B0=.20f;llena(2700);asienta(120);top(false);{const F W[][2]={{-1.0f,.45f},{-.80f,.70f},{.95f,-.55f},{.60f,.95f},{.80f,.80f}};for(auto&k:W)pon(UVA,k[0],k[1],1.4f);}asienta(120);cucha=true;carga(75);CP=v3(.20f,1.15f,.30f);}
 if(esc==3){REC=0;masa=1;cucha=true;suelta=1;tue=.22f;pim=.15f;moja=1.2f;BH=.3f;CP=v3(.05f,.7f,.1f);for(int i=0;i<330;i++){F a=rn()*6.2832f,r=1.32f*sqrtf(rn());V q={r*cosf(a),0,r*sinf(a)};q.y=ymasa(q)-.012f;T.push_back(nueva(MIGA,q,.05f+.05f*rn()));T.back().rc=0;}carga(26);for(auto&k:T)if(k.pega)k.l0.y+=.05f;}
 if(esc==4){REC=1;suelta=1;tue=.06f;pim=0;hogaza=1;BH=.26f;B0=.20f;llena(500,.12f);asienta(120);int n=T.size();for(int i=0;i<560;i++){F a=rn()*6.28f,r=.42f*sqrtf(rn());T.push_back(nueva(MIGA,v3(r*cosf(a)-.05f,2.7f+.3f*rn(),r*sinf(a)+.1f),.065f+.06f*rn()));}for(size_t i=n;i<T.size();i++)T[i].espera=2.2f*rn();}
 if(esc==5||esc==8){REC=1;suelta=1;tue=.06f;pim=0;BH=esc==5?.40f:.04f;B0=esc==5?.20f:.10f;llena(esc==5?2100:1300,.12f);asienta(130);if(esc==5)for(int i=0;i<420;i++){F a=rn()*6.28f,r=1.0f*sqrtf(rn());Pt k=nueva(GOTA,v3(r*cosf(a),2.9f,r*sinf(a)),.030f+.022f*rn());k.espera=3.2f*rn();T.push_back(k);}}
 if(esc==6){REC=0;oil=1;BH=0;B0=.06f;dor=0;const F K[][2]={{-.62f,-.30f},{.10f,-.62f},{-.15f,.42f},{.55f,.62f},{-.86f,.35f},{.78f,-.35f},{-.30f,-.95f},{.10f,.98f},{.30f,.05f}};for(auto&k:K)pon(CHOR,k[0],k[1],.2f);const F Q[][2]={{-.50f,.80f},{-1.0f,-.10f},{.52f,-.98f},{1.0f,.18f},{-.20f,-.08f},{.45f,.33f},{-.72f,-.72f},{-.45f,.12f}};for(auto&k:Q)pon(PANC,k[0],k[1],.35f);pon(AJO,-.25f,.72f,.3f);pon(AJO,.75f,.0f,.3f);pon(AJO,.15f,-.32f,.3f);pon(AJO,.85f,.85f,.3f);pon(AJO,-.90f,.68f,.3f);pon(AJO,-.55f,-.52f,.3f);asienta(90);}
 if(esc==9){REC=0;BH=.42f;B0=.02f;llena(2800);pim=0;asienta(120);cucha=true;CP=v3(.5f,.5f,.2f);}
 if(cucha)ligada();}
// estado en el instante s (u = 0…1 de la secuencia); se llama en cada subpaso
static F DUR=2;
static void anima(F s,F dt){static const F TT=P("tt",DUR);F u=s/TT;ang=s*3;
 if(esc==1){ // la cuchara, ya cargada, sube y sacude: las migas saltan
  F y=1.22f+.42f*io((s-.3f)/1.2f)+.03f*sinf(s*13)*(s<1.5f);F a=.10f*sinf(s*3.2f);CP=v3(.20f+a+.10f*io(s/1.2f),y,.48f);
  static F nx=0;if(s>=nx){nx=s+(s>1.5f?.24f:.10f);V g=CP;CP=v3(.05f+.5f*sinf(s*5),.52f,.2f+.4f*cosf(s*4.1f));salto(3.7f,.42f,.13f);CP=g;}
  if(rn()<.30f)for(auto&k:T)if(k.pega&&k.l0.y>.10f&&rn()<.03f){k.pega=false;k.v=v3((rn()-.5f)*1.6f,1.6f+rn(),(rn()-.2f)*1.4f);break;}ligada();}
 if(esc==2){CP=v3(.12f,1.22f+.16f*io(u)+.02f*sinf(s*5),.40f);ligada();}
 if(esc==3){CP=v3(.05f+.18f*sinf(s*1.4f),.50f+.55f*io(s/1.5f),.12f+.10f*cosf(s*1.4f));ligada();}
 if(esc==5)moja=io(u*1.1f);
 if(esc==6){dor=io(u*1.15f);for(auto&a:T)if(rn()<.02f)a.v.y+=.35f;}
 if(esc==7){pim=.45f*io((s-1.9f)/1.0f);F k=io((s-2.55f)/.35f);F w=(s-2.6f)*4.2f;CP=v3(.55f*cosf(w),mixf(2.9f,.50f,k),.55f*sinf(w));if(s>2.9f){static F nx=0;if(s>=nx){nx=s+.12f;salto(2.8f,.45f,.18f);}}}
 if(esc==9){F w=s*4.4f;F r=.62f+.22f*sinf(s*1.7f);CP=v3(r*cosf(w),.50f+.07f*sinf(w*2),r*sinf(w));tue=.16f+.86f*io(u*1.05f);static F nx=0;if(s>=nx){nx=s+.13f;salto(2.9f,.42f,.20f);}}
}
int main(int n,char**v){for(int i=2;i<n;i++){char*e=strchr(v[i],'=');*e=0;A[v[i]]=atof(e+1);}
 esc=P("esc",1);int N=P("n",1);DUR=P("dur",2);int solo_=P("k",-1);F skip=P("skip",0);int WW=P("w",540),HH=P("h",500),AA=P("aa",2);int solo=0;F gs=1;int saltaF=P("cada",1);
 monta();FILE*fp=strcmp(v[1],"-")?fopen(v[1],"wb"):stdout;F s=0;const F dt=1/60.f;while(s<skip){anima(s,dt);if(esc!=3)paso(dt);s+=dt;}
 for(int kf=0;kf<N;kf++){F ts=skip+(N>1?kf*(DUR-skip)/(N-1):0);while(s<ts-1e-4f){anima(s,dt);if(esc!=3)paso(dt);s+=dt;}anima(s,0);if(cucha)ligada();if(solo_>=0&&kf!=solo_)continue;rejilla();F u=N>1?kf/(F)(N-1):0;
 F az=(P("az",-24)+(P("az1",P("az",-24))-P("az",-24))*u)*M_PI/180,el=P("el",36)*M_PI/180,dist=9,fov=P("fov",23);V ta={P("tx",0),P("ty",.35f),P("tz",0)};pano=P("pano",0)>0?io(s/.7f):0;
 V ro=ta+v3(sinf(az)*cosf(el),sinf(el),cosf(az)*cosf(el))*dist,f=norm(ta-ro),r=norm(cross(f,v3(0,1,0))),up=cross(r,f);F s_=tanf(fov*M_PI/360);
 V L=norm(v3(-.62f,.95f,.42f)),L2=norm(v3(.75f,.5f,-.55f)),L3=norm(v3(.45f,.35f,.8f));vector<unsigned char> o(WW*HH*4);
struct Sm{V c;F a,sh,ao;int id;}; auto samp=[&](int x,int y,F jx,F jy,const Sm*rf=nullptr){F shg=0,aog=0;int idg=-1;V C={0,0,0};F al=0;F px=((x+jx)/WW*2-1)*s_,py=(1-(y+jy)/HH*2)*s_*HH/WW;V rd=norm(f+r*px+up*py);
  F t=dist-3.4f;bool hit=false;H h{0,0};F tg=rd.y<0?-ro.y/rd.y:1e9f;for(int i=0;i<260&&t<dist+4.5f;i++){h=mapa(ro+rd*t);if(h.d<.0007f){hit=true;break;}t+=h.d;if(t>tg)break;}
  if(hit&&t<tg+.01f){V p=ro+rd*t;V N=nrm(p,.0022f);mapa(p);M m=mat(h.m,p);idg=h.m*10000+(h.m>=MIGA?LID:0);bool ru=rf&&rf->id==idg;F sh=ru?rf->sh:shadow(p+N*.006f,L,9),a=ru?rf->ao:ao(p,N);shg=sh;aog=a;F nl=dot(N,L);F df=cl(nl)*sh;F wr=cl((nl+.6f)/1.6f)*(.45f+.55f*sh);F dif=mixf(df,wr,m.sss);
   V lit=v3(1,.93f,.82f)*(2.55f*dif)+v3(1,.78f,.6f)*(.5f*cl(dot(N,L2)))*a+v3(1,.9f,.8f)*(.62f*cl(dot(N,L3)*.7f+.3f)*a)+mix(v3(.34f,.24f,.20f),v3(.62f,.56f,.54f),N.y*.5f+.5f)*(.62f*a);
   V c=m.c*lit*.62f; if(m.sss>.2f)c=c+m.c*m.c*v3(1.f,.55f,.25f)*(.35f*m.sss*(1-df)*a);
   V hv=norm(L-rd);F spc=powf(cl(dot(N,hv)),m.gl)*sh*m.sp*1.5f;V rr=rd-N*(2*dot(N,rd));F fr=m.rf+(1-m.rf)*powf(cl(1+dot(N,rd)),5)*(m.rf>0?.35f:0.f);F oc=cl(a*1.1f);
   c=c*(1-fr)+v3(1,.95f,.88f)*spc+env(rr)*(fr*oc); C=c;al=1;}
  else if(gs>0&&tg<1e8f&&!solo){V p=ro+rd*tg;F R=hypotf(p.x,p.z);F Rm=2.9f;if(R<Rm){F sh=shadow(p+v3(0,.004f,0),L,4);F a=0;for(int i=1;i<7;i++){F hh=.06f*i;{mapa(p+v3(0,hh,0));a+=max(0.f,hh-DS)/hh/6;}}F q=cl(.55f*(1-sh)+.75f*a)*.75f*ss(Rm,1.5f,R);al=q;}}return Sm{C,al,shg,aog,idg};};
 vector<Sm> P1(WW*HH);
 #pragma omp parallel for schedule(dynamic,2)
 for(int y=0;y<HH;y++)for(int x=0;x<WW;x++)P1[y*WW+x]=samp(x,y,AA>1?.25f:.5f,AA>1?.25f:.5f);
 auto lu=[&](int x,int y){x=max(0,min(WW-1,x));y=max(0,min(HH-1,y));Sm&q=P1[y*WW+x];F l=min(1.2f,.3f*q.c.x+.6f*q.c.y+.1f*q.c.z);return sqrtf(max(l,0.f))*.9f+q.a;};
 #pragma omp parallel for schedule(dynamic,2)
 for(int y=0;y<HH;y++)for(int x=0;x<WW;x++){Sm q0=P1[y*WW+x];V C=q0.c;F al=q0.a;F nA=1;
  if(AA>1){F l=lu(x,y),d=max(max(fabsf(l-lu(x-1,y)),fabsf(l-lu(x+1,y))),max(fabsf(l-lu(x,y-1)),fabsf(l-lu(x,y+1))));if(d>.035f){F J[3][2]={{.75f,.25f},{.25f,.75f},{.75f,.75f}};for(auto&j:J){if(AA==3&&d<.32f&&&j!=&J[2])continue;Sm q=samp(x,y,j[0],j[1],&q0);C=C+q.c;al+=q.a;}nA=AA==3&&d<.32f?2:4;}}
  F a=al/nA;V c=al>0?C*(1/al):v3(0,0,0);auto tm=[](F x){x*=.92f;x=x*(2.51f*x+.03f)/(x*(2.43f*x+.59f)+.14f);return (int)(255*powf(cl(x),1/2.2f)+.5f);};
  unsigned char*q=&o[(y*WW+x)*4];q[0]=tm(c.x*1.02f);q[1]=tm(c.y*.945f);q[2]=tm(c.z);q[3]=(int)(255*cl(a)+.5f);}
 fwrite(o.data(),1,o.size(),fp);fflush(fp);}
}
