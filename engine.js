// Turns a sequence of body poses into key moments, measurements and scored feedback. No DOM here, so it can be tested on its own.
export const J={nose:0,earL:7,earR:8,shL:11,shR:12,elL:13,elR:14,wrL:15,wrR:16,hipL:23,hipR:24,knL:25,knR:26,anL:27,anR:28,heL:29,heR:30,toL:31,toR:32};
export const BONES=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28],[27,29],[29,31],[28,30],[30,32]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(...a),mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];
const deg=(a,b)=>{const l=len(a)*len(b);return l?Math.acos(Math.max(-1,Math.min(1,dot(a,b)/l)))*180/Math.PI:NaN};
const jointAng=(a,b,c)=>deg(sub(a,b),sub(c,b));
const med=a=>{const s=a.filter(Number.isFinite).sort((x,y)=>x-y);return s.length?s[s.length>>1]:NaN};
const UP=[0,-1,0];

// Fill short gaps, then smooth lightly over time.
export function clean(frames,sigma=0.035){
  const n=frames.length,good=f=>!!f.lm&&f.lm.reduce((a,p)=>a+(p.v??1),0)/33>.4,ok=frames.map(good),out=frames.map(f=>({t:f.t,ok:good(f),cam:f.cam||[0,0],im:null,wo:null,vis:null}));
  const idx=ok.map((o,i)=>o?i:-1).filter(i=>i>=0);if(idx.length<4)return null;
  for(let i=0;i<n;i++){
    const near=idx.filter(k=>Math.abs(frames[k].t-frames[i].t)<=Math.max(3*sigma,0.13));
    if(!near.length){const k=idx.reduce((a,b)=>Math.abs(b-i)<Math.abs(a-i)?b:a);near.push(k);out[i].far=true}
    const wts=near.map(k=>Math.exp(-((frames[k].t-frames[i].t)**2)/(2*sigma*sigma))+1e-6);
    out[i].im=[];out[i].wo=[];out[i].vis=[];
    for(let j=0;j<33;j++){let s=0,a=[0,0,0],b=[0,0,0],v=0;
      near.forEach((k,q)=>{const L=frames[k].lm[j],W=frames[k].w[j],w=wts[q]*(0.05+(L.v??1));s+=w;a[0]+=L.x*w;a[1]+=L.y*w;a[2]+=(L.z||0)*w;b[0]+=W.x*w;b[1]+=W.y*w;b[2]+=W.z*w;v+=(L.v??1)*w});
      out[i].im.push(a.map(x=>x/s));out[i].wo.push(b.map(x=>x/s));out[i].vis.push(v/s)}
  }
  return out;
}
function series(F,hand){
  const D=hand==='L'?{s:11,e:13,w:15,h:23,k:25,a:27}:{s:12,e:14,w:16,h:24,k:26,a:28},N=hand==='L'?{s:12,e:14,w:16,h:24,k:26,a:28}:{s:11,e:13,w:15,h:23,k:25,a:27};
  const seg=F.map(f=>{const m=f.im,d=(a,b)=>Math.hypot(m[a][0]-m[b][0],m[a][1]-m[b][1]);
    return Math.max(d(11,23),d(12,24))+Math.max(d(23,25),d(24,26))+Math.max(d(25,27),d(26,28))});
  // Body height in pixels from the best-seen trunk and leg lengths nearby in time, so a zoom or a run toward the camera does not break it.
  const HH=F.map(f=>{const s=seg.filter((_,k)=>Math.abs(F[k].t-f.t)<.6&&!F[k].far).sort((a,b)=>a-b);return (s[Math.floor(s.length*.85)]||med(seg))*1.32});
  return {D,N,H:HH,rows:F.map((f,i)=>{
    const H=HH[i],c=f.cam,w=f.wo,m=f.im,sh=mid(w[11],w[12]),hp=mid(w[23],w[24]);
    const foot=[(w[31][0]-w[29][0]+w[32][0]-w[30][0])/2,0,(w[31][2]-w[29][2]+w[32][2]-w[30][2])/2],head=[w[0][0]-(w[7][0]+w[8][0])/2,0,w[0][2]-(w[7][2]+w[8][2])/2];
    let fw=[foot[0]+head[0],0,foot[2]+head[2]];const fl=len(fw)||1;fw=fw.map(x=>x/fl);
    const arm=(S)=>{const v=sub(w[S.w],w[S.s]);return deg(v,[0,1,0])*(dot(v,fw)<0?-1:1)};
    return {t:f.t,ok:f.ok,far:f.far,fw,
      kD:jointAng(w[D.h],w[D.k],w[D.a]),kN:jointAng(w[N.h],w[N.k],w[N.a]),hD:jointAng(w[D.s],w[D.h],w[D.k]),
      eD:jointAng(w[D.s],w[D.e],w[D.w]),eN:jointAng(w[N.s],w[N.e],w[N.w]),
      abD:jointAng(w[D.h],w[D.s],w[D.e]),abN:jointAng(w[N.h],w[N.s],w[N.e]),
      armD:arm(D),armN:arm(N),upD:deg(sub(w[D.e],w[D.s]),[0,1,0]),upN:deg(sub(w[N.e],w[N.s]),[0,1,0]),
      lean:deg(sub(sh,hp),UP),thigh:deg(sub(w[D.k],w[D.h]),[0,1,0]),
      H,cam:c,hipY:((m[23][1]+m[24][1])/2-c[1])/H,hipX:((m[23][0]+m[24][0])/2-c[0])/H,footY:(Math.max(m[27][1],m[28][1],m[31][1],m[32][1])-c[1])/H,
      wrD:-(m[D.w][1]-m[D.s][1])/H,wrN:-(m[N.w][1]-m[N.s][1])/H,
      headGap:-((m[15][1]+m[16][1])/2-m[0][1])/H,hands:Math.hypot(...sub(w[15],w[16])),handGap:Math.hypot(m[15][0]-m[16][0],m[15][1]-m[16][1])/H,shW:Math.hypot(...sub(w[11],w[12])),
      front:dot(sub(w[D.w],w[D.s]),fw),stance:Math.hypot(w[27][0]-w[28][0],w[27][2]-w[28][2]),
      sq:Math.abs(m[11][0]-m[12][0])/H,vis:f.vis}})};
}
const argm=(R,a,b,f)=>{let k=-1,best=-Infinity;for(let i=Math.max(0,a);i<=Math.min(R.length-1,b);i++){const v=f(R[i],i);if(Number.isFinite(v)&&v>best){best=v;k=i}}return k};
const at=(R,t)=>{let k=0;R.forEach((r,i)=>{if(Math.abs(r.t-t)<Math.abs(R[k].t-t))k=i});return k};

