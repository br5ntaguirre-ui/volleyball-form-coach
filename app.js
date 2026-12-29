import {SOURCES,CUES,VIDEOS} from './catalog.js';
import {analyse,cuesFor,SKILLS,BONES} from './engine.js';
import {openStory,motto} from './story.js';
import {load as loadPros,comparePro,LINKS,LIB} from './pros.js';
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={get(k,d){try{return JSON.parse(localStorage.getItem('vfc.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('vfc.'+k,JSON.stringify(v))}catch{}}};
let skill=store.get('skill','spike');if(!SKILLS[skill])skill='spike';
const st={seed:null,frames:null,res:null,cur:0,fix:null,run:0};

// ---------- hero figure: a reference position per skill (joints in a 400 x 420 box)
const FIG={ // head, neck, hip, elbows, hands, knees, feet
 spike:{h:[182,120],n:[178,150],p:[160,240],eA:[205,108],wA:[232,58],eB:[214,178],wB:[196,212],kA:[128,290],fA:[84,318],kB:[176,300],fB:[140,352],net:1,ball:[252,40]},
 jserve:{h:[182,120],n:[178,150],p:[158,238],eA:[150,112],wA:[118,84],eB:[222,120],wB:[262,88],kA:[122,286],fA:[80,312],kB:[172,298],fB:[134,346],ball:[270,38]},
 fserve:{h:[190,128],n:[186,158],p:[180,256],eA:[212,116],wA:[236,68],eB:[222,196],wB:[206,232],kA:[160,326],fA:[136,396],kB:[214,322],fB:[232,396],ball:[262,48]},
 set:{h:[180,132],n:[180,164],p:[178,262],eA:[214,140],wA:[208,92],eB:[148,142],wB:[166,92],kA:[202,326],fA:[190,396],kB:[158,328],fB:[146,396],ball:[188,64]},
 receive:{h:[190,168],n:[180,196],p:[132,274],eA:[214,238],wA:[256,272],eB:[210,244],wB:[256,274],kA:[186,322],fA:[160,396],kB:[158,336],fB:[112,396],ball:[272,238]},
 dig:{h:[204,206],n:[190,230],p:[130,292],eA:[222,274],wA:[264,302],eB:[218,280],wB:[264,304],kA:[196,336],fA:[176,396],kB:[150,350],fB:[92,396],ball:[284,270]},
 block:{h:[232,130],n:[228,160],p:[218,256],eA:[256,106],wA:[288,56],eB:[250,110],wB:[278,58],kA:[206,316],fA:[186,366],kB:[222,318],fB:[208,370],net:1,ball:[318,60]}};
function figure(){const f=FIG[skill],L=(a,b,w,c)=>`<path d="M${a} L${b}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 $('fig').innerHTML=`<path d="M-600 422 L1000 342" stroke="#5a5a5a" stroke-width="2"/>`+
 (f.net?`<g stroke="#5a5a5a" stroke-width="2">${Array.from({length:30},(_,i)=>`<path d="M${302+i*18} 92 V188"/>`).join('')}${[0,1,2,3].map(i=>`<path d="M302 ${108+i*24} H820"/>`).join('')}</g><path d="M300 90 H820" stroke="#f5f5f5" stroke-width="7"/><path d="M302 86 V384" stroke="#8a8a8a" stroke-width="9"/>`:'')+
 `<ellipse cx="${f.p[0]}" cy="${390-f.p[0]/20}" rx="66" ry="8" fill="#0a0a0a"/>`+
 L(f.n,f.eB,17,'#8d8d8d')+L(f.eB,f.wB,13,'#8d8d8d')+L(f.p,f.kB,25,'#262626')+L(f.kB,f.fB,16,'#8d8d8d')+L(f.n,f.p,44,'#ee6a3c')+L(f.p,f.kA,27,'#3a3a3a')+L(f.kA,f.fA,17,'#e4e4e4')+
 L(f.fA,[f.fA[0]+17,f.fA[1]+3],13,'#fff')+L(f.fB,[f.fB[0]+17,f.fB[1]+3],13,'#fff')+`<circle cx="${f.h[0]}" cy="${f.h[1]}" r="21" fill="#e4e4e4"/><path d="M${f.h[0]-22} ${f.h[1]+2} a22 22 0 0 1 40 -13 q-20 2 -40 13" fill="#3a3a3a"/>`+
 L(f.n,f.eA,19,'#e4e4e4')+L(f.eA,f.wA,14,'#e4e4e4')+
 `<g transform="translate(${f.ball})"><circle r="21" fill="#ffd21f"/><path d="M-21 0 Q0 -14 21 0 M-12 -17 Q2 0 -10 18 M13 -16 Q4 2 14 15" fill="none" stroke="#0a0a0a" stroke-width="3.5"/></g>`}
const CONTACT={spike:'the hand hits the ball',jserve:'the hand hits the ball',fserve:'the hand hits the ball',set:'the ball touches the hands',receive:'the ball touches the arms',dig:'the ball touches the arms',block:'the hands are highest over the net'};
function skills(){$('skills').innerHTML=Object.entries(SKILLS).map(([k,s])=>`<button data-k="${k}" aria-pressed="${k===skill}">${s.n}</button>`).join('');figure();$('findHelp').textContent=`Slide to where ${CONTACT[skill]}. Get this frame right, because everything is measured from it. Then tap yourself if the circle is on someone else. Best clips: side view, slow motion if your phone has it, phone still, whole body in frame from first step to landing.`}
$('skills').onclick=e=>{const k=e.target.dataset.k;if(!k)return;skill=k;store.set('skill',k);skills();st.fix=null;$('fs').value=k;lib(true)};
for(const id of['hand','group']){const v=store.get(id);if(v)$(id).value=v;$(id).onchange=()=>{store.set(id,$(id).value);if(st.frames)compute()}}

// ---------- pose model
let lmP;
async function bytes(url,total,label,base){const r=await fetch(url);if(!r.ok)throw Error('load '+url);const rd=r.body.getReader(),ch=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;prog(base+.1*Math.min(1,n/total),`${label} ${(n/1e6).toFixed(0)} of ${(total/1e6).toFixed(0)} MB`)}return new Blob(ch)}
function model(){return lmP??=(async()=>{
  const V=await import('./vendor/vision_bundle.mjs');
  const wasm=await bytes('vendor/vision_wasm_internal.wasm',9574032,'Loading body tracker,',0),task=await bytes('vendor/pose_full.json',12531438,'Loading body model,',.1);
  const fs={wasmLoaderPath:new URL('vendor/vision_wasm_internal.js',location.href).href,wasmBinaryPath:URL.createObjectURL(new Blob([wasm],{type:'application/wasm'}))},parts=JSON.parse(await task.text()).map(atob),buf=new Uint8Array(parts.reduce((n,p)=>n+p.length,0));let o=0;for(const p of parts)for(let i=0;i<p.length;i++)buf[o++]=p.charCodeAt(i);
  const mk=(mode,n)=>V.PoseLandmarker.createFromOptions(fs,{canvas:document.createElement('canvas'),/* some versions of Safari cannot run it on an off-screen canvas */baseOptions:{modelAssetBuffer:buf.slice(),delegate:'CPU'},runningMode:mode,numPoses:n,minPoseDetectionConfidence:.2,minPosePresenceConfidence:.2,minTrackingConfidence:.2});
  // One finds people from scratch. The other follows one body from frame to frame, which holds on when the finder misses.
  const m=await mk('IMAGE',3);m.clock=0;try{m.follow=await mk('VIDEO',1);forget(m)}catch(e){m.follow=null}return m})().catch(e=>{lmP=null;throw e})}
// Camera movement between two frames, from a small grey copy of the whole picture.
const tiny=document.createElement('canvas');tiny.width=96;const tg=tiny.getContext('2d',{willReadFrequently:true});
function grey(){const h=Math.round(96*vid.videoHeight/vid.videoWidth);if(tiny.height!==h)tiny.height=h;tg.drawImage(vid,0,0,96,h);const d=tg.getImageData(0,0,96,h).data,o=new Float32Array(96*h);for(let i=0;i<o.length;i++)o[i]=d[i*4]*.3+d[i*4+1]*.6+d[i*4+2]*.1;return{o,h}}
function camShift(a,b){const w=96,h=a.h,M=7,cost=(dx,dy)=>{let s=0,n=0;for(let y=M;y<h-M;y+=2)for(let x=M;x<w-M;x+=2){s+=Math.min(30,Math.abs(a.o[y*w+x]-b.o[(y+dy)*w+x+dx]));n++}return s/n};
  let best=[0,0],m=cost(0,0)-.15;for(let y=-M;y<=M;y++)for(let x=-M;x<=M;x++){const c=cost(x,y);if(c<m){m=c;best=[x,y]}}
  const[x,y]=best,par=(l,c,r)=>{const d=l-2*c+r;return d>0?Math.max(-.5,Math.min(.5,.5*(l-r)/d)):0},c=cost(x,y),k=vid.videoWidth/96;
  return[(x+(Math.abs(x)<M?par(cost(x-1,y),c,cost(x+1,y)):0))*k,(y+(Math.abs(y)<M?par(cost(x,y-1),c,cost(x,y+1)):0))*k]}
const vid=$('vid'),crop=document.createElement('canvas');crop.width=crop.height=448;const cx=crop.getContext('2d',{willReadFrequently:true});
const seekTo=t=>new Promise(r=>{t=Math.max(0,Math.min((vid.duration||0)-.001,t));if(Math.abs(vid.currentTime-t)<1e-4&&vid.readyState>=2)return r();let d;const done=()=>{clearTimeout(d);vid.removeEventListener('seeked',done);r()};d=setTimeout(done,2500);vid.addEventListener('seeked',done);vid.currentTime=t});
// Find people inside a square of the current frame. Returns landmarks in video pixels.
function detect(m,x,y,s,follow){cx.fillStyle='#000';cx.fillRect(0,0,448,448);cx.drawImage(vid,x-s/2,y-s/2,s,s,0,0,448,448);
  // Frames are sent as if one second apart, so the model does not smooth away a fast arm.
  const r=follow?m.follow.detectForVideo(crop,m.clock+=1000):m.detect(crop);if(!r.landmarks.length)return[];const px=cx.getImageData(0,0,448,448).data;return r.landmarks.map((l,i)=>[l,i]).filter(([l])=>l[11].y+l[12].y<l[23].y+l[24].y+.02).map(([l,i])=>{const lm=l.map(p=>({x:x-s/2+p.x*s,y:y-s/2+p.y*s,z:p.z*s,v:p.visibility??1}));const X=lm.map(p=>p.x),Y=lm.map(p=>p.y);
    const b={x0:Math.min(...X),x1:Math.max(...X),y0:Math.min(...Y),y1:Math.max(...Y)};b.h=Math.max(b.y1-b.y0,(b.x1-b.x0)*.8);b.cx=(lm[23].x+lm[24].x+lm[11].x+lm[12].x)/4;b.cy=(lm[23].y+lm[24].y+lm[11].y+lm[12].y)/4;b.vis=lm.reduce((a,p)=>a+p.v,0)/33;
    // Average shirt colour, to keep following the same person when players cross.
    const co=[0,0,0];let n=0;for(let u=.25;u<.8;u+=.125)for(let q=.15;q<.75;q+=.12){const X=(l[11].x*(1-u)+l[12].x*u)*(1-q)+(l[23].x*(1-u)+l[24].x*u)*q,Y=(l[11].y*(1-u)+l[12].y*u)*(1-q)+(l[23].y*(1-u)+l[24].y*u)*q,k=4*(Math.round(Y*447)*448+Math.round(X*447));if(X>0&&X<1&&Y>0&&Y<1){co[0]+=px[k];co[1]+=px[k+1];co[2]+=px[k+2];n++}}b.co=n?co.map(v=>v/n):null;
    return{lm,w:r.worldLandmarks[i].map((p,k)=>({x:p.x,y:p.y,z:p.z,v:lm[k].v})),b}})}
function forget(m){if(!m.follow)return;cx.fillStyle='#000';cx.fillRect(0,0,448,448);m.follow.detectForVideo(crop,m.clock+=1000)}
function findSeed(m,tap){const W=vid.videoWidth,H=vid.videoHeight,all=[];
  if(tap){for(const s of[.085,.12,.18,.3,.5,.8,1.2])for(const o of[0,-.2,.2])for(const p of detect(m,tap.x,tap.y+o*s*Math.max(W,H),Math.max(W,H)*s)){const pad=p.b.h*.12;if(tap.x>p.b.x0-pad&&tap.x<p.b.x1+pad&&tap.y>p.b.y0-pad&&tap.y<p.b.y1+pad&&p.b.vis>.4&&p.b.h<Math.max(W,H)*s*1.05)all.push({p,q:p.b.vis-Math.hypot(p.b.cx-tap.x,p.b.cy-tap.y)/p.b.h})}}
  else{const S=Math.max(W,H);for(const p of detect(m,W/2,H/2,S).filter(p=>p.b.vis>.4))all.push({p,q:p.b.h/S+p.b.vis*.3});
    const s=Math.min(W,H);for(const f of W>H?[.2,.5,.8]:[.5])for(const g of W>H?[.5]:[.3,.7])for(const p of detect(m,W*f,H*g,s))all.push({p,q:p.b.h/S+p.b.vis*.3})}
  // A body found at several zoom levels is real. One that joins two people together is usually found once.
  if(tap)for(const a of all)a.q+=.12*Math.min(4,all.filter(b=>b!==a&&Math.abs(Math.log(a.p.b.h/b.p.b.h))<.2&&Math.hypot(a.p.b.cx-b.p.b.cx,a.p.b.cy-b.p.b.cy)<.15*a.p.b.h).length);
  return all.sort((a,b)=>b.q-a.q)[0]?.p}

// ---------- choose the moment and the player
function prog(f,t){$('prog').hidden=false;$('pbar').style.width=Math.round(f*100)+'%';$('ptext').textContent=t}
function drawPick(){const c=$('pick'),k=Math.min(1,900/Math.max(vid.videoWidth,vid.videoHeight));c.width=vid.videoWidth*k;c.height=vid.videoHeight*k;const g=c.getContext('2d');g.drawImage(vid,0,0,c.width,c.height);const b=st.seed?.b;if(b){g.strokeStyle='#ffd21f';g.lineWidth=5;g.beginPath();g.ellipse((b.x0+b.x1)/2*k,(b.y0+b.y1)/2*k,b.h*.42*k,b.h*.6*k,0,0,7);g.stroke()}}
let seedJob=0;
async function reseed(tap){const j=++seedJob;$('who').textContent='Looking for the player.';try{const m=await model();if(j!==seedJob)return;if($('prog').hidden===false&&!st.busy)$('prog').hidden=true;st.seed=findSeed(m,tap)||null;st.seedT=vid.currentTime;drawPick();$('who').textContent=st.seed?'The circle shows who will be analyzed. Tap another player to switch.':tap?'I could not find a body there. Tap the middle of the player, or pick a clearer frame.':'No player found in this frame. Slide a little or tap the player.'}catch(e){console.error(e);$('who').textContent='The body tracker did not load. Check your connection and reload the page.'}}
$('file').onchange=async e=>{const f=e.target.files[0];if(!f)return;e.target.value='';if(st.url)URL.revokeObjectURL(st.url);st.url=URL.createObjectURL(f);st.seed=null;st.fix=null;$('result').hidden=true;$('setup').hidden=false;$('prog').hidden=true;$('who').textContent='Opening the video.';
  vid.src=st.url;vid.load();try{await vid.play();vid.pause()}catch{}
  if(vid.readyState<2)await new Promise(r=>{vid.onloadeddata=vid.onerror=r;setTimeout(r,8000)});
  if(!vid.videoWidth){$('who').textContent='This phone cannot open that video. Try one recorded with the camera app, or save it as MP4.';return}
  $('setup').scrollIntoView({behavior:'smooth'});$('seek').value=500;await seekTo(vid.duration*.5);drawPick();reseed()};
let sk;const moved=()=>{clearTimeout(sk);sk=setTimeout(async()=>{await seekTo($('seek').value/1000*vid.duration);st.seed=null;drawPick();reseed()},90)};
$('seek').oninput=moved;const nudge=d=>{$('seek').value=+$('seek').value+d*1000/vid.duration;moved()};$('seek').step='any';$('b1').onclick=()=>nudge(-.1);$('b2').onclick=()=>nudge(.1);
$('pick').onclick=e=>{const r=$('pick').getBoundingClientRect();reseed({x:(e.clientX-r.left)/r.width*vid.videoWidth,y:(e.clientY-r.top)/r.height*vid.videoHeight})};

// ---------- track the player through the clip
$('go').onclick=async()=>{const run=++st.run;st.busy=true;$('go').disabled=true;try{
  const m=await model();if(!st.seed){prog(.2,'Tap the player first.');return}
  const slow=+$('slow').value,mid=st.seedT,step=slow>1?1/50:1/30,before=1.9,after=1.2,out=new Map(),snap=document.createElement('canvas');
  const k=Math.min(1,720/Math.max(vid.videoWidth,vid.videoHeight));snap.width=vid.videoWidth*k;snap.height=vid.videoHeight*k;const sg=snap.getContext('2d');
  const n0=Math.min(Math.ceil(before/step),Math.floor(mid/slow/step)),n1=Math.min(Math.ceil(after/step),Math.floor((vid.duration-mid)/slow/step)),total=n0+n1+1;let done=0;
  const pass=async(dir,n)=>{forget(m);let b=st.seed.b,vx=0,vy=0,sx=0,sy=0,lost=0,cam=[0,0],pg=null;if(dir<0){await seekTo(mid);pg=grey()}
    for(let i=dir>0?0:1;i<=n;i++){if(run!==st.run)return;const q=i*dir;await seekTo(mid+q*step*slow);
      sg.drawImage(vid,0,0,snap.width,snap.height);const url=await new Promise(r=>snap.toBlob(x=>r(URL.createObjectURL(x)),'image/jpeg',.8));
      const gr=grey(),sh=pg?camShift(pg,gr):[0,0];pg=gr;cam=[cam[0]+sh[0],cam[1]+sh[1]];sx+=sh[0];sy+=sh[1];
      const px=b.cx+sx+vx*(lost+1),py=b.cy+sy+vy*(lost+1),look=(q,f)=>detect(m,px,py,b.h*q,f).map(p=>({p,d:Math.hypot(p.b.cx-px,p.b.cy-py)/b.h+Math.abs(Math.log(p.b.h/b.h))*.35+(p.b.co&&b.co?Math.max(0,Math.hypot(...p.b.co.map((v,z)=>v-b.co[z]))-25)/130:0)})).sort((x,y)=>x.d-y.d)[0],lim=.3+.1*lost,grow=.35*Math.min(lost,4);
      // Small or airborne bodies are easy to miss, so try other zoom levels before giving up on a frame.
      let c=null;if(lost*step<=.4){const f=m.follow&&look(1.75,true),n=look(1.75+grow);if(!(f&&f.d<lim))forget(m);c=n&&n.d<lim?n:f||n||null}if(!(c&&c.d<lim)){if(lost*step<=.4)for(const q of[1.35+grow,2.5+grow]){const n=look(q);if(n&&(!c||n.d<c.d))c=n;if(c&&c.d<lim)break}}
      const f={t:mid/slow+q*step,url,cam};if(c&&c.d<lim){const nb=c.p.b;vx=.6*(nb.cx-b.cx-sx)/(lost+1)+.4*vx;vy=.6*(nb.cy-b.cy-sy)/(lost+1)+.4*vy;sx=sy=0;nb.h=.8*b.h+.2*nb.h;nb.co=nb.co&&b.co?nb.co.map((v,z)=>.9*b.co[z]+.1*v):b.co||nb.co;b=nb;f.lm=c.p.lm;f.w=c.p.w;lost=0}else{lost++;vx*=.8;vy*=.8}
      out.set(q,f);done++;prog(.2+.8*done/total,`Reading frame ${done} of ${total}`);if(done%2===0)await new Promise(r=>setTimeout(r))}};
  await pass(1,n1);await pass(-1,n0);if(run!==st.run)return;
  st.frames?.forEach(f=>URL.revokeObjectURL(f.url));st.frames=[...out.entries()].sort((a,b)=>a[0]-b[0]).map(x=>x[1]);st.k=k;st.size=[snap.width,snap.height];st.fix=null;st.hint=mid/slow;st.saved=false;
  await Promise.all(st.frames.map(f=>new Promise(r=>{f.img=new Image();f.img.onload=f.img.onerror=r;f.img.src=f.url})));
  $('prog').hidden=true;compute();$('result').scrollIntoView({behavior:'smooth'});
 }catch(e){console.error(e);prog(0,'Something went wrong while reading the video. Try a shorter clip, or reload the page.')}finally{st.busy=false;$('go').disabled=false}};

// ---------- results
const fmt=(m,v)=>m.id==='handsReady'&&Number.isFinite(v)?`${Math.abs(Math.round(v))}% of height ${v<0?'below':'above'} the shoulders`:Number.isFinite(v)?(m.u==='× shoulders'?v.toFixed(1):Math.round(v))+(/^[° %]/.test(m.u)?m.u:' '+m.u):'';
const GR={men:'elite men',women:'elite women',any:'college players',novice:'junior beginners'};
function gauge(m){const pts=[m.v,m.mean-2.2*m.tol,m.mean+2.2*m.tol,...m.refs.map(r=>r[1])],lo=Math.min(...pts),hi=Math.max(...pts),p=v=>(4+92*(v-lo)/(hi-lo||1)).toFixed(1);
  const a=m.dir===1?m.mean-m.tol:m.dir===-1?lo:m.mean-m.tol,b=m.dir===1?hi:m.mean+m.tol;
  return `<div class="g" role="img" aria-label="You ${fmt(m,m.v)}, target ${fmt(m,m.mean)}"><i style="left:${p(a)}%;width:${p(b)-p(a)}%"></i>${m.refs.filter(r=>r!==m.ref).map(r=>`<s style="left:${p(r[1])}%"></s>`).join('')}<b style="left:${p(m.v)}%"></b></div>`}
function basis(m){if(m.rule)return'Coaching rule. The limit was chosen for this app, not measured in a study.';const s=SOURCES[m.ref[3]];
  return `Compared with ${m.ref[0]==='any'?'':GR[m.ref[0]]+', '}<a href="${s.u}" target="_blank" rel="noopener">${esc(s.who)}</a>${m.borrow?` (measured on a ${m.borrow==='spike'?'spike jump':'serve receive pass'})`:''}${m.ref[4]?'. That study gives averages only, so the range is this app\u2019s':''}.`}
const others=m=>m.refs.filter(r=>r!==m.ref).map(r=>`${GR[r[0]]} ${fmt(m,r[1])}`).join(', ');
const cueBox=c=>`<div class="cue"><p>${esc(c.text)}</p><p class="small">${esc(c.who)}. <a href="${SOURCES[c.src].u}" target="_blank" rel="noopener">${esc(SOURCES[c.src].t)}</a></p></div>`;
function vids(sk,n=2){const a=VIDEOS.filter(v=>v.skills.includes(sk)&&(v.k==='pro'||v.k==='teach')),s=(st.run*7)%a.length;return[...a.slice(s),...a.slice(0,s)].slice(0,n)}
const target=m=>m.id==='handsReady'?'hands near shoulder height':(m.dir===1?'at least ':m.dir===-1?'at most ':'about ')+fmt(m,m.dir===1?m.mean-m.tol:m.dir===-1?m.mean+m.tol:m.mean);
const NUM={1:'Your one thing',2:'Your two things',3:'Your three things'};
function compute(){const r=st.res=analyse(st.frames,{skill,hand:$('hand').value,group:$('group').value,contact:st.fix,hint:st.hint});$('result').hidden=false;$('review').innerHTML=$('pros').innerHTML=$('report').innerHTML=$('also').innerHTML='';
  st.err=r.error;if(r.error){st.res=null;$('scorebox').innerHTML=r.error==='no-move'?`<h2>I cannot see a ${SKILLS[skill].n.toLowerCase()} here</h2><p>Check the skill you picked, slide closer to the moment when ${CONTACT[skill]}, and make sure the circle is on you.</p>`:'<h2>I could not follow your body</h2><p>Film from the side, with your whole body in frame and good light, then try again.</p>';$('fixes').innerHTML=$('all').innerHTML=$('moments').innerHTML='';view(0);return}
  const seen=r.mets.filter(m=>m.state!=='unseen'),bad=seen.filter(m=>m.state!=='good').sort((a,b)=>(100-b.score)*b.w-(100-a.score)*a.w),top=bad.slice(0,3);
  $('scorebox').innerHTML=`<div class="score"><div><h2>${r.score==null?'Not enough of you was visible to judge':top.length?'Fix first: '+esc(top[0].n.toLowerCase()):'Everything measured is in range'}</h2><p class="small">${SKILLS[skill].n}, ${seen.length-bad.length} of ${seen.length} measurements in range${seen.length<r.mets.length?`, ${r.mets.length-seen.length} not visible`:''}.${r.view==='side'?'':' You are filmed from the front or back, so angles are rougher than from the side.'}${r.track<.75?' I lost you in some frames, so treat this as rough.':''}</p>${top.length?`<button class="btn" id="toStory">${NUM[top.length]}</button>`:''}</div></div>`;
  $('fixes').innerHTML=top.map(m=>`<div class="fix"><h3>${esc(m.n)}</h3><p>${esc(m.text)}</p><p><span class="val bad">You ${fmt(m,m.v)}</span>, target ${target(m)}</p>${gauge(m)}${cuesFor(CUES,skill,m).map(cueBox).join('')}<button class="btn" data-t="${m.i}">Show me the frame</button></div>`).join('')+
   `<div class="fix"><h3>Watch and copy</h3>${vids(skill,3).map(v=>`<p><a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">${esc(v.t)}</a></p>`).join('')}</div>`;
  $('all').innerHTML=r.mets.map(m=>`<div class="m"><div><h3>${esc(m.n)}</h3>${m.state==='unseen'?'<p>Not clearly visible in this clip.</p>':`<p class="${m.state==='good'?'good':'bad'}">${esc(m.text)}</p>`}<p class="small">${basis(m)}</p></div><div>${m.state==='unseen'?'':`<p><span class="val">You ${fmt(m,m.v)}</span>. Reference ${fmt(m,m.mean)}${others(m)?' ('+others(m)+')':''}</p>`+gauge(m)}</div></div>`).join('');
  $('report').innerHTML=top.length?`<div class="enter"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="100"/><circle class="c" cx="100" cy="100" r="66"/><circle cx="100" cy="100" r="34"/></svg><h2>${NUM[top.length]}</h2><p>${top.length>1?'A motto for each one, then what to change. Tap through before your next rep.':'One motto, then what to change. Everything else I measured is in range.'}</p><button class="btn main" id="startStory">Start</button></div>`:'';
  $('also').innerHTML=bad.length>3?`<h2>Work on these later</h2>${bad.slice(3).map(m=>`<div class="fix"><h3>${esc(motto(skill,m))} <span>${esc(m.n)}</span></h3><p>${esc(m.text)} <span class="val bad">You ${fmt(m,m.v)}</span>, reference ${fmt(m,m.mean)}.</p>${cuesFor(CUES,skill,m,1).map(cueBox).join('')}</div>`).join('')}`:'';
  const story=()=>{stop();openStory(top,{skill,esc,fmt,target,GR,basis,cueBox,cues:m=>cuesFor(CUES,skill,m),still})};for(const id of['toStory','startStory'])if($(id))$(id).onclick=story;
  $('limits').textContent='There is no overall score, because in my tests one could not tell amateur, college and Olympic spikes apart. Use the single corrections instead. Angles come from one camera, so expect about 8 degrees of error, and more if you film from the front or if other players cross in front. The app does not track the ball. If the contact frame is wrong, slide to the right frame and press “This frame is contact”.';
  $('moments').innerHTML=r.moments.map(m=>`<button data-t="${m.i}">${m.n}</button>`).join('');$('scrub').max=st.frames.length-1;view(r.E.contact);prosBox();reviewBox();save()}
// ---------- your contact position next to measured pro positions
function stick(p,cls,ghost){const L=q=>LINKS.map(([a,b])=>`<path d="M${q[a]} L${q[b]}"/>`).join('')+`<circle cx="${q[0][0]}" cy="${q[0][1]}" r="6"/>`;return `<svg viewBox="-56 -88 112 146" role="img">${ghost?`<g class="ghost">${L(ghost)}</g>`:''}<g class="${cls}">${L(p)}</g></svg>`}
const LN={spike:'spikes',set:'sets',pass:'digs and passes',block:'blocks'};
async function prosBox(){const r=st.res,box=$('pros');st.pro=null;if(!r||!LIB[skill]||r.F[r.E.contact].far)return;if(r.E.noArm){box.innerHTML=`<div class="panel"><h2>${skill==='block'?'One of your arms was hidden, so I could not compare it':'Your hitting arm was too blurred to compare'}</h2><p>I could not see ${skill==='block'?'both arms at the top of your block':'your arm at contact'}, so I left it out. Film from the side in slow motion, with bright light. If the contact frame is wrong, slide to the right one and press “This frame is contact”.</p></div>`;return}try{const db=await loadPros();if(r!==st.res)return;const i=r.E.contact,c=st.pro=comparePro(db,skill,r.F[i].im,r.S.H[i],$('hand').value);
  const word=c.pct<=75?'You look like the pros at contact':c.pct<=95?'You are close to the pros at contact':'Your position at contact is different from the pros';
  box.innerHTML=`<div class="panel"><h2>${word}</h2><p>I compared your body at contact with ${c.n.toLocaleString()} ${LN[c.lib]} by national-team players${skill==='jserve'?', because the pro footage has no labeled jump serves':''}. These are the three closest.</p>
   <div class="figs"><figure>${stick(c.me,'me')}<figcaption>You</figcaption></figure>${c.close.map(x=>`<figure>${stick(x.p,'pro',c.me)}<figcaption>${esc(x.e)}</figcaption></figure>`).join('')}</div>
   ${c.rows.map(x=>{const out=x.v<x.lo?'lower than most pros':x.v>x.hi?'higher than most pros':'';const lo=Math.min(x.lo,x.v),hi=Math.max(x.hi,x.v),m=(hi-lo||1)*.08,p=v=>(100*(v-lo+m)/(hi-lo+2*m)).toFixed(1),f=v=>Math.round(v)+x.u;return`<div class="pr"><div><h3>${x.n}</h3><p class="${out?'bad':'good'}">${out?'Yours is '+out:'In the pro range'}</p></div><div><p><span class="val">You ${f(x.v)}</span>. Pros ${Math.round(x.lo)} to ${f(x.hi)}</p><div class="g" role="img" aria-label="You ${f(x.v)}, pros ${f(x.lo)} to ${f(x.hi)}"><i style="left:${p(x.lo)}%;width:${p(x.hi)-p(x.lo)}%"></i><b style="left:${p(x.v)}%"></b></div></div></div>`}).join('')}
   <p class="small">The range covers 8 in 10 of the ${c.view} pros who appeared at the most similar angle to the camera. These are flat angles as the camera sees them, so they differ from the 3D angles in the list below. Positions come from the London 2012 Olympics, the 2015 World League, the 2015 World Grand Prix and one other international match.</p></div>`}catch(e){console.error(e)}}
function bones(g,i,p,k,hotJ){const lw=Math.max(1.5,st.res.S.H[i]*k/75);g.lineCap='round';
  for(const[a,b]of BONES){const hot=hotJ.includes(a)&&hotJ.includes(b);g.beginPath();g.moveTo(...p(a));g.lineTo(...p(b));g.strokeStyle='#0a0a0a';g.lineWidth=lw*1.9;g.stroke();g.strokeStyle=hot?'#ffd21f':'#fff';g.lineWidth=lw;g.stroke()}
  for(let j=11;j<29;j++){if(j>16&&j<23)continue;g.beginPath();g.arc(...p(j),lw*1.15,0,7);g.fillStyle='#ee6a3c';g.fill()}}
// A square still of the player at the moment a correction was measured, with that body part in yellow.
function still(c,m){const i=m.i,f=st.frames[i],F=st.res.F[i],{D,N}=st.res.S,k=st.k,[w,h]=st.size,X=F.im.slice(11).map(q=>q[0]*k),Y=F.im.map(q=>q[1]*k),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),s=Math.min(Math.max(x1-x0,y1-y0)*1.22,Math.max(w,h)),fit=(c,n)=>s>=n?(n-s)/2:Math.max(0,Math.min(n-s,c-s/2)),x=fit((x0+x1)/2,w),y=fit((y0+y1)/2,h),z=c.width/s,g=c.getContext('2d');
  g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);g.drawImage(f.img,-x*z,-y*z,w*z,h*z);
  const legs=[23,24,25,26,27,28,29,30,31,32],trunk=[11,12,23,24],hot={legD:m.id==='hipLoad'?[D.s,D.h,D.k]:[D.h,D.k,D.a],legs,feet:legs,armD:m.id==='elContact'?[D.s,D.e,D.w]:[D.h,D.s,D.e,D.w],armN:[N.s,N.e,N.w],arms:[11,13,15,12,14,16],trunk}[SKILLS[skill].m.find(q=>q.id===m.id).need];
  bones(g,i,j=>[(F.im[j][0]*k-x)*z,(F.im[j][1]*k-y)*z],k*z,hot)}
function view(i){i=Math.max(0,Math.min(st.frames.length-1,i));st.cur=i;$('scrub').value=i;const c=$('view'),[w,h]=st.size,f=st.frames[i],g=c.getContext('2d');if(c.width!==w||c.height!==h){c.width=w;c.height=h}g.drawImage(f.img,0,0,w,h);
  const F=st.res?.F[i];if(F&&!F.far)bones(g,i,j=>[F.im[j][0]*st.k,F.im[j][1]*st.k],st.k,$('hand').value==='L'?[11,13,15]:[12,14,16]);
  document.querySelectorAll('#moments button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.t===i))}
let tm;const stop=()=>{clearInterval(tm);tm=null;$('play').textContent='Play slowly'};
$('play').onclick=()=>{if(tm)return stop();$('play').textContent='Pause';if(st.cur>=st.frames.length-1)view(0);tm=setInterval(()=>{if(st.cur>=st.frames.length-1)return stop();view(st.cur+1)},110)};
$('scrub').oninput=()=>{stop();view(+$('scrub').value)};$('moments').onclick=e=>{if(e.target.dataset.t){stop();view(+e.target.dataset.t)}};
$('fixes').onclick=e=>{if(e.target.dataset.t){stop();view(+e.target.dataset.t);$('view').scrollIntoView({behavior:'smooth',block:'center'})}};
$('fixc').onclick=()=>{stop();st.fix=st.frames[st.cur].t;st.saved=false;compute()};

// ---------- written review by Claude, limited to cues in the catalogue
let sample=null;const use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
use('sample').then(s=>{sample=s;if(st.res)reviewBox()});
function reviewBox(){if(!sample||!st.res||$('review').dataset.busy)return;$('review').innerHTML='<div class="panel"><h2>Written review</h2><p>Claude looks at your key frames and measurements, then writes comments using the cues in this catalogue. This sends up to six still pictures of you to Claude and uses your Claude plan.</p><button class="btn main" id="ask">Review my form</button></div>';$('ask').onclick=review}
async function shot(i){const f=st.frames[i],F=st.res.F[i],k=st.k,H=st.res.S.H[i]*k,x=(F.im[23][0]+F.im[24][0]+F.im[11][0]+F.im[12][0])/4*k,y=(F.im[23][1]+F.im[24][1]+F.im[11][1]+F.im[12][1])/4*k,s=H*1.7,c=document.createElement('canvas');c.width=c.height=512;c.getContext('2d').drawImage(f.img,x-s/2,y-s*.55,s,s,0,0,512,512);return new Promise(r=>c.toBlob(r,'image/jpeg',.85))}
async function review(){const box=$('review'),r=st.res;box.dataset.busy=1;box.innerHTML='<div class="panel"><h2>Written review</h2><p id="rv" aria-live="polite">Looking at your frames.</p></div>';
  const cues=CUES.filter(c=>c.skills.includes(skill)),ms=r.moments.filter((m,i,a)=>a.findIndex(x=>x.i===m.i)===i).slice(0,6);
  try{const lim=await sample.limits().catch(()=>({})),images=lim.images?await Promise.all(ms.map(m=>shot(m.i))):undefined;
    const prompt=`You are a careful volleyball technique coach. Review one ${SKILLS[skill].n.toLowerCase()} by a ${$('hand').value==='L'?'left':'right'}-handed player.\n${images?`The ${images.length} pictures are, in order: ${ms.map(m=>m.n).join(', ')}. They are cropped around the player.`:'No pictures are available, so use only the measurements.'}\nMeasurements from a pose tracker (about 8 degrees of error, single camera):\n${r.mets.map(m=>m.state==='unseen'?`- ${m.n}: not visible`:`- ${m.n}: ${fmt(m,m.v)}; reference ${fmt(m,m.mean)} plus or minus ${m.sd}; ${m.state}`).join('\n')}\nCoaching cues you may use, by id:\n${cues.map(c=>`${c.id}: ${c.text} (${c.who})`).join('\n')}\nRules: Describe only what is visible or measured. Cover position, footwork, legs, hips, trunk, both arms, head and balance where you can see them. If a picture contradicts a measurement, say so. If the pictures do not show this skill, say so in summary. Each correction must use exactly one cue id from the list; never invent a quote, a coach or a source. Plain, short, encouraging sentences. No medical advice.\nAnswer with JSON only: {"summary":"two sentences","strengths":["..."],"corrections":[{"title":"short","seen":"what you see","do":"what to change next rep","cue":"id","drill":"one simple drill"}],"unsure":"what the clip cannot show"}. Give 3 to 6 corrections, most important first.`;
    const a=await sample.json(prompt,{images,modelTier:'complex'});if(r!==st.res){delete box.dataset.busy;return reviewBox()}
    const by=Object.fromEntries(cues.map(c=>[c.id,c]));
    box.innerHTML=`<div class="panel"><h2>Written review</h2><p>${esc(a.summary)}</p>${(a.strengths||[]).length?`<h3>Keep doing</h3>${a.strengths.map(s=>`<p>${esc(s)}</p>`).join('')}`:''}${(a.corrections||[]).map(c=>`<div class="fix"><h3>${esc(c.title)}</h3><p>${esc(c.seen)}</p><p>${esc(c.do)}</p>${by[c.cue]?cueBox(by[c.cue]):''}${c.drill?`<p>Drill: ${esc(c.drill)}</p>`:''}</div>`).join('')}${a.unsure?`<p class="small">${esc(a.unsure)}</p>`:''}<p class="small">Written by Claude from your frames. It can be wrong, so check it against the replay.</p></div>`;
  }catch(e){console.error(e);box.innerHTML=`<div class="panel"><h2>Written review</h2><p>${e?.code==='rate_limited'?'You have reached your Claude limit for now. Try again later.':e?.code==='not_granted'?'Claude was not allowed to review this clip.':'The review did not come through.'} Your measurements above still stand.</p><button class="btn" id="ask">Try again</button></div>`;$('ask').onclick=review}
  delete box.dataset.busy}

// ---------- attempts, saved privately for each signed-in viewer
let coll=null,hist=window.claude?[]:store.get('hist',[]);const keep=()=>{if(!window.claude)store.set('hist',hist.slice(0,200))};
(async()=>{const[db,user]=await Promise.all([use('db'),use('user')]);if(!db||!user)return;try{const id=await user.id();if(!id)return;coll=db.collection('data/users/'+id);coll.onSnapshot(s=>{hist=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.at-a.at);history()},()=>{})}catch(e){console.error(e)}})();
async function save(){if(st.res?.score==null)return;const rec={skill,good:st.res.mets.filter(m=>m.state==='good').map(m=>m.id),at:Date.now(),group:$('group').value,m:Object.fromEntries(st.res.mets.filter(m=>m.state!=='unseen').map(m=>[m.id,Math.round(m.v*10)/10]))};
  if(!st.saved){st.saved='a'+rec.at}rec.at=+st.saved.slice(1);const id=st.saved;
  if(coll){clearTimeout(st.sv);st.sv=setTimeout(()=>coll.doc(id).set(rec).catch(console.error),800)}else{hist=[{id,...rec},...hist.filter(h=>h.id!==id)];keep();history()}}
// Compare measurement by measurement with the last attempt, since a total would hide what changed.
function history(){$('hist').hidden=!hist.length;$('hlist').innerHTML=hist.slice(0,30).map(h=>{const prev=hist.find(x=>x.skill===h.skill&&x.at<h.at&&x.good),n=Object.keys(h.m||{}).length,nm=id=>SKILLS[h.skill]?.m.find(m=>m.id===id)?.n.toLowerCase(),both=prev&&h.good?Object.keys(h.m||{}).filter(k=>k in(prev.m||{})&&nm(k)):[],up=both.filter(k=>h.good.includes(k)&&!prev.good.includes(k)).map(nm),dn=both.filter(k=>!h.good.includes(k)&&prev.good.includes(k)).map(nm);
  return`<div class="m"><div><h3>${esc(SKILLS[h.skill]?.n)}${h.good?`: ${h.good.length} of ${n} in range`:''}</h3><p class="small">${esc(new Date(h.at).toLocaleString([],{dateStyle:'medium',timeStyle:'short'}))}</p>${up.length?`<p class="good">Now in range: ${esc(up.join(', '))}</p>`:''}${dn.length?`<p class="bad">Slipped out of range: ${esc(dn.join(', '))}</p>`:''}</div><button class="btn" data-id="${esc(h.id)}">Delete</button></div>`}).join('')}
$('hlist').onclick=e=>{const id=e.target.dataset.id;if(!id)return;if(coll)coll.doc(id).delete().catch(console.error);hist=hist.filter(h=>h.id!==id);keep();history()};

// ---------- catalogue
let shown=12;const KN={pro:'Pro and Olympic video',college:'College video',teach:'Coach tutorial',beginner:'Beginner lesson'};
const ITEMS=[...CUES.map(c=>({k:'cue',skills:c.skills,t:c.text,s:c.who,u:SOURCES[c.src].u,l:SOURCES[c.src].t})),...VIDEOS.map(v=>({k:v.k,skills:v.skills,t:v.t,s:KN[v.k],u:'https://www.youtube.com/watch?v='+v.id,l:'Watch on YouTube'})),...Object.entries(SOURCES).filter(([,s])=>s.k==='study').map(([,s])=>({k:'study',skills:Object.keys(SKILLS),t:s.t,s:s.by+'. '+(s.who||''),u:s.u,l:'Read the study'}))];
$('fs').innerHTML='<option value="">All skills</option>'+Object.entries(SKILLS).map(([k,s])=>`<option value="${k}">${s.n}</option>`).join('');
function lib(reset){if(reset)shown=12;const q=$('q').value.trim().toLowerCase(),s=$('fs').value,k=$('fk').value,a=ITEMS.filter(i=>(!s||i.skills.includes(s))&&(!k||i.k===k)&&(!q||(i.t+' '+i.s+' '+i.l).toLowerCase().includes(q)));
  $('list').innerHTML=a.slice(0,shown).map(i=>`<div class="item"><p>${esc(i.t)}</p><p class="small">${esc(i.s)}. <a href="${i.u}" target="_blank" rel="noopener">${esc(i.l)}</a></p></div>`).join('')||'<p>Nothing matches. Try a shorter word or another skill.</p>';$('more').hidden=a.length<=shown}
$('libsum').textContent=`5,747 body positions measured from national-team players in 55 matches, ${VIDEOS.length} free videos, ${CUES.length} coaching cues from ${new Set(CUES.map(c=>c.who)).size} players, coaches and publishers, and ${Object.values(SOURCES).filter(s=>s.k==='study').length} form studies. Your angles are compared with the studies. The videos are for you to watch; the app has not analyzed them.`;
$('q').oninput=$('fs').onchange=$('fk').onchange=()=>lib(true);$('more').onclick=()=>{shown+=20;lib()};
skills();lib(true);if(hist.length)history();window.vfc={st};
