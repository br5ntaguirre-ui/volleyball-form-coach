// The report at the end: a tap-through story. One motto card and one detail card for each of the three biggest fixes, then a recap.
const JUMP={kneeLoad:{lo:'Quick dip, quick up.',hi:'Sink, then fly.'},hipLoad:{lo:'Chest up, stay springy.',hi:'Sit back to blast off.'},lean:{lo:'Nose over toes.',hi:'Chest up, eyes up.'},backswing:{lo:'Big wings back.'},legExt:{lo:'Push the floor away.'},jump:{lo:'Slow, then explode.'},offarm:{lo:'Point at the ball.'},shContact:{lo:'Elbow up, hit high.',hi:'Reach, don’t shrug.'},elContact:{lo:'Reach for the roof.'},front:{lo:'Keep it in front.'},landing:{hi:'Land like a cat.'}};
const PASS={elbows:{lo:'Lock the platform.'},armUp:{hi:'Angle, don’t swing.'},trunk:{lo:'Nose over the ball.',hi:'Bend knees, not back.'},knee:{hi:'Stay in the chair.'},swing:{hi:'Freeze the finish.'},stance:{lo:'Wide feet, quiet pass.'},still:{hi:'Get there, then stop.'}};
export const MOTTO={spike:JUMP,jserve:JUMP,
 fserve:{draw:{lo:'Bow and arrow.'},shContact:{lo:'Hit it high.',hi:'Reach, don’t shrug.'},elContact:{lo:'Long arm, every time.'},front:{lo:'Toss it out front.'},tall:{hi:'Stand tall, hit tall.'}},
 set:{kneeLoad:{lo:'Soft knees, no squat.',hi:'Legs first, then hands.'},elContact:{lo:'Meet it early.',hi:'Soft elbows, soft ball.'},elRelease:{lo:'Superman finish.'},kneeRelease:{lo:'Stand up through it.'},high:{lo:'Off the forehead.'},still:{hi:'Feet stop, then set.'}},
 receive:PASS,dig:{...PASS,knee:{hi:'Get low, stay low.'}},
 block:{handsReady:{lo:'Hands up early.'},kneeLoad:{hi:'Load before you go.'},elPeak:{lo:'Lock it long.'},even:{hi:'Two hands, one wall.'},press:{lo:'Over, not up.'},jump:{lo:'Load, then explode.'},drift:{hi:'Straight up, straight down.'},landing:{hi:'Land like a cat.'}}};
export const motto=(skill,m)=>MOTTO[skill]?.[m.id]?.[m.z<0?'lo':'hi']||m.n;

// Which joint an angle belongs to, so it can be drawn. Anything else is drawn as two bars.
const JOINT={kneeLoad:'knee',legExt:'knee',landing:'knee',kneeRelease:'knee',knee:'knee',hipLoad:'hip',lean:'lean',tall:'lean',trunk:'lean',shContact:'arm',draw:'arm',offarm:'arm',armUp:'arm',backswing:'back',elContact:'elbow',elbows:'elbow',elRelease:'elbow',elPeak:'elbow'};
// Points of a simple side-view limb for an angle in degrees. x is forward, y is up.
const go=([x,y],deg,l)=>[x+Math.sin(deg*Math.PI/180)*l,y+Math.cos(deg*Math.PI/180)*l];
const POSE={
 knee(a){const an=[0,0],b=180-a,k=go(an,b*.45,40),h=go(k,-b*.55,42);return{l:[[h,k,an],[an,[14,-1]]],j:k}},
 hip(a){const k=[0,0],h=go(k,-(180-a)*.45,40),s=go(h,(180-a)*.55,46);return{l:[[k,h,s]],j:h,head:go(h,(180-a)*.55,61)}},
 lean(a){const h=[0,0],s=go(h,a,50);return{l:[[[0,-34],h,s]],j:h,head:go(h,a,66)}},
 arm(a){const h=[0,0],s=[0,48];return{l:[[h,s,go(s,180-a,42)]],j:s,head:[0,64]}},
 back(a){const h=[0,0],s=[0,48];return{l:[[h,s,go(s,180+a,42)]],j:s,head:[0,64]}},
 elbow(a){const s=[0,0],e=go(s,20,40);return{l:[[s,e,go(e,20-(180-a),40)]],j:e}}};
