/* =====================================================================
   v98: LA SOMBRA – nový vzhled: lovec z bažin (loutka z obrázku)
   klobouk s rákosím, stéblo v puse, puška s optikou a dvojnožkou.
   Díly: stehna a holeně (s botami) obou nohou, trup, hlava, klobouk,
   puška a ruce (ruce se hýbou s puškou, bez pušky zůstanou prázdné). Nohy řeší jednoduchá IK (chodidla na zemi),
   puška se otáčí v rameni. Kreslí bosse, odstřelovače v hnízdech,
   náhradní postavy ve scénách, medailon i plakáty.
   ===================================================================== */
const SBI={};let SBok=0;
(function(){const ks=Object.keys(SBA.p);let n=ks.length;ks.forEach(k=>{const im=new Image();im.onload=()=>{SBI[k]=im;if(--n==0)SBok=1};im.onerror=()=>{if(--n==0)SBok=1};im.src=SBA.p[k].u})})();
const SBJ=SBA.j,SBK=.19,SBL1=SBJ.knB[1]-SBJ.hipB[1],SBL2=SBJ.gy-SBJ.knB[1],SBO=[440,SBJ.gy];
function sbP(k){const d=SBA.p[k],im=SBI[k];if(!d||!im)return;X.drawImage(im,d.ox,d.oy,d.w,d.h)}
/* malá afinní matematika (pro polohu ústí hlavně) */
function sbMul(m,n){return[m[0]*n[0]+m[2]*n[1],m[1]*n[0]+m[3]*n[1],m[0]*n[2]+m[2]*n[3],m[1]*n[2]+m[3]*n[3],m[0]*n[4]+m[2]*n[5]+m[4],m[1]*n[4]+m[3]*n[5]+m[5]]}
function sbRA(m,p,a){const c=Math.cos(a),s=Math.sin(a);return sbMul(sbMul(sbMul(m,[1,0,0,1,p[0],p[1]]),[c,s,-s,c,0,0]),[1,0,0,1,-p[0],-p[1]])}
function sbAp(m,x,y){return[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]]}
/* IK nohy: kyčel → chodidlo, kd=+1 koleno dopředu; vrací úhly od svislice (kladně k +x) */
function sbIK(hx,hy,fx,fy,kd){let dx=fx-hx,dy=fy-hy,d=Math.hypot(dx,dy);const dm=SBL1+SBL2-.5;if(d>dm){dx*=dm/d;dy*=dm/d;d=dm}if(d<20)d=20;
 const a=Math.atan2(dx,dy),c=(SBL1*SBL1+d*d-SBL2*SBL2)/(2*SBL1*d),b=Math.acos(Math.max(-1,Math.min(1,c))),a1=a+kd*b,kx=hx+Math.sin(a1)*SBL1,ky=hy+Math.cos(a1)*SBL1;
 return[a1,Math.atan2(hx+dx-kx,hy+dy-ky)]}
/* matice trupu a pušky (pro ústí) */
function sbGunM(o){let m=[1,0,0,1,0,o.bob||0];m=sbRA(m,SBJ.pel,o.lean||0);m=sbMul(m,[1,0,0,1,o.gx||0,o.gy||0]);return sbRA(m,SBJ.sh,o.gun||0)}
function sbMuz(o){const m=sbGunM(o);return sbAp(m,SBJ.muz[0],SBJ.muz[1])}
/* kresba v souřadnicích obrázku (volající nastaví měřítko a posun) */
function sbDraw(o){const bob=o.bob||0;
 [['B',SBJ.hipB,o.fB||[0,0],o.kB||1,393],['F',SBJ.hipF,o.fF||[0,0],o.kF||1,492]].forEach(([n,h,f,kd,rx])=>{
  const hx=h[0],hy=h[1]+bob,[a1,a2]=sbIK(hx,hy,rx+f[0],SBJ.gy+f[1],kd),kn=SBJ['kn'+n];
  X.save();X.translate(hx,hy);X.rotate(-a1);X.translate(-h[0],-h[1]);
  X.save();X.translate(kn[0],kn[1]);X.rotate(-(a2-a1));X.translate(-kn[0],-kn[1]);sbP('sh'+n);X.restore();
  sbP('th'+n);X.restore()});
 X.save();X.translate(0,bob);X.translate(SBJ.pel[0],SBJ.pel[1]);X.rotate(o.lean||0);X.translate(-SBJ.pel[0],-SBJ.pel[1]);
 X.save();X.translate(SBJ.neck[0],SBJ.neck[1]);X.rotate(o.hd||0);X.translate(-SBJ.neck[0],-SBJ.neck[1]);sbP('head');
 if(!o.noHat){X.save();X.translate(SBJ.hatP[0]+(o.hx||0),SBJ.hatP[1]+(o.hy||0));X.rotate(o.ht||0);X.translate(-SBJ.hatP[0],-SBJ.hatP[1]);sbP('hat');X.restore()}
 X.restore();
 sbP('torso');
 X.save();X.translate(o.gx||0,o.gy||0);X.translate(SBJ.sh[0],SBJ.sh[1]);X.rotate(o.gun||0);X.translate(-SBJ.sh[0],-SBJ.sh[1]);if(!o.noGun)sbP('rifle');sbP('arms');X.restore()
 X.restore()}
