// Catalogue: studies, coach and player articles, cues (paraphrased, each tied to its source) and free videos.
// Only what a page actually said is recorded as a cue. Videos are listed by title; they have not been transcribed.
export const SOURCES = {
 fuchs:{k:'study',t:'Spike jump biomechanics in male versus female elite volleyball players',by:'Fuchs et al., Journal of Sports Sciences, 2019',who:'15 men and 15 women, top Austrian division',u:'https://iris.unicas.it/bitstream/11580/91401/1/02640414.2019.pdf'},
 fuchsF:{k:'study',t:'Movement characteristics of volleyball spike jump performance in females',by:'Fuchs et al., Journal of Science and Medicine in Sport, 2019',who:'15 women, top Austrian division',u:'https://iris.unicas.it/retrieve/de2a6153-e413-86a2-e053-1705fe0a3017/49_Fuchs%20JSAMS%202019.pdf'},
 reeser:{k:'study',t:'Upper limb biomechanics during the volleyball serve and spike',by:'Reeser et al., Sports Health, 2010',who:'14 NCAA Division I women',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3445065'},
 bari:{k:'study',t:'Analysis of the kinematic variables that predict jump serve efficacy',by:'Bari et al., Medicine, 2023',who:'30 male players, U19 to U23',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10402994'},
 liu:{k:'study',t:'Lower-limb joint kinetics during the aerial phase of the jump serve',by:'Liu et al., BMC Sports Science, 2025',who:'17 professional men',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12751981/'},
 giatsis:{k:'study',t:'Spike arm swing techniques of Olympic volleyball players, 1984 to 2021',by:'Giatsis and Tilp, Journal of Sports Science and Medicine, 2022',who:'167 Olympic winners and finalists',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9459771'},
 ridgspike:{k:'study',t:'Spiking technique of elite and recreational female players',by:'Ridgway and Hamilton, ISBS',who:'6 varsity and 3 recreational women',u:'https://ojs.ub.uni-konstanz.de/cpa/article/view/2606/2454'},
 ridgpass:{k:'study',t:'The kinematics of forearm passing in low skilled and high skilled players',by:'Ridgway and Hamilton, ISBS',who:'7 junior and 7 NCAA Division I women',u:'https://ojs.ub.uni-konstanz.de/cpa/article/view/2336/2167'},
 ridgset:{k:'study',t:'Kinematics of the high outside set and the two-set',by:'Ridgway, Hay and Gench, ISBS',who:'10 NCAA Division I setters',u:'https://ojs.ub.uni-konstanz.de/cpa/article/view/1463/1335'},
 setkin:{k:'study',t:'Kinetic and kinematic characteristics of setting motions',by:'Biomechanics, October 2022',who:'20 recreational women',u:'https://doaj.org/article/e6cf8760d8a145988a899de646b2b7bb'},
 ficklin:{k:'study',t:'Jump height, takeoff velocities and blocking coverage in swing and traditional blocking',by:'Ficklin et al., Journal of Sports Science and Medicine, 2014',who:'9 NCAA Division I women',u:'https://www.jssm.org/jssm-13-78.xml-Fulltext'},
 zhao:{k:'study',t:'Anticipated and unanticipated volleyball block jumps',by:'Zhao et al., Life, 2024',who:'15 elite men',u:'https://www.mdpi.com/2075-1729/14/11/1357/htm'},
 neville:{k:'article',t:'7 common hitting approach errors and how to fix them',by:'The Art of Coaching Volleyball',u:'https://www.theartofcoachingvolleyball.com/7-common-hitting-approach-errors-and-how-to-fix-them/'},
 harder:{k:'article',t:'How can I spike harder?',by:'USA Volleyball',u:'https://usavolleyball.org/resource/how-can-i-spike-harder/'},
 v1on1:{k:'article',t:'Volleyball spiking tips',by:'Volleyball1on1',u:'https://volleyball1on1.com/volleyball-skills/spiking-and-hitting'},
 pass5:{k:'article',t:'5 keys to better passing',by:'USA Volleyball',u:'https://usavolleyball.org/resource/5-keys-to-better-passing/'},
 pass5b:{k:'article',t:'Five keys to better passing (2017)',by:'USA Volleyball',u:'https://usavolleyball.org/resource/five-keys-to-better-passing/'},
 setters:{k:'article',t:'Thoughts for setters',by:'USA Volleyball',u:'https://usavolleyball.org/resource/thoughts-for-setters/'},
 hkset:{k:'article',t:'Overhead passing',by:'Human Kinetics excerpt',u:'https://us.humankinetics.com/blogs/excerpt/overhead-passing'},
 slabe:{k:'article',t:'Setters: where to contact the ball',by:'Coaches Insider',u:'https://coachesinsider.com/volleyball/setters-where-to-contact-the-ball-with-luka-slabe-north-carolina-state-univ/'},
 theis:{k:'article',t:'Passing platform angles',by:'Coaches Insider',u:'https://coachesinsider.com/volleyball/passing-platform-angles-with-ryan-theis-marquette-univ'},
 bown:{k:'article',t:'10 keys to middle blocking',by:'USA Volleyball',u:'https://usavolleyball.org/resource/10-keys-to-middle-blocking/'},
 block5:{k:'article',t:'Five ways to more blocking success',by:'USA Volleyball',u:'https://usavolleyball.org/resource/five-ways-to-more-blocking-success/'},
 square:{k:'article',t:'Staying square to the net while blocking',by:'USA Volleyball',u:'https://usavolleyball.org/resource/staying-square-to-the-volleyball-net-while-blocking-five-steps/'},
 block3:{k:'article',t:'The three essential components of blocking',by:'The Art of Coaching Volleyball',u:'https://www.theartofcoachingvolleyball.com/the-three-essential-components-of-blocking/'},
 float5:{k:'article',t:'Five keys to a wicked jump float serve',by:'USA Volleyball',u:'https://usavolleyball.org/resource/five-keys-to-a-wicked-jump-float-serve/'},
 vwserve:{k:'article',t:'Perfecting the jump serve',by:'Volleyball World',u:'https://en.volleyballworld.com/blogs/perfecting-the-jump-serve-in-volleyball'},
 powserve:{k:'article',t:'Developing a consistent and powerful serve',by:'The Art of Coaching Volleyball',u:'https://www.theartofcoachingvolleyball.com/developing-a-consistent-and-powerful-serve/'},
 stone:{k:'article',t:'How to teach the jump float serve',by:'The Art of Coaching Volleyball',u:'https://www.theartofcoachingvolleyball.com/how-to-teach-the-jump-float-serve/'},
 larson:{k:'article',t:'Volleyball tips from Jordan Larson',by:'Mizuno',u:'https://usa.mizuno.com/blog/theinsider/2016/09/29/volleyball-tips-from-jordan-larson/'},
 perfect:{k:'article',t:'The art of the perfect spike',by:'Active.com',u:'https://www.active.com/volleyball/articles/the-art-of-the-perfect-spike'},
 avcaswing:{k:'article',t:'Swing mechanics: getting into the swing of things',by:'AVCA, Coaches Insider',u:'https://coachesinsider.com/volleyball/swing-mechanics-getting-into-the-swing-of-things-article'},
 digs5:{k:'article',t:'Five keys to making more digs',by:'USA Volleyball',u:'https://usavolleyball.org/resource/five-keys-to-making-more-digs/'},
 pros:{k:'article',t:'Tips from the pros',by:'USA Volleyball',u:'https://usavolleyball.org/resource/tips-from-the-pros/'},
 back5:{k:'article',t:'Five tips for better backcourt defense',by:'USA Volleyball',u:'https://usavolleyball.org/resource/five-tips-for-better-backcourt-defense/'},
 kohan:{k:'article',t:'Setting: teaching the fundamentals to a young player',by:'The Art of Coaching Volleyball',u:'https://www.theartofcoachingvolleyball.com/setting-teaching-the-fundamentals-to-a-young-player/'},
 vxl:{k:'article',t:'Approach in volleyball',by:'VolleyballXL',u:'https://volleyballxl.com/approach-volleyball/'},
 forman:{k:'article',t:'Coaching hitters to get powerful swings',by:'Coaching Volleyball',u:'https://coachingvb.com/coaching-hitters-to-get-powerful-swings/'}
};
const P={
 neville:'Bill Neville, former USA and Canada Olympic coach',kessel:'John Kessel, USA Volleyball',tom:'Logan Tom, USA outside hitter',diehl:'Mike Diehl, coach',
 larson:'Jordan Larson, USA outside hitter',avca:'American Volleyball Coaches Association',forman:'John Forman, coach educator',tait:'Tom Tait, coach',
 vxl:'VolleyballXL',coachg:'Coach G, Active.com',speraw:"John Speraw, USA men's head coach",kiraly:"Karch Kiraly, USA women's head coach, three-time Olympic champion",
 mcc:'Hugh McCutcheon, former USA national teams coach',ross:'April Ross, Olympic beach medallist',hill:'Kim Hill, USA outside hitter',fauc:'Juliann Faucette, former USA player',
 vw:'Volleyball World',stone:'Jim Stone, USA girls youth coach',beal:'Doug Beal, 1984 USA Olympic coach',schmidt:'Becky Schmidt, author and coach',slabe:'Luka Slabe, coach',
 kohan:'Emily Kohan, college coach',hanson:'Pete Hanson, Ohio State coach',davis:'Nicole Davis, Olympic silver medal libero',joy:'Joy McKienzie-Fuerbringer, UCLA coach',
 hambly:'Kevin Hambly, college head coach',ban:'Kayla Banwarth, Olympic bronze medal libero',sull:'Erik Sullivan, two-time Olympic libero',shoji:'Erik Shoji, Olympic bronze medal libero',
 sweat:'Brooke Sweat, 2016 beach Olympian',mcpeak:'Holly McPeak, three-time beach Olympian',theis:'Ryan Theis, Marquette coach',bown:'Heather Bown, three-time Olympic middle blocker',
 dietzen:'Christa Dietzen, 2012 Olympic silver medallist',barn:'Mark Barnard, Oregon State coach',morr:'Jamie Morrison, national team coach',fisch:'David Fischer, AVP professional and coach',
 chap:'April Chapple, former international player',watten:'Dustin Watten, USA libero',court:'Megan Courtney, USA outside hitter and libero',flick:'Diane Flick-Williams, Western Washington coach',
 mcg:'Andy McGuire, All-American libero',syk:'Stacy Sykora, three-time Olympic libero',petrie:'Jen Petrie, San Diego coach',pavlik:'Mark Pavlik, Penn State coach'};
// id, skills, topic, cue, person, source
const C=[
['a1','spike jserve','steps','Make the second-to-last step fast, long and low, then a short quick last step, so forward speed turns into height.','neville','neville'],
['a2','spike jserve','rhythm','Go from slow to fast: a slow first step or two, then two fast ones.','forman','forman'],
['a3','spike jserve','load','Start fairly tall and get low only on the last two steps.','forman','forman'],
['a4','spike jserve','arms','Take both arms back as far as you can, then swing them forward and up together to gain height.','avca','avcaswing'],
['a5','spike jserve','arms','Swing the arms back during the second-to-last step and drive them hard into take-off.','vxl','vxl'],
['a6','spike jserve','arms','Finish the approach with a strong double-arm lift.','forman','forman'],
['a7','spike jserve','lean','Keep your shoulders in front of your hips through the approach.','vxl','vxl'],
['a8','spike jserve','steps','Use a big braking step and a fast closing step.','vxl','vxl'],
['a9','spike','under','If you end up under the ball, leave later and wait until you see it leave the setter\u2019s hands.','neville','neville'],
['a10','spike jserve','relax','Stay intense but not tense: hands loose and below the waist for the first two steps.','neville','neville'],
['a11','spike jserve','front','Jump so the ball is in front of your hitting shoulder.','kessel','harder'],
['a12','spike jserve','load','Convert the run into a vertical jump; jump as straight up as you can.','coachg','perfect'],
['s1','spike jserve','draw','Open up, then close hard, like a bow and arrow, to make power in the air.','kessel','harder'],
['s2','spike jserve','draw','Draw the hitting arm back like a bow with the elbow above the shoulder and the hand open.','avca','avcaswing'],
['s3','spike jserve','offarm','Open your shoulders in the air with the non-hitting arm high and angled in front.','avca','avcaswing'],
['s4','spike jserve','offarm','As the swing starts, let the non-hitting arm drop while the hitting elbow leads.','avca','avcaswing'],
['s5','spike jserve','reach','Contact the ball at the highest point of your jump, in front of the body.','avca','avcaswing'],
['s6','spike jserve','reach','Contact high and slightly in front of the shoulder with a straight arm.','vxl','vxl'],
['s7','spike jserve','elbow','Lead with the elbow and raise it above your head before the hand comes over.','coachg','perfect'],
['s8','spike jserve','speed','Swing the arm faster instead of trying to hit harder; tight shoulders slow it down.','kessel','harder'],
['s9','spike jserve','speed','Think of throwing the arm through the ball.','tait','forman'],
['s10','spike jserve','finish','Do not stop the swing at contact; let the hand finish toward the opposite hip.','avca','avcaswing'],
['s11','spike jserve','finish','Follow through and let the arm slow down naturally near the waist.','kessel','harder'],
['s12','spike jserve','tall','Stay tall and turn around your own axis instead of folding at the waist.','avca','avcaswing'],
['s13','spike','power','Keep your weight behind the ball on the approach for more power and more shots.','diehl','v1on1'],
['s14','spike jserve','core','Swing from the abs and hips, not from the hand.','vxl','vxl'],
['s15','spike','landing','Land actively and go straight into your next job.','vxl','vxl'],
['s16','spike','net','If you hit the net, launch upward from further back.','neville','neville'],
['j1','jserve','reach','Contact the ball high and out in front.','larson','larson'],
['j2','jserve','elbow','Pull the hitting arm back like a bow and arrow, then rotate the elbow up by your ear until the arm is fully extended.','larson','larson'],
['j3','jserve','arms','Use your arms to lift you through the last two steps.','larson','larson'],
['j4','jserve','toss','Toss high, out and in front, wait, then approach as if hitting from the end line.','larson','larson'],
['j5','jserve','toss','Toss about two metres up and two metres in front, timed to the top of your jump.','vw','vwserve'],
['j6','jserve','landing','Land balanced on both feet, ready to defend.','vw','vwserve'],
['j7','jserve','hand','Hit the middle of the ball at the top of your reach and curl the fingers over it for topspin.','vw','vwserve'],
['j8','jserve fserve','toss','You control the toss, so you control the serve: put it in front of the hitting shoulder and the front foot.','fauc','powserve'],
['f1','fserve','hand','Use a flat, tight hand and hit the middle of the ball with the middle of your hand.','mcc','float5'],
['f2','fserve','reach','A good contact point is the most important part. Toss high enough and far enough in front.','hill','float5'],
['f3','fserve','pop','Get a hard pop with a flat hand; more pop makes the ball move more.','ross','float5'],
['f4','fserve','finish','Follow through more to serve deep, and stop the arm at contact to serve short.','ross','float5'],
['f5','fserve','flight','Keep the float flat, spinless and low over the net.','kiraly','float5'],
['f6','fserve','speed','Keep the float aggressive: hit it hard, to a target.','speraw','float5'],
['f7','fserve','steps','Your serve approach should mirror your attack footwork.','stone','stone'],
['t1','set','still','Be still at contact. Get to your spot before the pass and set from there.','beal','setters'],
['t2','set','square','Square your shoulders and feet to the target.','beal','setters'],
['t3','set','high','Take the ball in front of your face, above the eyebrows, at the same height every time.','beal','setters'],
['t4','set','extend','Extend your arms fully on nearly every set.','beal','setters'],
['t5','set','hands','Shape your hands like the ball before it arrives.','beal','setters'],
['t6','set','mid','Release from your midline; do not reach out for the ball.','beal','setters'],
['t7','set','legs','Extend your knees and elbows together at contact.','schmidt','hkset'],
['t8','set','feet','Stagger your feet with the right foot slightly in front.','schmidt','hkset'],
['t9','set','high','Set with high hands above the forehead; it also makes the set harder to read.','slabe','slabe'],
['t10','set','hands','Take the ball at the forehead with all ten fingers and keep the elbows wide for leverage.','kohan','kohan'],
['t11','set','feet','Avoid skinny feet. Keep your weight balanced so you can push into the set.','kohan','kohan'],
['t12','set','finish','Hold a balanced finish with your palms facing the target.','schmidt','hkset'],
['r1','receive','angle','Build a strong, solid platform with a good angle to the target, then keep it and trust it.','shoji','pass5b'],
['r2','receive','early','Get your platform into the angle as early as you can and hold it.','ban','pass5b'],
['r3','receive','feet','Use calm footwork and no more than three steps.','sull','pass5b'],
['r4','receive','still','Be stopped before contact with your body behind the ball.','hanson','pass5'],
['r5','receive','hold','After contact, stick the platform and let the ball rebound to the target.','hanson','pass5'],
['r6','receive','forward','Finish forward and act on the ball with the platform.','davis','pass5'],
['r7','receive','under','Look at the bottom of the ball and get your platform under it, not beside it.','joy','pass5'],
['r8','receive','still','Build a solid base first and keep everything below the waist still at contact.','hambly','pass5'],
['r9','receive','read','Track the ball from the server\u2019s hand and be in position before it crosses the net.','sweat','pass5b'],
['r10','receive','angle','The ball leaves at the angle your platform gives it.','theis','theis'],
['r11','receive','track','Follow the ball with your belly button and pass it forward.','mcpeak','pass5b'],
['b1','block','ready','Stay low with your knees bent and your weight on both feet.','bown','bown'],
['b2','block','hands','Keep your palms up at shoulder height in the ready position and never drop them below the net.','chap','square'],
['b3','block','extend','Extend your arms fully at the peak and hold them there until the jump is done.','chap','square'],
['b4','block','drift','Jump straight up and down and land where you took off.','chap','square'],
['b5','block','drift','Load the inside edge of the lead foot and the outside edge of the trail foot, like a hockey stop, so you go straight up.','dietzen','block5'],
['b6','block','press','Push over the net instead of reaching high.','bown','bown'],
['b7','block','press','Get your hands as far across the net as you can and hold them there.','morr','block5'],
['b8','block','wall','Lock your shoulders in a shrug and keep your hands firm and still.','bown','bown'],
['b9','block','core','Squeeze your core on every block to protect your back and push your hands over.','fauc','block3'],
['b10','block','square','Keep your feet square to the net.','fauc','block3'],
['b11','block','steps','Take a big driving first step toward the set, cross over and hop closed.','bown','bown'],
['b12','block','read','Watch the setter\u2019s hands, not the ball leaving them.','speraw','block5'],
['b13','block','press','Getting over the net matters more than height above it.','barn','block5'],
['d1','dig','still','Be still and balanced when the hitter contacts the ball so you can go any way.','shoji','digs5'],
['d2','dig','still','Be stopped on or before the attacker\u2019s contact, facing the hitter.','court','back5'],
['d3','dig','arms','Have your arms out and away from your body before the hitter contacts the ball.','watten','back5'],
['d4','dig','arms','Move both arms to where the ball will be instead of letting them drift to your midline.','watten','pros'],
['d5','dig','base','Get to your base and stop. Look at the hitter early, then react and do not guess.','sull','digs5'],
['d6','dig','read','Read the hitter: a bent elbow, a slow approach and the shoulder line narrow the shot.','flick','back5'],
['d7','dig','early','Be balanced with your feet on the ground and your platform out early.','stone','back5'],
['d8','dig','go','Go and get the ball; do not wait for it to arrive.','pavlik','digs5'],
['d9','dig','go','Get into a position that lets you beat the ball, not just meet it.','syk','digs5'],
['d10','dig','read','Find the edge or seam of the block so you can see the hitter.','mcg','back5'],
['d11','dig','read','Let the pass set your base and adjust from the set location.','petrie','digs5']];
export const CUES=C.map(([id,s,topic,text,p,src])=>({id,skills:s.split(' '),topic,text,who:P[p],src}));
// YouTube id | skills | kind (teach, pro, college, beginner) | title
export const VIDEOS=`VZz4-kXRG9o|spike|pro|Spike tutorial by Yuji Nishida
qOQ2wuo2E_U|spike|pro|Yuji Nishida spiking tips, part 1
9HfHBtSR_Pc|spike|teach|How to jump like Yuji Nishida
IBwsANZLzHY|spike|pro|Warm up like Yuji Nishida
LCn0e3wwyNI|spike|pro|Monster spikes by Yuji Nishida
v7tpGvfFATg|spike|pro|Nishida spike motion, mirrored to right-handed
ODc6pYHKozg|spike|pro|How to attack: master class by Jordan Larson
x-UdoXPHdXc|spike|pro|Spike mastery: Yuji Nishida
A4XtW1AFlqg|spike|pro|Yuji Nishida warm-up spike
FMtUqoxfR50|spike|teach|How to spike a volleyball in slow motion
u-WhjYYocBs|spike|teach|Spiking arm swing technique, part 1 of 2
zuW8LtNaDq8|spike|teach|The only spike tutorial you will ever need
VzkVivsRB_0|spike|teach|Arm swing mechanics: 3 motions
gzOTD_p935Y|spike|teach|Arm swing mechanics, slow motion side view
Yy8ywfxCbMI|spike|teach|Arm swing mechanics, 4K back view
lCt998GGPXc|spike|pro|Spike in super slow motion, no block
M1kkUEq2s2g|spike|teach|Arm swing, spiking and hitting technique
aTG0r4cnl6s|spike|teach|Power hitting: swing analysis and fine tuning
FZCQHlk1zJE|spike|teach|From noob to pro spiker
u4pfBQtU7sg|spike|teach|Improve arm swing and approach
-NJft0_KcUU|spike|teach|AVCA tip: approach acceleration and footwork
fatTHeVW5jU|spike|teach|Better arm swing starts here
-R9WKslepTY|spike|teach|JVA: training proper arm swing frame and snap
daz12gj1YjQ|spike|teach|Training correct arm-swing mechanics
qxdSwHXY0aY|spike|teach|Jim Stone on developing proper arm swing mechanics
4hTPaeJQzEs|spike|teach|How to do a 3 step hitting approach
7qRzBXGvezQ|spike|teach|Improve spiking timing, part 1 of 2
98cqfIPgJF8|spike|teach|Improving spiking footwork, part 2 of 2
p0VLQSSgKuU|spike|teach|Master approach footwork and jump mechanics
beR24U4Qf-U|spike|teach|Left-handed spiking footwork
sowN4TPncuw|spike|teach|Spiking from the back row
AKFn2_qAERY|spike|teach|Middle hitter tactics
yeCZoJSHrkI|spike|teach|Middle blocker spiking footwork
H00X28ujRVw|spike|teach|Increase spiking power with better footwork
8gj3HyMLVwk|spike|pro|Attacking tips and tricks from Karch Kiraly
jiAzSuTW0GQ|spike|pro|Karch Kiraly: creating a big hitting window
QAEioQ_fNI0|spike|teach|AVCA tip: creating a big hitting window
w3KwnTycpSM|spike|pro|Karch Kiraly on hitting flexibility for power
qE2rleKQaNw|spike|pro|Spiking how to: Logan Tom
av9s98UcQf0|spike|teach|How to run the bic set
TYlr1S_0t5s|spike|beginner|Common spiking mistakes and how to fix them
cRNAsyR4UMs|spike|beginner|Master your spike approach: fix common mistakes
4qxTK7BipyU|spike|beginner|Spike approach: technique, mistakes, tips and drills
pGW7klAElBY|spike|beginner|Volleyball spike: 5 mistakes
GFwlFVpJ4Ws|spike|beginner|Spike harder: a common mistake and its fix
e6Ia30HOjsE|spike|beginner|Spiking: 3 bad habits to break
d6O0ufjUmMQ|spike|beginner|Why your outside spike lacks power
48CVMiIJRbA|spike|beginner|How to spike for beginners
iory4RK_CZ8|spike|teach|How to find the ideal spike form
A5LAxy-fD0I|spike jserve|teach|How to perform a volleyball approach jump
jitRm-F_KDw|spike jserve|teach|Jump higher with the penultimate step
STGtDv9qDwc|spike jserve|teach|Jump higher instantly with this technique
0Kutyu_zjoI|spike jserve|teach|I learned how to jump higher for volleyball
BJ4jnaHhsoQ|spike jserve|teach|How to run and jump: vertical jump technique
9kj7THx1K_U|spike jserve|teach|Approach jump technique
7FEWD3sxaCw|spike jserve|teach|The penultimate step: brake to jump higher
gH7i6Ngqryw|spike jserve|teach|Mastering your penultimate stride
eF-dj71QiTo|spike|pro|20 monster spikes caught on camera
f66e-IEQpCA|spike|pro|120 fps slow motion spike
BOSBXaNglX8|spike|pro|Top 20 fastest spikes
2XGFPGBQmVU|spike|pro|40 spikes that gave defenders no chance
xCyc46Jjs-k|spike|pro|27 spikes that shocked the world
b3PsQh6-fp4|spike|pro|Most powerful spikes ever
Yjd8O7BnoSs|spike block|pro|Japan women spike, block and rally in slow motion
riiHEwOs-Qs|spike|pro|Top 10 powerful spikes by Paola Egonu
Y1DkO4qVkNE|spike|pro|Egonu spike in slow motion, World Championship
pE4lBXQ6UP8|spike|pro|Egonu monster spike vs USA
rMGRun6PBcE|spike|pro|Paola Egonu spikes, VNL 2022
OJ4LKmy6mco|spike|pro|Egonu 116 km/h record, Brazil vs Italy
C62Go2M_Qcs|spike|pro|30 Paola Egonu plays, Italian League
-tVE2-_DR-A|spike|pro|Tijana Boskovic, the boss of women\u2019s volleyball
NbpmJFS8utk|spike|pro|The one and only Tijana Boskovic
Pn2WgmR5xAw|spike|pro|Wilfredo Leon: spiking techniques
e00XJg-8944|spike|pro|Wilfredo Leon 380 cm spike
tl5W8OoSbcs|spike|pro|25 monster spikes by Wilfredo Leon
IQG8WeKYHR4|spike|pro|Ran Takahashi
uSrGS-o6O_k|spike|pro|Crazy spikes by Ran Takahashi
ynfPRbA-RJo|spike|pro|Matey Kaziyski 180 degree spike
HCH9q6L4IIM|spike|pro|Matey Kaziyski three metre attack
BvoGpl4rW5A|spike|pro|Matey Kaziyski high reach attack
BnraCNyatxc|spike|pro|Japan spike warm-up in slow motion
7XC8vrGFEdg|spike|pro|Top 10 vertical jump monsters
18_URrDno00|spike|college|Olivia Babcock, 2025 NCAA tournament
FZbaVHRNmVo|spike|college|Yossiana Pressley\u2019s best kills, 2019 NCAA tournament
V8rVgzzUfpY|spike|college|Madisen Skinner 26 kills, 2023 NCAA third round
MheFMOYxkug|spike jserve|college|Madisen Skinner 18 kills and 6 aces, NCAA semifinal
mssrlK70jgA|spike|college|Kendall Kipp\u2019s 23 kills, Stanford 2023
B0gpwY1xh-Y|spike|college|Hawaii vs BYU, 2021 NCAA men\u2019s final
iSdh96vYYVA|spike block|college|Every Dana Rettke kill, 2021 NCAA tournament
KH0oEJpT8sQ|spike|college|Every Lauren Stivrins kill, 2021 NCAA tournament
IREFCfcCI6M|spike|college|Nikki Taylor highlights, Hawaii
4T8WHfrNuKs|spike|college|Lexi Sun\u2019s top plays, 2019 NCAA tournament
AvJS2hQpKU0|jserve|pro|Yuji Nishida jump serve in slow motion
c0w6JMgHPks|jserve|pro|Yuki Ishikawa\u2019s jump serve explained
WJxq_0vgdh0|jserve|pro|Yuji Nishida jump serve
D4LduFTDj-Y|jserve|pro|Yuji Nishida ace
3M1uPgt5R_k|jserve|pro|Yuki Ishikawa 127 km/h serve
bsbkjpmO8iQ|jserve|pro|The most powerful serves by Yuji Nishida
B-YwsFSPABk|jserve|pro|Jump serves in super slow motion (Italian)
SWblYVDOWew|jserve|teach|Topspin jump serve
7teEIK48uTc|jserve|college|USF chalk talk: topspin jump serves
ZFwMyhS4ROo|jserve|teach|Jump topspin by Michael Seemann
Pl3aawT3DXw|jserve|teach|JVA: jump topspin serving
0ky0hq-Y8iQ|jserve|teach|Topspin jump serve: how to get more aces
qRE1PCvb0-0|jserve|teach|How to jump serve, part 3 of 3
fGSgD2k-NEU|jserve|teach|Jump serve technique 2.0
gcBYBs3GIak|jserve|teach|The jump topspin serve
NepZ8OzfkC8|jserve|teach|Jump serving with coach Lesley
X9LglDoV-bY|jserve fserve|teach|Indoor serving tutorial
VJHmVrOV_b0|fserve|teach|Float serve basics
LKe4fQvFeX0|fserve|teach|Jump float serve
tAZOhm_Y1Fs|fserve|teach|Jump float serve, part 2 of 3
d6eYn_m1BZU|fserve|teach|Jump float serve breakdown
R8g6R45cepQ|fserve|teach|How to jump float serve
RQGW5knobPU|fserve|teach|Discover how to hit a jump float serve
JVjp4jaW6RY|fserve|teach|Jump float serve tutorial
TX8a7nWlbiw|fserve|teach|How to jump float serve, step by step
eg0Yx8VI-ek|fserve|beginner|How to serve a volleyball
NRV0rMeSOBI|fserve|teach|Float serve, part 1 of 3
8_YMO_ZSfsU|fserve|beginner|Overhand serve for beginners, with lefties
3ip3zT6HPwQ|fserve|beginner|How to overhand serve
ZtRVCYwk0OE|fserve|beginner|How to serve: tutorial and advice
QkDXn5QQ-kk|fserve|teach|How to serve a perfect float
n3FtySwFGMg|set|pro|Training with the best setter in the world
I6z7bHDVyEE|set|pro|Micah Christenson on setting after a good reception
P7HKzQBqH4I|set|pro|300 IQ setter: Micah Christenson
g5bTlPYWVCM|set|teach|Setters: face the passer, then square to the hitter
0zRZsUecmV8|set|pro|Setter positioning with Bruno Rezende
Kcb6fqbwAf4|set|pro|Bruno Rezende
ca0--IC4c-s|set|pro|Micah Christenson, best setter in the world?
49iAdXtqW-g|set|pro|One-handed set by Micah Christenson
bwaRUdzReyY|set|pro|Setting technique with a pro setter
lEkr3qgIDlI|set|teach|How to set: fundamentals 2.0
h3a97GGCd4c|set|teach|The only setting tutorial you will ever need
uO_gA7nfyYc|set|beginner|Beginner setting: feet and hand position
YNIPBWAqccg|set|teach|Setting drills with Christy Johnson-Lynch
qaGfW9fes7Y|set|beginner|How to set for beginners
fWFoC1PiNV4|set|teach|AVCA tip: setting hands that suit your setter
d6FYi2TVm1I|set|beginner|How to set a volleyball
mtWZCggcxtE|set|teach|Jump set technique, part 5 of 5
W6RTLYsAV1k|set|teach|Back set, part 3 of 5
C5uPyJ9puUQ|set|teach|A quick explanation of setter footwork
EXsMFJa-AEM|set|teach|Emily Hiza: setter footwork drill
ohGP6YRQPLU|set|teach|Developing setter footwork
8fJRWneXwKc|set|teach|Back setting fundamentals
fFviQkf89Fs|set|teach|Can jump setting improve setter speed?
0lJUnqcVjhk|set|teach|JVA: training the spin set footwork
9KArGF3Fnl8|receive|pro|Best serve receive advice Erik Shoji received
nuyrsyPR_es|receive|pro|Reception training: float and spin serves
8k4iZQaydDw|receive dig|pro|The best libero shows how to save the ball
KsXNnJBIvrY|receive|pro|Grebennikov jump serve receive breakdown
tJxU5dWcE4A|receive|pro|Serve receive with Jenia Grebennikov (French)
6AyL6cOfsoo|receive dig|pro|Jenia Grebennikov: the libero masterclass
4heLyheSEdc|receive|pro|Passing practice: Erik Shoji and Aleksander Sliwka
t1NxV8bopo0|receive dig|pro|Justine Wong-Orantes
4jHFV5KZStA|receive dig|pro|Justine Wong-Orantes, more plays
zWPNeEw9rfc|receive dig|pro|Why is Jenia Grebennikov so good? Coach analysis
CenUu-8ELLY|receive|pro|Team USA libero on passing footwork
UEYgmy7utII|receive|pro|Professional player on serve receive, part 1
tWi2hVHEb8o|receive dig|pro|Tomohiro Yamamoto
0CG6mNkHI98|receive dig|pro|The dual libero plan that changed Japan
taXbprVwc8c|receive|pro|AVCA tip: passing technique with Karch Kiraly
bfTHCpFNpvY|receive|pro|Karch Kiraly: serve receive and passing midline
IZ_PqmUSo2k|receive|pro|USA Volleyball: the art of serve receive
hhFAlOHzEZE|receive|teach|Receiving a serve with a forearm pass
t8ZB7YtlkVc|receive|beginner|How to perform a forearm pass, lesson 2
siDVtYyRG_M|receive|beginner|Forearm pass
EErxEQX4kVk|receive|beginner|CVESD PE: forearm pass
xb1Ibhih7rM|receive|beginner|Forearm pass tutorial
9oqeCiBW-4o|receive|teach|Serve receive passing angles
gOgfoEGUDCA|receive|teach|Passing fundamentals, part 1 of 6
SYHp-owcEak|receive|teach|One motion passing with Tod Mattox
rnU98LH55bg|receive set|pro|Technical skills in slow motion (Italian)
forfMpdNEts|block spike|pro|The art of Foluke Gunderson
h_4kSdZw5H4|block|pro|A four-time Olympian vs Coach Donny
PMP0AkuWZxs|block|teach|AVCA tip: five blocking keys to stop a middle
PKWbvrTuQik|block|teach|How to block: footwork and arm techniques
EguJRcQMs6g|block|teach|How to swing block
fadS1Cjg58k|block|beginner|Blocking fundamentals for beginners
3eWp43OFdqY|block|teach|Outside hitter blocking technique, part 1 of 2
kvboO73vkIM|block|teach|Right side blocking technique
mWzE-wCDKtM|block|teach|How to block properly
miNBCO0FlpQ|block|teach|5-step crossover block move
v6G3SYYgxrw|block|teach|2-step crossover block move
riYXmxBae54|block|teach|Middle blocker swing block
G0L4I9FNN1M|block|teach|Footwork patterns for blocking with Beth Launiere
NGeKyKQ356Y|block|teach|Middle transition footwork
ia7yFjNo2VY|block|teach|AVCA tip: swing blocking drill
C28fSeVKakg|block|teach|Middle blocking footwork and transition
aQUnyHXuITY|block|teach|JVA: blocking footwork and handwork
f2yZ_LV0VxM|block|pro|Best women\u2019s blocks at Paris 2024
BQ2YMix2qCw|block|pro|Best women\u2019s beach blocks at Paris 2024
4v1n1gwsYLw|block|pro|Anna Melnikova dominates the middle
f1udGvfR8NY|block|college|Owning the net: middle blocker highlights
R4R-SEf5R_Y|block|pro|Zenit Kazan: Apalikov block in slow motion
rq6ehDpPNkE|spike block receive|pro|USA vs Brazil, Paris 2024
XTOOj1736TQ|spike block receive|pro|USA vs Italy bronze match, Paris 2024
8IL6ZWYw60c|spike block receive|pro|France vs Poland, Olympic highlights
HYKzTgCJzK4|spike block receive|pro|Japan vs Italy, Paris 2024
eViIcDrCbGU|spike|pro|Match point winners at Paris 2024
twMHJhUqo80|dig|pro|How to dig hard-driven balls: pro libero breakdown
EcDGpf8IoKM|dig|teach|A great defensive drill
MWPexL_FlyQ|dig|pro|Libero stance and defence with Gage Worsley
Vcecf93_fTI|dig|teach|How to dig: scoop defence
SlKsj1wzHXE|dig|teach|Train liberos to overhand dig
FDHGWZctgKI|dig|teach|Defence and digging reps for liberos
o7lCKsegsf8|dig|pro|Defence and digging with Gary Sato
gyA48r7TpFY|dig|teach|8 aspects of how to dig
-Dazz2FqQGg|dig|teach|How to pancake
qdW_fKLPxgM|dig|teach|How to roll
5IDBTgbcC8I|dig|teach|Diving techniques
dQ-ylmpcu_k|dig|teach|Advanced pancakes
W6eF_HusAak|dig|teach|The sprawl
gA6H_oURG3I|dig|teach|The one step extension sprawl
hO_wjcVeb7U|dig|beginner|Beginner pancake drills
vz2AKnvUHao|dig|teach|Dig, sprawl or dive
mHbh_YTmKCw|dig|teach|How to dive`.split('\n').map(l=>{const [id,s,k,t]=l.split('|');return{id,skills:s.split(' '),k,t}});