export function findEvents(S,skill,fix={}){
  const R=S.rows,n=R.length,E={},real=(i)=>!R[i].far;
  const win=(i,b,a)=>[at(R,R[i].t-b),at(R,R[i].t+a)];
  // The person slid to the contact, so search close to that moment.
  const h=fix.hint!=null?at(R,fix.hint):null,near=['set','block'].includes(skill)?.35:.2,[H0,H1]=h!=null?win(h,near,near):[0,n-1];
  if(['spike','jserve','block'].includes(skill)){
    const blk=skill==='block',high=r=>(blk?.7*Math.min(r.wrD,r.wrN)+.3*Math.max(r.wrD,r.wrN):r.wrD+.0015*r.eD+.8*Math.max(-.2,Math.min(.5,r.wrD-r.wrN)))-(h!=null?1.5*Math.abs(r.t-fix.hint):0);
    let c=fix.contact!=null?at(R,fix.contact):argm(R,H0,H1,(r,i)=>r.far?NaN:high(r)+(h!=null?0:.5*(R[Math.max(0,i-12)].hipY-r.hipY)));
    // A fast arm can be too blurred to follow. Then trust the moment the person chose and leave the arm out.
    const top=c<0?-1:blk?Math.min(R[c].wrD,R[c].wrN):R[c].wrD;
    if(!blk&&(top<.13||R[c].wrN>R[c].wrD)){const k=fix.contact??fix.hint;if(k==null||R[at(R,k)].far)return{contact:-1};c=at(R,k);E.noArm=true}
    if(blk&&top<.1){if(fix.contact==null&&Math.max(R[c].wrD,R[c].wrN)<.13)return{contact:-1};E.noArm=true} // one arm hidden by the net or a teammate
    E.contact=c;
    // Plant: knees most bent with the trunk forward, before the time in the air.
    const [l0]=win(c,.75,0),l1=at(R,R[c].t-(blk?.2:.3));
    let zs=0;for(let k=l0;k<=c;k++)zs=Math.max(zs,Math.abs(R[k].H/R[c].H-1),.6*Math.hypot(R[k].cam[0]-R[c].cam[0],R[k].cam[1]-R[c].cam[1])/R[c].H);const hw=zs<.2?200:30; // trust hip height only when the camera is steady
    const load=argm(R,l0,Math.max(l0,l1),r=>r.far?NaN:(blk?-(r.kD+r.kN)/2:-r.hD-(r.kD+r.kN)*.35+.4*Math.min(r.lean,45))+hw*r.hipY);E.load=load<0?l0:load;
    const [a2,b2]=win(c,.2,.25);const ap=argm(R,Math.max(a2,E.load),b2,r=>-r.hipY);E.peak=ap;
    let floor=-Infinity;for(let k=Math.max(0,E.load-3);k<=Math.min(n-1,E.load+3);k++)floor=Math.max(floor,R[k].footY);
    let off=E.load;while(off<Math.min(ap,c)&&R[off].footY>floor-.045)off++;E.takeoff=off;
    let ln=Math.max(ap,c);while(ln<n-1&&R[ln].footY<floor-.045&&R[ln].t-R[ap].t<.7)ln++;E.land=ln;E.landed=R[ln].footY>=floor-.045&&!R[ln].far&&R[off].footY<floor-.03&&ln>Math.max(ap,c);
    let cam=0,hr=0;for(let k=off;k<=ln;k++){cam=Math.max(cam,Math.hypot(R[k].cam[0]-R[off].cam[0],R[k].cam[1]-R[off].cam[1])/R[off].H);hr=Math.max(hr,Math.abs(R[k].H/R[off].H-1))}E.steady=cam<.35&&hr<.25;E.cam=cam;E.hr=hr;
    const [,e]=win(ln,0,.4);E.absorb=E.landed?argm(R,ln,e,r=>r.far?NaN:-(r.kD+r.kN)):-1;
    const [s0]=win(E.load,.7,0);E.start=s0;
    E.back=argm(R,s0,E.load,r=>r.far?NaN:r.armD<0?-r.armD:0);
    E.cock=argm(R,Math.min(c,Math.max(E.load+1,Math.min(off,c))),c,r=>r.far?NaN:-r.eD-(r.front>0?30:0));
  }else if(skill==='fserve'){
    let c=fix.contact!=null?at(R,fix.contact):argm(R,H0,H1,(r,i)=>{if(r.far)return NaN;const [a,b]=win(i,.12,.12);return r.wrD+.0012*r.eD+.02*Math.max(0,R[i].wrD-R[a].wrD)});
    E.contact=c;const [a,b]=win(c,.6,.5);E.cock=argm(R,a,c,r=>r.upD>55?-r.eD:NaN);if(E.cock<0)E.cock=a;E.finish=argm(R,c,b,r=>-r.wrD);E.start=a;
  }else if(skill==='set'){
    let rel;
    if(fix.contact!=null){const k=at(R,fix.contact),[,b]=win(k,0,.3);rel=argm(R,k,b,r=>r.headGap>-.03?r.eD+r.eN:NaN);if(rel<0)rel=k;E.contact=k}
    else{
      rel=argm(R,H0,H1,(r,i)=>{if(r.far||r.headGap<.02||r.hands>.6)return NaN;const [a]=win(i,.35,0);let m=1e9;for(let k=a;k<=i;k++)if(R[k].headGap>-.06)m=Math.min(m,R[k].eD+R[k].eN);return (r.eD+r.eN-m)+200*r.headGap});
      if(rel<0)return{contact:-1};
      const [a]=win(rel,.24,0);E.contact=argm(R,a,rel,r=>r.far||r.headGap<-.02?NaN:-(r.eD+r.eN)+400*Math.min(.12,r.headGap));if(E.contact<0)E.contact=rel;
    }
    E.release=rel;const [l]=win(E.contact,.6,0);E.load=argm(R,l,E.contact,r=>-(r.kD+r.kN));const [,b]=win(rel,0,.35);E.finish=b;
  }else{ // receive, dig
    let c=fix.contact!=null?at(R,fix.contact):argm(R,H0,H1,(r,i)=>{if(r.far||r.handGap>.14||r.headGap>0)return NaN;const [a,b]=win(i,.1,.1);return Math.min(40,(R[b].upD+R[b].upN-R[a].upD-R[a].upN)/2)*.5+(r.eD+r.eN)*.5-Math.abs((r.upD+r.upN)/2-50)*1.5-r.handGap*300-(h!=null?120*Math.abs(r.t-fix.hint):0)});
    if(c<0)return{contact:-1};
    E.contact=c;const [a]=win(c,.5,0),[,b]=win(c,0,.35);E.ready=a;E.load=argm(R,a,c,r=>-(r.kD+r.kN));E.finish=b;
  }
  return E;
}
const CM=100;
// Each measurement: how to compute it, the reference numbers, and which coaching topics explain it.
// refs: [group, mean, sd, source]; the first ref that matches the chosen group is the target. rule: a coaching rule with limits set by this app.
const jumpM=(borrow)=>[
 {id:'kneeLoad',n:'Knee bend before take-off',u:'°',at:'load',need:'legD',f:(r)=>r.kD,dir:0,w:1.2,refs:[['men',90,4,'fuchs'],['women',96,6,'fuchs']],topics:['load','steps'],lo:'You sink deeper than the reference before you jump, which can slow your take-off.',hi:'Your hitting-side knee stays too straight before take-off, so your legs add less to the jump.',ok:'Your legs load to a strong depth before take-off.',borrow},
 {id:'hipLoad',n:'Hip bend before take-off',u:'°',at:'load',need:'legD',f:r=>r.hD,dir:0,w:.8,refs:[['men',97,7,'fuchs'],['women',108,11,'fuchs']],topics:['load','lean'],lo:'You fold more at the hips than the reference.',hi:'Your hips stay open as you plant, so your glutes add less push.',ok:'Your hips load well.',borrow},
 {id:'lean',n:'Forward trunk lean at the plant',u:'°',at:'load',need:'trunk',calc:(S,E)=>{const R=S.rows,t=R[E.load].t;return Math.max(...R.filter(r=>!r.far&&r.lean<75&&Math.abs(r.t-t)<.25).map(r=>r.lean))},dir:0,w:.7,refs:[['men',38,4,'fuchs'],['women',33,6,'fuchs']],topics:['lean'],lo:'You are quite upright at the plant.',hi:'Your chest drops further forward than the reference at the plant.',ok:'Good forward lean as you plant.',borrow},
 {id:'backswing',n:'Arm backswing',u:'°',at:'back',need:'armD',f:r=>r.armD<0?-r.armD:0,dir:1,w:1.1,refs:[['men',115,14,'fuchs'],['women',107,33,'fuchs']],topics:['arms'],lo:'Your arms do not swing far enough behind you before the jump, so you lose lift.',hi:'',ok:'Full double-arm backswing.',borrow},
 {id:'legExt',n:'Knee straightening at take-off',u:'°',at:'takeoff',need:'legs',calc:(S,E)=>{let v=0;for(let k=E.load;k<=E.contact;k++)if(!S.rows[k].far)v=Math.max(v,S.rows[k].kD,S.rows[k].kN);return v},dir:1,w:.8,refs:[['any',171,6,'ridgspike']],topics:['load','arms'],lo:'You leave the ground before your legs finish pushing.',ok:'You push all the way through the floor.',borrow}
];
const airM=(ref,sdE)=>[
 {id:'offarm',n:'Non-hitting arm height in the air',u:'°',at:'cock',need:'armN',f:r=>r.abN,dir:1,w:.8,rule:[75,15],topics:['offarm','draw'],lo:'Your non-hitting arm is low in the air, so your shoulders cannot open and close with force.',ok:'Your non-hitting arm is up and helps your shoulders open.'},
 {id:'shContact',n:'Hitting shoulder angle at contact',u:'°',at:'contact',need:'armD',f:r=>r.abD,dir:1,w:1,refs:[['any',ref[0],ref[1],'reeser']],topics:['reach','elbow'],lo:'Your elbow is low at contact, so you hit the ball lower than you could.',hi:'Your upper arm is very steep at contact, which can crowd the shoulder.',ok:'Your upper arm is in the reference range at contact.'},
 {id:'elContact',n:'Elbow straightness at contact',u:'°',at:'contact',need:'armD',f:r=>r.eD,dir:1,w:1.2,refs:sdE,topics:['reach','elbow','speed'],lo:'Your arm is still bent at contact, so you lose height and speed.',ok:'You reach the ball with a long arm.'},
 {id:'front',n:'Hand position in front of the shoulder',u:' cm',at:'contact',need:'armD',f:r=>r.front*CM,dir:1,w:.8,rule:[8,8],topics:['front','reach','toss','under'],lo:'Your hand is level with or behind your shoulder at contact. You are probably under the ball.',ok:'You contact the ball in front of your shoulder.'}
];
const flight={id:'jump',n:'Jump height from time in the air',u:' cm',w:.9,dir:1,need:'feet',calc:(S,E,o)=>{if(!E.landed||!E.steady)return NaN;const t=S.rows[E.land].t-S.rows[E.takeoff].t;return t>.3&&t<.88?9.81*t*t/8*CM:NaN},at:'peak',topics:['steps','arms','load'],lo:'Your jump is lower than the reference group. Load, arm swing and a quick last step are the usual gains.',ok:'Your jump height matches the reference group.'};
const landing={id:'landing',n:'Knee bend on landing',u:'°',at:'absorb',need:'legD',f:r=>Math.min(r.kD,r.kN),dir:-1,w:.6,refs:[['any',123,14,'ridgspike']],topics:['landing'],hi:'You land with stiff legs. Bend your knees more to protect them.',ok:'You absorb the landing well.'};
export const SKILLS={
 spike:{n:'Spike',m:[...jumpM(),{...flight,refs:[['men',64,9,'fuchs'],['women',37,8,'fuchs']]},...airM([133,7],[['any',146,10,'reeser']]),landing],moments:[['back','Backswing'],['load','Plant'],['takeoff','Take-off'],['cock','Arm drawn'],['contact','Contact'],['absorb','Landing']]},
 jserve:{n:'Jump serve',m:[...jumpM('spike'),{...flight,refs:[['men',64,9,'fuchs'],['women',37,8,'fuchs']],borrow:'spike'},...airM([129,11],[['men',133,6,'bari'],['women',132,26,'reeser']]),landing],moments:[['back','Backswing'],['load','Plant'],['takeoff','Take-off'],['cock','Arm drawn'],['contact','Contact'],['absorb','Landing']]},
 fserve:{n:'Float serve',m:[
   {id:'draw',n:'Elbow height as the arm draws back',u:'°',at:'cock',need:'armD',f:r=>r.abD,dir:1,w:1,rule:[85,12],topics:['elbow','steps'],lo:'Your elbow drops below shoulder height as you draw back.',ok:'Your elbow is high as you draw back.'},
   {id:'shContact',n:'Hitting shoulder angle at contact',u:'°',at:'contact',need:'armD',f:r=>r.abD,dir:1,w:1.1,refs:[['any',133,11,'reeser']],topics:['reach'],lo:'You contact the ball low.',hi:'Your upper arm is very steep at contact.',ok:'Your shoulder angle matches the reference.'},
   {id:'elContact',n:'Elbow straightness at contact',u:'°',at:'contact',need:'armD',f:r=>r.eD,dir:1,w:1.1,refs:[['any',130,17,'reeser']],topics:['reach','pop'],lo:'Your arm is short at contact.',ok:'Your arm is long at contact.'},
   {id:'front',n:'Hand position in front of the shoulder',u:' cm',at:'contact',need:'armD',f:r=>r.front*CM,dir:1,w:1,rule:[8,8],topics:['toss','reach'],lo:'The contact is above or behind you. The toss is probably too close.',ok:'You contact the ball in front of you.'},
   {id:'tall',n:'Trunk lean at contact',u:'°',at:'contact',need:'trunk',f:r=>r.lean,dir:-1,w:.7,rule:[15,8],topics:['toss','speed'],hi:'Your body is tilting a lot at contact, often because you chase the toss.',ok:'You stay tall through contact.'}],
   moments:[['start','Start'],['cock','Arm drawn'],['contact','Contact'],['finish','Finish']]},
 set:{n:'Set',m:[
   {id:'kneeLoad',n:'Knee bend before the set',u:'°',at:'load',need:'legs',f:r=>(r.kD+r.kN)/2,dir:0,w:1,refs:[['any',142,8,'ridgset','sdset']],topics:['legs','feet'],lo:'You sink deeper than the reference setters.',hi:'Your legs stay straight, so your arms do all the work.',ok:'Your legs load the set.'},
   {id:'elContact',n:'Elbow bend at contact',u:'°',at:'contact',need:'arms',f:r=>(r.eD+r.eN)/2,dir:0,w:1,refs:[['any',137,9,'ridgset','sdset']],topics:['hands','high'],lo:'The ball drops deep into your hands before you push.',hi:'Your arms are nearly straight when the ball arrives, so you cannot cushion it.',ok:'Your elbows take the ball in a good position.'},
   {id:'elRelease',n:'Arm extension at release',u:'°',at:'release',need:'arms',f:r=>(r.eD+r.eN)/2,dir:1,w:1.2,refs:[['any',162,8,'ridgset','sdset']],topics:['extend','finish'],lo:'You stop the push early. Extend your arms fully.',ok:'You extend fully through the ball.'},
   {id:'kneeRelease',n:'Leg extension at release',u:'°',at:'release',need:'legs',f:r=>(r.kD+r.kN)/2,dir:1,w:.8,refs:[['any',170,7,'ridgset','sdset']],topics:['legs'],lo:'Your legs do not finish the push with your arms.',ok:'Your legs and arms finish together.'},
   {id:'high',n:'Hands above eye level at contact',u:'% of height',at:'contact',need:'arms',f:r=>r.headGap*100,dir:1,w:1.1,rule:[5,3],topics:['high','mid'],lo:'You take the ball at face level or lower. Take it above your forehead.',ok:'You take the ball high.'},
   {id:'still',n:'Body drift between contact and release',u:'% of height',at:'release',need:'trunk',calc:(S,E)=>Math.abs(S.rows[E.release].hipX-S.rows[E.contact].hipX)*100,dir:-1,w:.7,rule:[4,3],topics:['still','square'],hi:'You are still moving while you set.',ok:'You are still when you set.'}],
   moments:[['load','Legs load'],['contact','Contact'],['release','Release'],['finish','Finish']]}
};
const plat=(lab)=>[
 {id:'elbows',n:'Platform straightness at contact',u:'°',at:'contact',need:'arms',f:r=>{const e=Math.min(r.eD,r.eN);return e<115?NaN:e}, /* nobody passes with elbows this bent, so it is a bad reading */dir:1,w:1.3,refs:[['any',172,5,'ridgpass'],['novice',161,7,'ridgpass']],topics:['angle','early','arms','early'],lo:'Your elbows bend at contact, so the platform is soft and the ball sprays.',ok:'Your platform is straight and solid.'},
 {id:'armUp',n:'Upper arm swing at contact',u:'° from vertical',at:'contact',need:'arms',f:r=>(r.upD+r.upN)/2,dir:-1,w:1.1,refs:[['any',51,6,'ridgpass'],['novice',58,8,'ridgpass']],topics:['hold','angle','arms'],hi:'Your arms are already high at contact, which means you are swinging at the ball.',ok:'Your platform is quiet and low.'},
 {id:'trunk',n:'Trunk lean at contact',u:'°',at:'contact',need:'trunk',f:r=>r.lean,dir:0,w:1,refs:[['any',20,10,'ridgpass'],['novice',9,5,'ridgpass']],topics:['forward','under','go'],lo:'You are upright at contact. Skilled passers lean over the ball.',hi:'You bend a long way over at the waist.',ok:'Your shoulders are over the ball.'},
 {id:'knee',n:'Knee bend at contact',u:'°',at:'contact',need:'legs',f:r=>(r.kD+r.kN)/2,dir:-1,w:.9,refs:[['any',147,11,'ridgpass'],['novice',143,12,'ridgpass']],topics:['still','under','base'],hi:'Your legs are nearly straight at contact.',ok:'You stay in your legs.'},
 {id:'swing',n:'Arm travel after contact',u:'°',at:'finish',need:'arms',calc:(S,E)=>{const a=S.rows[E.contact],b=S.rows[E.finish];return (b.upD+b.upN-a.upD-a.upN)/2},dir:-1,w:.8,refs:[['any',35,11,'ridgpass'],['novice',38,11,'ridgpass']],topics:['hold','angle','arms'],hi:'Your arms keep swinging up after contact. Hold the platform.',ok:'You hold your platform after contact.'},
 {id:'stance',n:'Foot width at contact',u:'× shoulders',at:'contact',need:'legs',f:r=>r.stance/r.shW,dir:1,w:.6,rule:[1.1,.25],topics:['still','feet','base'],lo:'Your feet are narrow, so it is hard to stay balanced.',ok:'You have a wide, stable base.'},
 {id:'still',n:'Body movement around contact',u:'% of height',at:'contact',need:'trunk',calc:(S,E)=>{const R=S.rows,a=at(R,R[E.contact].t-.12),b=at(R,R[E.contact].t+.06);return Math.hypot(R[b].hipX-R[a].hipX,R[b].hipY-R[a].hipY)*100},dir:-1,w:.8,rule:[8,5],topics:['still','feet'],hi:'You are still moving at contact.',ok:'You are stopped at contact.'}];
