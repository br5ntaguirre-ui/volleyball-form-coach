// Compares one body position with positions measured on national-team players in match footage. No DOM here.
// Points per person: nose, shoulders, elbows, wrists, hips, knees, ankles (left, right). Origin at the hips, 100 = body height.
const MP=[0,11,12,13,14,15,16,23,24,25,26,27,28],SW=[0,2,1,4,3,6,5,8,7,10,9,12,11],W=[.5,1,1,1.4,1.4,1.6,1.6,.4,.4,1,1,1,1],WS=W.reduce((a,b)=>a+b);
export const LINKS=[[1,2],[1,3],[3,5],[2,4],[4,6],[1,7],[2,8],[7,8],[7,9],[9,11],[8,10],[10,12]];
export const LIB={spike:'spike',jserve:'spike',set:'set',receive:'pass',dig:'pass',block:'block'};
const mirror=p=>SW.map(j=>[-p[j][0],p[j][1]]);
const dist=(a,b)=>{let s=0;for(let j=0;j<13;j++)s+=W[j]*Math.hypot(a[j][0]-b[j][0],a[j][1]-b[j][1]);return s/WS};
const ang=(p,a,b,c)=>{const u=[p[a][0]-p[b][0],p[a][1]-p[b][1]],v=[p[c][0]-p[b][0],p[c][1]-p[b][1]],l=Math.hypot(...u)*Math.hypot(...v);return l?Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/l)))*180/Math.PI:NaN};
const lean=p=>{const x=(p[1][0]+p[2][0]-p[7][0]-p[8][0])/2,y=-(p[1][1]+p[2][1]-p[7][1]-p[8][1])/2;return Math.abs(Math.atan2(x,y))*180/Math.PI};
const knee=p=>(ang(p,7,9,11)+ang(p,8,10,12))/2,elb=p=>(ang(p,1,3,5)+ang(p,2,4,6))/2;
const M={
 spike:[['Hitting elbow','°',p=>ang(p,2,4,6)],['Hitting shoulder','°',p=>ang(p,8,2,4)],['Hand height above the shoulder','% of height',p=>p[2][1]-p[6][1]],['Trunk lean','°',lean],['Knees','°',knee]],
 set:[['Elbows','°',elb],['Hands above the nose','% of height',p=>p[0][1]-(p[5][1]+p[6][1])/2],['Trunk lean','°',lean],['Knees','°',knee]],
 pass:[['Elbows','°',elb],['Hands below the shoulders','% of height',p=>(p[5][1]+p[6][1]-p[1][1]-p[2][1])/2],['Trunk lean','°',lean],['Knees','°',knee],['Foot width','% of height',p=>Math.hypot(p[11][0]-p[12][0],p[11][1]-p[12][1])]],
 block:[['Elbows','°',elb],['Hands above the nose','% of height',p=>p[0][1]-(p[5][1]+p[6][1])/2],['Difference between hands','% of height',p=>Math.abs(p[5][1]-p[6][1])],['Trunk lean','°',lean],['Knees','°',knee]]};
let D;
export function parse(j){const o={events:j.events,n:0};for(const[k,s]of Object.entries(j.skills)){const b=atob(s.p),v=new Int8Array(b.length);for(let i=0;i<b.length;i++)v[i]=b.charCodeAt(i);
  o[k]=Array.from({length:s.n},(_,i)=>({e:+s.e[i],p:Array.from({length:13},(_,q)=>[v[i*26+q*2],v[i*26+q*2+1]])}));o.n+=s.n}return o}
export const load=()=>D??=fetch('pros.json').then(r=>{if(!r.ok)throw Error('pros');return r.json()}).then(parse).catch(e=>{D=null;throw e});
const near=(L,p,both,skip)=>{const m=both&&mirror(p);return L.map((q,i)=>{if(i===skip)return{d:1e9,q};const a=dist(p,q.p),b=both?dist(m,q.p):1e9;return{d:Math.min(a,b),q,flip:b<a}}).sort((a,b)=>a.d-b.d)};
const K=8,mean=a=>a.slice(0,K).reduce((s,x)=>s+x.d,0)/K;
// How far pros are from each other, from every 12th player, so "typical" has a meaning.
const spread=(L,both)=>L.sp??=L.filter((_,i)=>i%12===0).map((q,i)=>mean(near(L,q.p,both,i*12))).sort((a,b)=>a-b);
export function comparePro(db,skill,im,H,hand){
  const k=LIB[skill];if(!k)return null;const L=db[k],both=k!=='spike',c=[(im[23][0]+im[24][0])/2,(im[23][1]+im[24][1])/2];
  let p=MP.map(j=>[(im[j][0]-c[0])/H*100,(im[j][1]-c[1])/H*100]);const left=k==='spike'&&hand==='L';if(left)p=mirror(p);
  const N=near(L,p,both),d=mean(N),sp=spread(L,both),pct=Math.round(100*sp.filter(x=>x<d).length/sp.length);
  // Pros filmed from a similar angle: same apparent shoulder and hip width and trunk direction.
  const sig=q=>[q[1][0]-q[2][0],q[7][0]-q[8][0]],s=sig(p),V=L.map(q=>{const t=sig(q.p),a=Math.hypot(t[0]-s[0],t[1]-s[1]),b=Math.hypot(t[0]+s[0],t[1]+s[1]);return{q,d:both?Math.min(a,b):a}}).sort((a,b)=>a.d-b.d).slice(0,Math.max(120,L.length>>2));
  const rows=M[k].map(([n,u,f])=>{const a=V.map(x=>f(x.q.p)).filter(Number.isFinite).sort((x,y)=>x-y),v=f(p),g=z=>a[Math.round(z*(a.length-1))];return{n,u,v,lo:g(.1),mid:g(.5),hi:g(.9),below:a.filter(x=>x<v).length/a.length}});
  return{lib:k,n:L.length,view:V.length,d,pct,me:left?mirror(p):p,close:N.slice(0,3).map(x=>({d:x.d,e:db.events[x.q.e],p:x.flip||left?mirror(x.q.p):x.q.p})),rows};
}