const cap=s=>s[0].toUpperCase()+s.slice(1);
function compare(m,x){const goal=m.mean,kind=JOINT[m.id],who=m.rule?'Coaching target':cap(x.GR[m.ref[0]]);
  if(kind){const P=[POSE[kind](goal),POSE[kind](m.v)],all=P.flatMap(p=>[...p.l.flat(),...(p.head?[[p.head[0]-10,p.head[1]-10],[p.head[0]+10,p.head[1]+10]]:[])]),X=all.map(p=>p[0]),Y=all.map(p=>-p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),s=Math.max(x1-x0,y1-y0)+22,pt=p=>`${p[0].toFixed(1)} ${(-p[1]).toFixed(1)}`;
    const draw=(p,c)=>`<g class="${c}">${p.l.map(l=>`<path d="M${l.map(pt).join('L')}"/>`).join('')}${p.head?`<circle cx="${p.head[0]}" cy="${-p.head[1]}" r="8.5"/>`:''}</g>`;
    return{svg:`<svg viewBox="${(x0+x1-s)/2} ${(y0+y1-s)/2} ${s} ${s}" role="img" aria-label="Your angle ${x.fmt(m,m.v)} drawn over the target ${x.fmt(m,goal)}">${draw(P[0],'goal')}${draw(P[1],'me')}</svg>`,who}}
  const lo=Math.min(0,m.v,goal),hi=Math.max(0,m.v,goal),r=hi-lo||1,bar=(v,c,i)=>{const a=14+72*(1-(Math.max(v,0)-lo)/r),b=14+72*(1-(Math.min(v,0)-lo)/r);return`<rect class="${c}" x="${i?56:22}" y="${a}" width="22" height="${Math.max(2,b-a)}" rx="4"/>`};
  return{svg:`<svg viewBox="0 0 100 100" role="img" aria-label="You ${x.fmt(m,m.v)}, target ${x.fmt(m,goal)}"><path class="zero" d="M12 ${14+72*(1-(0-lo)/r)}H88"/>${bar(m.v,'me',0)}${bar(goal,'goal',1)}</svg>`,who}}
// Flat shapes behind each motto.
const ART=['<circle cx="330" cy="560" r="250"/><circle cx="330" cy="560" r="180" class="c"/><circle cx="330" cy="560" r="110"/><circle cx="330" cy="560" r="42" class="c"/>',
 '<path d="M-20 700V560H90V470H200V380H310V290H420V700Z"/><path class="c" d="M-20 700V640H90V560H200V480H310V400H420V700Z"/>',
 '<circle cx="70" cy="600" r="240"/><g class="l"><path d="M-170 600Q70 440 310 600M-70 400Q90 600 -50 800M205 400Q100 600 215 790"/></g>'];
export function openStory(top,x){
  const n=top.length,W=['one','two','three'],cards=[];
  top.forEach((m,i)=>{const mo=motto(x.skill,m),c=compare(m,x),val=v=>m.id==='handsReady'?`${Math.abs(Math.round(v))}% below`:x.fmt(m,v);
    cards.push({c:'motto k'+i,h:`<svg class="art" viewBox="0 0 400 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${ART[i]}</svg><div class="in"><p class="sub">${n>1?`${i+1} of ${n}. `:''}${x.esc(m.n)}</p><h2>${x.esc(mo)}</h2></div>`,b:'Show me why'});
    cards.push({c:'detail k'+i,m,h:`<div class="in"><p class="sub key">${x.esc(mo)}</p><h2>${x.esc(m.text)}</h2><div class="pair"><figure><canvas width="480" height="480" role="img" aria-label="Your frame with the measured body part highlighted"></canvas><figcaption>You<b class="y">${val(m.v)}</b></figcaption></figure><figure>${c.svg}<figcaption>${x.esc(c.who)}<b class="t">${val(m.mean)}</b></figcaption></figure></div>${m.dir?`<p class="aim">Aim for ${x.target(m)}.</p>`:'<p class="aim"></p>'}${x.cues(m).map(x.cueBox).join('')}<p class="small">${x.basis(m)}</p></div>`,b:i<n-1?`Number ${W[i+1]}`:'Recap'})});
  cards.push({c:'recap',h:`<div class="in"><h2>${n>1?`Your ${W[n-1]} for next time`:'Your one for next time'}</h2><ol>${top.map((m,i)=>`<li class="k${i}"><b>${x.esc(motto(x.skill,m))}</b><span>${x.esc(m.n)}</span></li>`).join('')}</ol><p class="small">The mottos are this app’s own words. The advice behind them comes from the coaches named on each card.</p></div>`,b:'Done'});
  const d=document.getElementById('story');let k=0;
  const show=i=>{if(i>=cards.length)return d.close();k=Math.max(0,i);const c=cards[k];d.className='';d.innerHTML=`<div class="frame ${c.c}" role="document" tabindex="-1"><div class="segs" aria-hidden="true">${cards.map((_,q)=>`<i class="${q<=k?'on':''}"></i>`).join('')}</div><button class="x" aria-label="Close the report"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4L16 16M16 4L4 16"/></svg></button><div class="body">${c.h}</div><div class="foot">${k?'<button class="btn prev">Back</button>':''}<button class="btn next">${c.b}</button></div></div>`;
    const cv=d.querySelector('canvas');if(cv)x.still(cv,c.m);d.querySelector('.frame').focus({preventScroll:true})};
  d.onclick=e=>{const t=e.target;if(t.closest('.x'))return d.close();if(t.closest('.prev'))return show(k-1);if(t.closest('.next'))return show(k+1);if(t===d)return d.close();if(t.closest('a,button')||String(getSelection()))return;
    const f=d.querySelector('.frame').getBoundingClientRect();if(e.clientX<f.left+f.width*.28)show(k-1);else if(k<cards.length-1)show(k+1)};
  d.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.frame')){e.preventDefault();return show(k+1)}if(e.key==='ArrowRight')show(Math.min(k+1,cards.length-1));else if(e.key==='ArrowLeft')show(k-1)};
  show(0);d.showModal();d.querySelector('.frame').focus({preventScroll:true})}