SKILLS.receive={n:'Serve receive',m:plat(),moments:[['ready','Ready'],['load','Lowest point'],['contact','Contact'],['finish','Hold']]};
SKILLS.dig={n:'Dig',m:plat().map(m=>m.id==='knee'?{...m,refs:undefined,rule:[125,15],topics:['still','base','go'],hi:'You are too tall for a hard-driven ball. Get lower.',ok:'You are low enough for a hard-driven ball.'}:m.refs?{...m,borrow:'receive'}:m),moments:[['ready','Ready'],['load','Lowest point'],['contact','Contact'],['finish','Hold']]};
SKILLS.block={n:'Block',m:[
 {id:'handsReady',n:'Hands height before the jump',u:'% of height',at:'load',need:'arms',f:r=>Math.min(r.wrD,r.wrN)*100,dir:1,w:1,rule:[-4,6],topics:['hands','ready'],lo:'Your hands drop low before you jump, so they get over the net late.',ok:'Your hands stay high while you load.'},
 {id:'kneeLoad',n:'Knee bend before the jump',u:'°',at:'load',need:'legs',f:r=>(r.kD+r.kN)/2,dir:-1,w:1,rule:[120,12],topics:['ready','steps'],hi:'You jump from nearly straight legs.',ok:'You load your legs for the jump.'},
 {id:'elPeak',n:'Arm extension at the top',u:'°',at:'contact',need:'arms',f:r=>Math.min(r.eD,r.eN),dir:1,w:1.2,rule:[162,8],topics:['extend','wall'],lo:'Your arms are bent at the top of the block.',ok:'Your arms are locked long at the top.'},
 {id:'even',n:'Difference between your hands at the top',u:'% of height',at:'contact',need:'arms',f:r=>Math.abs(r.wrD-r.wrN)*100,dir:-1,w:.8,rule:[4,3],topics:['wall','square'],hi:'One hand is clearly lower than the other.',ok:'Both hands are level.'},
 {id:'press',n:'Hands in front of the shoulders',u:' cm',at:'contact',need:'arms',calc:(S,E,o,F)=>{const f=F[E.contact].wo,r=S.rows[E.contact],w=mid(f[15],f[16]),s=mid(f[11],f[12]);return dot(sub(w,s),r.fw)*CM},dir:1,w:1,rule:[14,8],topics:['press','core'],lo:'You reach straight up instead of pressing over the net.',ok:'You press your hands forward over the net.'},
 {...flight,refs:[['men',58,9,'zhao'],['women',32,5,'ficklin']],topics:['ready','steps']},
 {id:'drift',n:'Sideways drift in the air',u:'% of height',at:'absorb',need:'trunk',calc:(S,E)=>E.landed&&E.steady?Math.abs(S.rows[E.land].hipX-S.rows[E.takeoff].hipX)*100:NaN,dir:-1,w:.9,rule:[14,8],topics:['drift','square'],hi:'You drift through the air instead of going straight up.',ok:'You go straight up and down.'},
 {...landing,topics:['ready','drift']}],
 moments:[['start','Start'],['load','Load'],['takeoff','Take-off'],['contact','Top of block'],['absorb','Landing']]};