/* klek s puškou (odstřel) */
function sbKneel(o,aim){o.bob=118;o.fB=[-150,-12];o.kB=1;o.fF=[110,0];o.kF=1;o.lean=-.04;o.gun=aim||0;o.hd=(aim||0)*.4;return o}
/* póza podle stavu bosse */
function sbPose(e){const B=e.bst,tm=e.tm|0,t=e.t2||T,mv=bV(e),air=e.z>(e.gf==null?e.z:e.gf)+2,o={bob:Math.sin(t*.08)*4,lean:0,hd:Math.sin(t*.05)*.03,gun:.05,gx:0,gy:0,fB:[0,0],fF:[0,0]};
 if(Math.abs(mv)>.12&&!air&&B!='snipe'&&B!='shot'){const ph=(e.gd||0)*Math.PI/38,sw=Math.sin(ph);o.fB=[-sw*80,-Math.max(0,Math.cos(ph))*40];o.fF=[sw*80,-Math.max(0,-Math.cos(ph))*40];o.bob=10-Math.abs(Math.cos(ph))*10;o.lean=.07;o.gun=.06+Math.sin(ph*2)*.04;o.hd=-.03}
 if(air||B=='flip'){o.fB=[-30,-170];o.fF=[90,-190];o.bob=-6;o.gun=-.4;o.lean=-.06;o.hd=-.08}
 if(B=='combo'){const k=Math.max(0,1-((46-tm)%12)/6);o.gx=k*80;o.gy=k*6;o.gun=-.04;o.lean=.12+k*.08;o.fF=[60,0];o.fB=[-50,0];o.bob=12}
 else if(B=='kick'&&tm<20){o.fF=[250,-250];o.kF=1;o.lean=-.24;o.gun=-.6;o.bob=-4;o.hd=-.1}
 else if(B=='lunge'){if(tm>18){o.bob=34;o.lean=.22;o.gun=.3;o.fF=[70,0];o.fB=[-70,0]}else{o.bob=36;o.lean=.36;o.gx=70;o.gun=-.02;o.fF=[190,0];o.fB=[-190,-6]}}
 else if(B=='shot'){sbKneel(o,-.02)}
 else if(B=='snipe'){const dx=(p?p.x-e.x:200)*e.face,dz=(p?p.z+50:0)-(e.z+100);sbKneel(o,Math.max(-.5,Math.min(.45,Math.atan2(-dz,Math.max(40,dx)))))}
 else if(B=='mines'){if(tm>28){o.lean=-.14;o.gun=.7;o.hd=-.12;o.fF=[40,0];o.fB=[-40,0]}else{o.lean=.18;o.gun=.55;o.gx=20;o.fF=[70,0];o.fB=[-60,0];o.bob=10}}
 else if(B=='tired'||B=='stuck'){o.lean=.28;o.bob=30;o.gun=.42;o.gy=34;o.gx=-14;o.hd=.25;o.fF=[40,0];o.fB=[-40,0]}
 else if(B=='rage'){o.lean=-.08;o.gun=-.7;o.hd=-.15;o.bob=-4}
 if(e.lost&&e.lost.w)o.noGun=1;if(e.lost&&e.lost.hat)o.noHat=1;return o}
/* kresba bosse / náhradní postavy */
function sbBoss(e){if(e.st=='dead'&&e.dt>140)return;const s=sc(LY)*1.14,sx=e.x-cam,sy=LY-e.z,o=sbPose(e);
 shd(sx,LY-(e.gf==null?e.z:e.gf),46*s,8*s,.3);
 X.save();X.translate(sx+(e.hs>0?R(-2,2):0),sy);X.scale(e.face,1);bDead(e);if(e.hs>0)X.filter='brightness(1.7)';
 X.scale(s*SBK,s*SBK);X.translate(-SBO[0],-SBO[1]);sbDraw(o);X.filter='none';X.restore();
 const m=sbMuz(o);bSave(e,s,(m[0]-SBO[0])*SBK,(m[1]-SBO[1])*SBK)}
dSnp=function(e){return bDrawW(e,sbBoss,'n')};
/* ústí hlavně ve scénách místo pevného odhadu */
{const S=BPS.n,f0=S.front;S.front=function(c,t,q){const hx=q._hx,hz=q._hz;if(hx==null)return f0.apply(this,arguments);
 const ox=q.x,oz=q.z,fc=q.face;/* front počítá ústí jako q.x+face*150, q.z+140 – posuneme q dočasně */
 q.x=hx-fc*150;q.z=hz-140;try{return f0.apply(this,arguments)}finally{q.x=ox;q.z=oz}}}