const NEED=(D,N)=>({legD:[D.h,D.k,D.a],legs:[23,24,25,26,27,28],feet:[27,28],armD:[D.s,D.e,D.w,D.h],armN:[N.s,N.e,N.w],arms:[11,12,13,14,15,16],trunk:[11,12,23,24]});
const ERR={'°':8,'° from vertical':8,' cm':5}; // allowance for single-camera pose error

// The pose model sometimes swaps left and right, mostly from behind. Keep the labels steady over time,
// then use the hit itself: at contact the hitting hand is the higher one.
const SW=[0,4,5,6,1,2,3,8,7,10,9,12,11,14,13,16,15,18,17,20,19,22,21,24,23,26,25,28,27,30,29,32,31],swap=f=>({...f,lm:SW.map(j=>f.lm[j]),w:SW.map(j=>f.w[j])});
export function steadySides(frames,o){
  const id=frames.map((f,i)=>f.lm?i:-1).filter(i=>i>=0);if(id.length<4)return frames;
  const key=[11,12,13,14,15,16,23,24,25,26,27,28],tor=m=>Math.hypot(m[11].x+m[12].x-m[23].x-m[24].x,m[11].y+m[12].y-m[23].y-m[24].y)/2,H=med(id.map(i=>tor(frames[i].lm)))*3.4;
  const V=id.map(i=>[frames[i],swap(frames[i])]),hit=['spike','jserve','fserve'].includes(o.skill)?(o.contact??o.hint):null,D=o.hand==='L'?15:16,N=31-D;
  const own=(f,q)=>.03*q+(hit!=null&&Math.abs(f.t-hit)<=.1?3*Math.max(0,Math.min(.4,(f.lm[D].y-f.lm[N].y)/H)):0);
  const step=(a,b)=>{const p=a.cam||[0,0],c=b.cam||[0,0];return key.reduce((s,j)=>s+Math.min(.5,Math.hypot(b.lm[j].x-c[0]-a.lm[j].x+p[0],b.lm[j].y-c[1]-a.lm[j].y+p[1])/H),0)/key.length};
  let cost=[own(V[0][0],0),own(V[0][1],1)];const from=[];
  for(let k=1;k<V.length;k++){const nx=[],fr=[];for(const q of[0,1]){const c=[0,1].map(r=>cost[r]+step(V[k-1][r],V[k][q]));fr[q]=c[1]<c[0]?1:0;nx[q]=c[fr[q]]+own(V[k][q],q)}cost=nx;from[k]=fr}
  const out=frames.slice();let q=cost[1]<cost[0]?1:0;for(let k=V.length-1;k>=0;k--){out[id[k]]=V[k][q];if(k)q=from[k][q]}
  return out;
}
export function analyse(frames,o){
  const F=clean(steadySides(frames,o));if(!F)return{error:'no-body'};
  const S=series(F,o.hand),E=findEvents(S,o.skill,o),sk=SKILLS[o.skill],need=NEED(S.D,S.N),R=S.rows;
  if(E.contact<0||E.contact==null)return{error:'no-move'};
  const mets=sk.m.map(m=>{
    const i=E[m.at],r=R[i];let v=NaN,seen=0;
    if(r){v=m.calc?m.calc(S,E,o,F):m.f(r);seen=med(need[m.need].map(j=>r.vis[j]))}
    let ref=m.refs?.find(q=>q[0]===o.group)||m.refs?.find(q=>q[0]==='any');
    const [mean,sd]=ref?[ref[1],ref[2]]:m.rule;const e=Math.hypot(sd,ERR[m.u]||0);
    const out={id:m.id,n:m.n,u:m.u,moment:m.at,i,t:r?.t,v,mean,sd,tol:e,ref,refs:m.refs||[],rule:!!m.rule&&!ref,borrow:m.borrow,topics:m.topics,w:m.w,dir:m.dir};
    if(!Number.isFinite(v)||Math.abs(v)===Infinity||seen<.5||r.far||(E.noArm&&['shContact','elContact','front','elPeak','even','press'].includes(m.id)))return{...out,state:'unseen'};
    const z=(v-mean)/e,bad=m.dir===1?-z:m.dir===-1?z:Math.abs(z),side=z<0?'lo':'hi';
    out.z=z;out.score=Math.round(bad<=1?100-8*Math.max(0,bad):Math.max(25,92-26*(bad-1)));
    out.state=bad<=1?'good':bad<=2?'watch':'fix';out.text=out.state==='good'?m.ok:(m[side]||m.ok);return out});
  const seen=mets.filter(m=>m.state!=='unseen'),W=seen.reduce((a,m)=>a+m.w,0);
  const c=R[E.contact],view=c.sq>.17?'front or back':'side';
  const track=frames.filter(f=>f.lm).length/frames.length;
  return{F,S,E,mets,score:seen.length>=3&&track>=.45?Math.round(seen.reduce((a,m)=>a+m.score*m.w,0)/W):null,view,track,moments:sk.moments.map(([k,n])=>({k,n,i:E[k],t:R[E[k]]?.t})).filter(m=>m.t!=null&&!R[m.i].far)};
}
export function cuesFor(CUES,skill,met,n=2){const l=[];for(const t of met.topics)for(const c of CUES)if(c.topic===t&&c.skills.includes(skill)&&!l.includes(c))l.push(c);return l.slice(0,n)}
