const KEY='hq2027v2',$=s=>document.querySelector(s),lastW={};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>fmt(new Date());
const dt=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const addDays=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return fmt(d)};
const P={drop:'<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',dumb:'<path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/>',twist:'<path d="M20 12a8 8 0 1 1-3-6.2M20 4v4h-4"/>',squat:'<path d="M12 4v13M8 13l4 4 4-4M6 21h12"/>',stretch:'<circle cx="12" cy="5" r="2"/><path d="M12 8v6M5 10l7-2 7 2M9 21l3-7 3 7"/>',walk:'<circle cx="13" cy="4" r="2"/><path d="M11 22l2-6-3-3 1-5 3 2 3 1M9 11l-2 3"/>',bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5"/>',moon:'<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',calm:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 2 2 2 0-3-1-5 1-8z"/>',play:'<path d="M7 4v16l13-8z"/>',check:'<path d="M5 12l5 5 9-10"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M10 17h4"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',scale:'<path d="M5 4h14l2 16H3z"/><path d="M9 9a3 3 0 0 0 6 0"/>',crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',bike:'<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-8h5l3 8M10 8H8"/>',code:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',sword:'<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/>',shield:'<path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6z"/>',helm:'<path d="M4 14a8 8 0 0 1 16 0v3H4zM9 17v-4h6v4"/>',vest:'<path d="M8 3 4 7v5h3v9h10v-9h3V7l-4-4-4 3z"/>',boot:'<path d="M8 3h6v8l6 3v5H4v-5l4-2z"/>',glove:'<path d="M7 21v-8L5 9a1.5 1.5 0 0 1 3-1l1 2V4a1.5 1.5 0 0 1 3 0v6V3a1.5 1.5 0 0 1 3 0v8V5a1.5 1.5 0 0 1 3 0v10c0 4-2 6-6 6z"/>',cape:'<path d="M7 3h10l3 17-8-3-8 3z"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4"/>',bag:'<path d="M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0"/>'};
const ic=(n,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n]||P.star}</svg>`;
const CN={body:'Body',mind:'Mind',create:'Create',life:'Routine'},CI={body:'dumb',mind:'book',create:'scissors',life:'list'};
const SL=[['am','Morning','sun'],['day','Daytime','bolt'],['pm','Evening','moon'],['any','Anytime','star']],NX={am:'day',day:'pm',pm:'any',any:'am'};

/* Gear: every level from 2 to 49 drops one item. 8 slots x 6 tiers. Slot order: weapon, helm, armor, boots, shield, gloves, cape, aura. */
const SLN=['Weapon','Helm','Armor','Boots','Shield','Gloves','Cape','Aura'],SI=['sword','helm','vest','boot','shield','glove','cape','sun'];
const GN=[['Wooden Stick','Iron Blade','Violet Edge','Amethyst Saber','Voidfang','Eclipse Sword'],['Cloth Hood','Iron Cap','Horned Helm','Crested Helm','Void Crown','Eclipse Crown'],['Worn Tunic','Leather Vest','Chainmail','Plate Cuirass','Nightplate','Eclipse Armor'],['Sandals','Leather Boots','Iron Greaves','Swift Boots','Shadowstriders','Eclipse Treads'],['Pot Lid','Iron Buckler','Rune Shield','Crystal Aegis','Nightguard','Mythic Bulwark'],['Cloth Wraps','Leather Gloves','Iron Gauntlets','Rune Gauntlets','Voidgrips','Eclipse Fists'],['Rag Cape','Wool Cloak','Violet Cloak','Star Mantle','Nightfall Cape','Eclipse Mantle'],['Faint Spark','Calm Glow','Violet Aura','Rising Flame','Storm Halo','Eclipse Wings']];
const TC=['#6b6385','#9aa3bd','#8b5cf6','#c084fc','#e879f9','#fcd34d'],TA=['#4a4560','#cbd5e1','#c4b5fd','#f5d0fe','#fdf4ff','#fff7d6'];
const tiers=L=>{const K=Math.max(0,L-1);return[0,1,2,3,4,5,6,7].map(s=>K>s?Math.min(5,Math.floor((K-s-1)/8)):-1)};
const gearAt=L=>{const k=L-2;if(k<0||k>=48)return null;const s=k%8,t=Math.floor(k/8);return{s,t,name:GN[s][t],slot:SLN[s]}};
function sprite(L,od){const T=tiers(L),g=(s,f)=>T[s]>=0?f(T[s],TC[T[s]],TA[T[s]]):'';
const aura=g(7,(t,c,a)=>`<g class="au"><ellipse cx="32" cy="56" rx="${24+t*3}" ry="${46+t*2}" fill="${c}" opacity=".13"/><ellipse cx="32" cy="56" rx="${18+t*2}" ry="${38+t*2}" fill="${c}" opacity=".16"/>${t>=2?`<ellipse class="sp2" cx="32" cy="56" rx="${26+t*3}" ry="${48+t*2}" fill="none" stroke="${a}" stroke-width=".8" stroke-dasharray="3 6" opacity=".7"/>`:''}${t>=5?`<path d="M22 38Q-2 18 3 56Q11 46 22 52z" fill="${a}" opacity=".85"/><path d="M42 38Q66 18 61 56Q53 46 42 52z" fill="${a}" opacity=".85"/>`:''}</g>`);
const cape=g(6,(t,c,a)=>`<path d="M23 34L41 34L${45+t*1.6} ${74+t*2.4}L${19-t*1.6} ${74+t*2.4}Z" fill="${c}" opacity=".92"/><path d="M${19-t*1.6} ${74+t*2.4}L${45+t*1.6} ${74+t*2.4}" stroke="${a}" stroke-width="1.4"/>`);
const body='<g fill="#000" stroke="#4c1d95" stroke-width="1"><circle cx="32" cy="22" r="10"/><rect x="22" y="33" width="20" height="28" rx="5"/><rect x="14" y="35" width="7" height="25" rx="3.5"/><rect x="43" y="35" width="7" height="25" rx="3.5"/><rect x="23" y="59" width="8" height="30" rx="3"/><rect x="33" y="59" width="8" height="30" rx="3"/></g><circle cx="28" cy="22" r="1.7" fill="#e9d5ff"/><circle cx="36" cy="22" r="1.7" fill="#e9d5ff"/>';
const boots=g(3,(t,c,a)=>`<g fill="${c}"><rect x="22" y="${84-t}" width="10" height="${5+t}" rx="2"/><rect x="32" y="${84-t}" width="10" height="${5+t}" rx="2"/></g><g fill="${a}"><rect x="22" y="${84-t}" width="10" height="1.5"/><rect x="32" y="${84-t}" width="10" height="1.5"/></g>${t>=3?`<path d="M22 87l-5 2 5 1zM42 87l5 2-5 1z" fill="${a}"/>`:''}`);
const armor=g(2,(t,c,a)=>`<path d="M22 33h20v26q-10 4-20 0z" fill="${c}"/>${t>=1?`<path d="M32 33v27" stroke="${a}" stroke-width="1"/><rect x="22" y="55" width="20" height="3" fill="${a}"/>`:''}${t>=2?`<ellipse cx="21" cy="35" rx="5.5" ry="3.5" fill="${c}" stroke="${a}" stroke-width=".8"/><ellipse cx="43" cy="35" rx="5.5" ry="3.5" fill="${c}" stroke="${a}" stroke-width=".8"/>`:''}${t>=4?`<path d="M32 40l3.5 4.5-3.5 4.5-3.5-4.5z" fill="${a}"/>`:''}`);
const weapon=g(0,(t,c,a)=>{const len=18+t*4,w=2.4+t*.4,x=46.9-w/2;return `<g style="filter:drop-shadow(0 0 ${t>=3?3:0}px ${a})"><rect x="${x}" y="${58-len}" width="${w}" height="${len}" fill="${c}"/><path d="M${x} ${58-len}l${w/2} -4 l${w/2} 4z" fill="${a}"/><rect x="43" y="57.5" width="7.8" height="2.2" fill="${a}"/><rect x="45.9" y="59.5" width="2" height="6" fill="#2d1b4e"/></g>`});
const gloves=g(5,(t,c,a)=>`<rect x="13.2" y="56" width="8.6" height="6.5" rx="2.2" fill="${c}"/><rect x="42.2" y="56" width="8.6" height="6.5" rx="2.2" fill="${c}"/>${t>=1?`<rect x="13.2" y="56" width="8.6" height="1.4" fill="${a}"/><rect x="42.2" y="56" width="8.6" height="1.4" fill="${a}"/>`:''}`);
const shield=g(4,(t,c,a)=>`<path d="M5 44h16v12q0 10-8 14q-8-4-8-14z" fill="${c}" stroke="${a}" stroke-width="1"/>${t>=1?`<circle cx="13" cy="54" r="${2+t*.3}" fill="${a}"/>`:''}${t>=3?`<path d="M8 47h10" stroke="${a}" stroke-width="1"/>`:''}`);
const helm=g(1,(t,c,a)=>`<path d="M21.5 19.5A10.5 10.5 0 0 1 42.5 19.5z" fill="${c}"/><rect x="21.5" y="18.2" width="21" height="1.6" fill="${a}"/>${t>=2?`<path d="M23.5 13L17 4l9.5 5zM40.5 13L47 4l-9.5 5z" fill="${a}"/>`:''}${t===3?`<path d="M32 11.5q-1.5-8 5.5-10-2 4.5 0 8z" fill="${a}"/>`:''}${t>=4?`<path d="M24.5 8l2.5-5 5 4 5-4 2.5 5z" fill="${a}"/>`:''}`);
return `<svg class="spr${od?' od':''}" viewBox="0 0 64 100" role="img" aria-label="Your hero at level ${L}">${aura}${cape}${body}${boots}${armor}${weapon}${gloves}${shield}${helm}</svg>`}
function monster(rem,wp,ap,dead){const sc=dead?.42:+(1-.5*wp/100).toFixed(3);
return `<div class="mon${dead?' dead':''}" id="mon" data-s="${sc}" data-ap="${ap}" data-dead="${dead?1:0}" style="transform:scale(${sc})"><div class="mi"><svg class="msv" viewBox="0 0 120 120" role="img" aria-label="The Slothlord, a monster with ${rem} kg of weight health"><path d="M60 14C90 14 108 40 106 68C104 96 84 110 60 110C36 110 16 96 14 68C12 40 30 14 60 14Z" fill="#1c0b2e" stroke="#be185d" stroke-width="2.5"/><ellipse cx="60" cy="84" rx="30" ry="20" fill="#2a1245"/><path d="M34 26L20 2L48 18zM86 26L100 2L72 18z" fill="#be185d"/><g class="ey"><ellipse cx="44" cy="56" rx="8" ry="6" fill="#fb7185"/><ellipse cx="76" cy="56" rx="8" ry="6" fill="#fb7185"/><circle cx="46" cy="57" r="3" fill="#000"/><circle cx="74" cy="57" r="3" fill="#000"/><path d="M32 44L54 53M88 44L66 53" stroke="#000" stroke-width="4.5" stroke-linecap="round"/></g><g class="ex" stroke="#fb7185" stroke-width="3" stroke-linecap="round"><path d="M38 50l12 12M50 50L38 62M70 50l12 12M82 50L70 62"/></g><path d="M38 76l8 8 8-8 8 8 8-8 8 8 6-8" fill="none" stroke="#fb7185" stroke-width="3" stroke-linejoin="round"/><g fill="none" stroke="#000" stroke-width="2.5" stroke-linejoin="round"><path class="crk${ap>=25?' on':''}" d="M60 14L56 30L64 40L58 54"/><path class="crk${ap>=50?' on':''}" d="M106 68L92 66L88 78"/><path class="crk${ap>=75?' on':''}" d="M14 68L28 72L30 86"/></g><text x="60" y="104" text-anchor="middle" font-family="Rajdhani,sans-serif" font-weight="700" font-size="16" fill="#fb7185">${rem} kg</text></svg></div></div>`}

/* Systems: character stats, boss armor, streaks and gold. */
const STK=['str','int','vit','dis','cft'],STN={str:'Strength',int:'Intellect',vit:'Vitality',dis:'Discipline',cft:'Craft'},STI={str:'dumb',int:'book',vit:'drop',dis:'target',cft:'scissors'},AB={str:'STR',int:'INT',vit:'VIT',dis:'DIS',cft:'CFT'};
const PERK={str:{5:'+10% boss damage',10:'+20% boss damage',20:'Crits deal ×2.5'},int:{5:'+10% gold',10:'+20% gold',20:'Weekly quests give +50% XP'},vit:{5:'Boss heals 25% less',10:'One free missed day per week',20:'Hold up to 3 Streak Freezes'},dis:{5:'Streak bonus arrives a day sooner',10:'Freezes cost 25% less',20:'Streak bonus cap +0.25'},cft:{5:'Create quests deal +15% damage',10:'Create quests earn +15% gold',20:'+10% crit chance'}};
const statOf=(n,c)=>c==='body'?(/stretch|yoga|walk|stroll|cycl|bike/i.test(n)?'vit':'str'):c==='mind'?'int':c==='create'?'cft':(/water|hydrat|sleep|bedtime|breath|meditat|mindful|relax/i.test(n)?'vit':'dis');
const BN='The Slothlord';
const PH=[['Awakening','flame','Normal damage.'],['Armored','shield','Damage is −20% unless you clear a Hard quest (30+ base XP) today.'],['Enraged','bolt','Crits deal ×2.5 and gold is +25%, but missed days heal the boss double.'],['Last Stand','target','The final 5% of armor only breaks after you clear a weekly bonus quest.']];
const weekId=d=>addDays(d,-((dt(d).getDay()+6)%7));
const cat=l=>l.c||auto(l.n).c,entStat=l=>l.st||statOf(l.n,cat(l));
const PIL=[['Code','code',l=>/\bcod(e|ing)\b|program|develop|debug/i.test(l.n)],['Exercise','dumb',l=>cat(l)==='body'&&!/stretch|yoga/i.test(l.n)],['Clip','scissors',l=>cat(l)==='create']];
const pillarState=(d=today())=>{const L=QL().filter(l=>l.d===d);return PIL.map(p=>({n:p[0],i:p[1],ok:L.some(p[2])}))};
const keyCount=d=>pillarState(d).filter(x=>x.ok).length,pillar=l=>PIL.some(p=>p[2](l));
function statXP(){const o={str:0,int:0,vit:0,dis:0,cft:0};S.log.forEach(l=>{if(l.h==='bonus'||l.h.startsWith('q:')){o.dis+=l.x;return}if(l.h==='weigh'){o.vit+=l.x;return}o[entStat(l)]+=l.x;if(pillar(l))o.dis+=Math.round(l.x/2)});return o}
const statLvs=()=>{const x=statXP(),o={};STK.forEach(s=>o[s]=Math.floor(Math.sqrt(x[s]/25)));return o},lv=s=>statLvs()[s];
const maxFz=()=>lv('vit')>=20?3:2,fzCost=()=>Math.round(100*(lv('dis')>=10?.75:1));
const effStk=()=>S.stk+(lv('dis')>=5?1:0);
const smult=()=>{const e=effStk(),i=[3,7,14,30].filter(t=>e>=t).length;return [1,1.1,1.25,1.5,1.75][i]+(i===4&&lv('dis')>=20?.25:0)};
const critCh=()=>Math.min(.4,.05*S.stk)+(lv('cft')>=20?.1:0);
const phase=()=>{const f=S.arm.hp/S.arm.max,k=f>.75?0:f>.5?1:f>.25?2:3;return{k,n:PH[k][0],i:PH[k][1],t:PH[k][2]}};
const capOf=hp=>{const f=hp/S.arm.max;return S.arm.max*(f>.75?1:f>.5?.75:f>.25?.5:.25)};
function hitArmor(d){const A=S.arm,open=S.ls===weekId(today()),lo=open?0:A.max*.05,nh=Math.max(Math.min(lo,A.hp),A.hp-d),real=A.hp-nh;A.hp=nh;A.cap=Math.min(A.cap,capOf(A.hp));return Math.round(real)}
function unhit(dm){if(!dm)return;const A=S.arm;A.hp=Math.min(A.max,A.hp+dm);A.cap=Math.max(A.cap,capOf(A.hp))}
const goldBal=()=>Math.max(0,S.log.reduce((a,l)=>a+(l.g!=null?l.g:Math.round(l.x*.2)),0)-S.spent);
const newArm=hs=>{const d=hs.reduce((a,h)=>a+h.x,0),m=Math.max(5000,Math.round(d*365*1.8/1000)*1000);return{max:m,hp:m,cap:m}};
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2700)}
function settle(){const y=addDays(today(),-1);let d=S.settled||y;if(d>=y)return;if(d<addDays(y,-60))d=addDays(y,-60);while(d<y){d=addDays(d,1);dayEnd(d)}S.settled=y;save()}
function dayEnd(d){if(keyCount(d)>=S.need){S.stk++;S.bst=Math.max(S.bst,S.stk);S.mm=0;return}
if(S.rest[d])return;const wk=weekId(d);
if(S.fz.n>0){S.fz.n--;S.fzd.push(d);return}
if(lv('vit')>=10&&S.free!==wk){S.free=wk;S.fzd.push(d);return}
S.mm=(S.mm||0)+1;const A=S.arm,ph=phase();if(S.hw.w!==wk)S.hw={w:wk,v:0};
let amt=A.max*[0,.01,.02,.03][Math.min(3,S.mm)]*(lv('vit')>=5?.75:1)*(ph.k===2?2:1);amt=Math.max(0,Math.min(amt,A.max*.06-S.hw.v,A.cap-A.hp));
A.hp+=amt;S.hw.v+=amt;const idx=[3,7,14,30].filter(t=>S.stk>=t).length,ni=Math.max(0,idx-1);S.stk=ni>0?[3,7,14,30][ni-1]:0;S.cb=true;
S.miss.push({d,h:Math.round(amt)});S.miss=S.miss.slice(-10)}
function loot(af0){const A=S.arm,af=A.hp/A.max,out=[];[[.75,'Awakening broken',300],[.5,'Armor cracked',300],[.25,'Enraged phase survived',300],[0,'Armor shattered',500]].forEach(([t,n,g])=>{if(af0>t&&af<=t&&!S.pb[t]){S.pb[t]=1;S.log.push({d:today(),h:'q:ph'+Math.round(t*100),n:'Loot chest: '+n,i:'trophy',c:'life',x:0,s:0,g,dm:0});out.push(n+' (+'+g+' gold)')}});return out}

/* Auto XP.
Physical tasks: XP = MET x minutes, with MET values from the Compendium of Physical Activities (2024): moderate calisthenics 3.8, light calisthenics 2.8,
vigorous 7.5, stretching/yoga 2.5, walking 3.0, leisure cycling 4.0, light housework 2.5. Rep-based tasks: reps x seconds per rep + 1.5 min setup and rest.
Mental and creative work has no Compendium values, so it earns a flat game-balance rate per focused minute. */
const EX=[[/water|hydrat|drink/i,'Hydration',0,0,0,'drop',0,'life',0],[/push[- ]?up/i,'Push-ups, moderate calisthenics',3.8,3,2,'dumb',0,'body',0],[/twist|crunch|leg raise/i,'Core work, light calisthenics',2.8,1.5,2,'twist',0,'body',0],[/plank/i,'Plank, light calisthenics',2.8,0,1,'dumb',0,'body',0],[/squat|lunge|sit[- ]?up|pull[- ]?up/i,'Moderate calisthenics',3.8,3,2,'squat',0,'body',0],[/jumping jack|burpee|jump rope/i,'Vigorous calisthenics',7.5,1.5,2,'bolt',0,'body',0],[/stretch|yoga/i,'Stretching and yoga',2.5,0,3,'stretch',1,'body',0],[/walk|stroll/i,'Walking',3.0,0,10,'walk',0,'body',0],[/cycl|bike|biking/i,'Leisure cycling',4.0,0,15,'bike',0,'body',0],[/workout|exercise|gym|train|cardio/i,'General exercise',3.8,0,10,'dumb',0,'body',0],[/breath|meditat|mindful|relax/i,'Mindful rest',1.5,0,3,'calm',1,'life',0],[/sleep|bedtime|wind[- ]?down/i,'Sleep routine',1.5,0,5,'moon',1,'life',0],[/\bcod(e|ing)\b|program|develop|debug|\bapp\b|website|javascript|python|html|css|leetcode|script/i,'Programming',0,0,30,'code',0,'mind',1],[/clip|edit|video|content|reel|upload|\bpost|draw|design|sketch|animat|thumbnail|render/i,'Content creation',0,0,30,'scissors',0,'create',1],[/\bread|journal|\bwrit/i,'Reading and writing',0,0,15,'book',0,'mind',.7],[/study|homework|assignment|revis|exam|lesson|class|research|learn|practi[cs]e|math|essay|thesis|review/i,'Studying',0,0,25,'book',0,'mind',1],[/\bbed\b/i,'Light housework',2.5,0,2,'bed',0,'life',0],[/clean|laundry|dish|vacuum|sweep|tidy|declutter/i,'Light housework',2.5,0,8,'bed',0,'life',0],[/routine|skincare|brush|shower|vitamin|meds|medicine|pack|meal prep|budget|\bplan\b|organi[sz]e|inbox|email/i,'Daily routine',0,0,10,'list',0,'life',.5]];
function auto(n){const e=EX.find(x=>x[0].test(n))||[0,'Light task (estimate)',2,0,5,'star',0,'life',0],m=n.match(/(\d+(?:\.\d+)?)\s*-?\s*(hours?|hrs?|h|minutes?|mins?|min|seconds?|secs?|s)?\b/i),v=m?+m[1]:0,u=m&&m[2]?m[2][0].toLowerCase():'';
let min=e[4];if(v&&u==='m')min=v;else if(v&&u==='s')min=v/60;else if(v&&u==='h')min=v*60;else if(v&&e[3])min=v*e[3]/60+1.5;
min=+min.toFixed(1);const raw=e[2]?e[2]*min:e[8]?e[8]*min:5;return{xp:Math.max(5,Math.min(150,Math.round(raw))),label:e[1],met:e[2],rate:e[8],min,icon:e[5],r:e[6],c:e[7]}}
const mk=(id,n,l)=>{const a=auto(n);return{id,n,i:a.icon,x:a.xp,r:a.r,c:a.c,s:statOf(n,a.c),m:a.min,l:l||'any'}};
const DEF=[['d6','Make your bed','am'],['d4','Drink a glass of water','am'],['d3','2-minute stretch','am'],['d0','10 Russian twists','day'],['d1','10 incline push-ups','day'],['d2','10 squats','day'],['d5','10-minute walk','day'],['d8','Study for 30 minutes','day'],['d9','Code for 30 minutes','day'],['d10','Clip for 30 minutes','day'],['d7','2 minutes of slow breathing','pm']].map(x=>mk(x[0],x[1],x[2]));
const RANKS=['Couch Potato','Sofa Scout','Snack Squire','Stretch Apprentice','Twist Rookie','Habit Knight','Iron Sloth','Momentum Mage','Discipline Warden','Shadow Athlete','Routine Legend','Mythic Grinder'],RN=['I','II','III','IV'];
const title=L=>L>48?'Mythic Grinder IV +'+(L-48):RANKS[(L-1)>>2]+' '+RN[(L-1)&3];
const need=L=>Math.round(70*Math.pow(L-1,1.75)),lvl=x=>{let L=1;while(x>=need(L+1))L++;return L};
const SYS=['bonus','weigh'],isSys=h=>SYS.includes(h)||h.startsWith('q:');
let S=null,T='q',edit=false,wipeArm=false,justId=null,ses=null,t0=0,rt=0,hold=false,lastMon=null,dispXP=0,curL=null,pend=0;
const DEFRW=()=>[{id:'r1',n:'An episode of a show',c:60},{id:'r2',n:'One hour of drawing or free time',c:90},{id:'r3',n:'One hour of gaming',c:120},{id:'r4',n:'Movie night',c:300},{id:'r5',n:'A new game or purchase',c:1000}];
const mkState=()=>({v:4,habits:DEF.map(h=>({...h})),log:[],cal:[],wt:{},goal:{cal:2000,start:null,target:null},snap:{},st:{v:0,d:today()},od:false,arm:newArm(DEF),stk:0,bst:0,mm:0,need:2,fz:{n:0},fzd:[],rest:{},spent:0,rw:DEFRW(),shopLog:[],miss:[],pb:{},settled:addDays(today(),-1),cb:false,hw:{w:'',v:0},free:'',ls:''});
function fix(){if((S.v||0)<3){const SM={d6:'am',d4:'am',d3:'am',d0:'day',d1:'day',d2:'day',d5:'day',d7:'pm'};S.habits=S.habits.map(h=>mk(h.id,h.n,h.l||SM[h.id]));DEF.filter(d=>['d8','d9','d10'].includes(d.id)).forEach(d=>{if(!S.habits.some(h=>h.n===d.n))S.habits.push(d)});S.v=3}
if(S.v<4){S.habits.forEach(h=>{h.s=h.s||statOf(h.n,h.c)});Object.assign(S,{arm:newArm(S.habits),stk:0,bst:0,mm:0,need:2,fz:{n:0},fzd:[],rest:{},spent:0,rw:DEFRW(),shopLog:[],miss:[],pb:{},settled:addDays(today(),-1),cb:false,hw:{w:'',v:0},free:'',ls:''});S.v=4}}
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S){S=mkState();try{const o=JSON.parse(localStorage.getItem('hq2027'));if(o){S.log=(o.log||[]).map(l=>({d:l.d,h:l.h,n:l.n,i:auto(l.n).icon,c:auto(l.n).c,x:l.x,s:0}));S.cal=o.cal||[];S.wt=o.wt||{};S.goal=o.goal||S.goal;(o.habits||[]).filter(h=>/^h\d/.test(h.id)).forEach(h=>S.habits.push(mk(h.id,h.n)))}}catch(e){}}
fix();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const tot=()=>S.log.reduce((a,l)=>a+l.x,0),QL=()=>S.log.filter(l=>!isSys(l.h)),todayLog=()=>S.log.filter(l=>l.d===today());
function tick(){settle();const t=today();if(S.st.d!==t){const n=Math.max(1,Math.round((dt(t)-dt(S.st.d))/864e5));S.st.v=Math.max(0,S.st.v-50*n);S.st.d=t;S.od=false;save()}}
const burnt=()=>S.st.v>=100,mult=()=>burnt()?.5:S.od?2:1;
function bar(k,p,s='width'){p=Math.max(0,Math.min(100,p||0));return `<i style="transform:scale${s==='height'?'Y':'X'}(${(p/100).toFixed(4)})"></i>`}
function vbars(v,kp,lb,mx){mx=mx||Math.max(...v,1);return `<div class="vb">${v.map((x,i)=>`<div title="${x}">${bar(kp+i,x/mx*100,'height')}</div>`).join('')}</div><div class="vl">${lb.map(l=>`<span>${l}</span>`).join('')}</div>`}
function streaks(){const set=new Set(QL().map(l=>l.d));let cur=0,t=today();if(!set.has(t))t=addDays(t,-1);while(set.has(t)){cur++;t=addDays(t,-1)}
let best=0,run=0;const ds=[...set].sort();ds.forEach((d,i)=>{run=i&&addDays(ds[i-1],1)===d?run+1:1;best=Math.max(best,run)});return{cur,best,n:set.size}}
function banner(){const n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate()),diff=Math.round((new Date(2027,0,1)-t)/864e5);
if(diff>0)return `2027 begins in <b>${diff}</b> day${diff>1?'s':''}. Build your streak now.`;const d=-diff+1;return d<=365?`2027 · Day <b>${d}</b> of 365`:'The 2027 season is complete.'}
const mix=t=>{const a=[226,200,255],b=[91,24,190];return 'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')+')'};
function bossInfo(){const g=S.goal,ws=Object.entries(S.wt).sort();if(!g.start||!ws.length)return null;const cur=ws[ws.length-1][1],rem=Math.max(0,cur-g.target),pct=Math.max(0,Math.min(100,(g.start-cur)/(g.start-g.target)*100));return{g,ws,cur,rem,pct}}

function qHTML(){
const xp=tot(),L=lvl(xp),b=need(L+1),st=streaks(),td=todayLog().filter(l=>!isSys(l.h)),done=new Set(td.map(l=>l.h)),n=S.habits.length,nd=S.habits.filter(h=>done.has(h.id)).length,m=mult()*smult(),sv=S.st.v,state=burnt()?'Burnout':sv>=50?'Stressed':'Calm',ng=gearAt(L+1),bi=bossInfo();let ix=0;
const row=h=>{const on=done.has(h.id),en=td.find(l=>l.h===h.id),sl=SL.find(s=>s[0]===(h.l||'any'));
const sub=on?'Completed · +'+en.x+' XP':STN[h.s||statOf(h.n,h.c)]+(h.r?' · Recovery':'')+' · '+(m!==1?Math.max(1,Math.round(h.x*m))+' XP ('+h.x+' × '+(+m.toFixed(2))+')':h.x+' XP');
return `<div class="q c-${h.c} ${on?'on':''}" data-id="${h.id}" role="button" tabindex="0" aria-pressed="${on}" onclick="tog('${h.id}',event)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();tog('${h.id}',event)}"><span class="ico"><b class="i0">${ic(h.i)}</b><b class="i1">${ic(h.i)}</b></span><span class="qm"><b>${esc(h.n)}</b><small>${sub}</small></span>${h.c!=='life'&&!edit?`<button class="go" onclick="startSes('${h.id}',event)" aria-label="Start session"${on?' tabindex="-1" aria-hidden="true"':''}>${ic('play',16)}</button>`:''}${edit?`<button class="c2" onclick="event.stopPropagation();cyc('${h.id}')">${sl[1]}</button><button class="x" onclick="event.stopPropagation();del('${h.id}')" aria-label="Delete">${ic('x',16)}</button>`:`<span class="ck">${ic('check',16)}</span>`}</div>`};
return `<div class="ny">${banner()}</div>
<div class="card hero"><div class="spw">${sprite(L,S.od)}</div><div class="hm"><div class="mu lvt">LEVEL ${L}</div><div class="tt">${title(L)}</div><div class="mu">${xp} XP total · ${b-xp} to level ${L+1}</div><div class="mu">Next drop: ${ng?ng.slot:'a new title'}</div></div>
<div class="mini" onclick="go('b')"><span>${ic('shield',14)}Sloth armor</span><div class="bar hp">${bar('marm',S.arm.hp/S.arm.max*100)}</div><b>${N(Math.round(S.arm.hp/S.arm.max*100),{suf:'%'})}</b></div>${bi?`<div class="mini" onclick="go('b')"><span>${ic('target',14)}Weight</span><div class="bar hp">${bar('mhp',100-bi.pct)}</div><b>${bi.rem.toFixed(1)} kg</b></div>`:''}</div>
<div class="row3"><div class="st"><b>${ic('flame',18)}${N(S.stk+(keyCount(today())>=S.need?1:0))}</b><span>key streak</span></div><div class="st"><b>${N(nd)}/${N(n)}</b><span>done today</span></div><div class="st"><b>${N(td.reduce((a,l)=>a+l.x,0),{pre:'+'})}</b><span>XP today</span></div></div>
${xtra()}<div class="card od ${S.od?'on':''}"><div class="odh"><span class="odi">${ic('bolt')}</span><div style="flex:1"><b>Overdrive</b><div class="mu">${burnt()?'Locked until your stress drops. XP is halved while you are burned out.':'Earn 2× XP, but each quest adds 25 stress. Recovery quests remove 15.'}</div></div><button class="sw" onclick="setOd()" ${burnt()?'disabled':''} aria-pressed="${S.od}" aria-label="Toggle Overdrive"><i></i></button></div>
<div class="hz"><span class="l">Stress · ${state}</span><div class="bar st ${burnt()?'over':''}">${bar('str',sv)}</div><b>${N(sv)}</b></div></div>
<div class="card"><div class="qh"><h2>Today’s quests</h2><span class="mu">${nd}/${n} done</span></div>
<div class="seg">${S.habits.map(h=>`<i class="${done.has(h.id)?'f':''}"></i>`).join('')}</div><p class="mu">Complete every quest for a +25% perfect-day bonus.</p>
${SL.map(([k,lab,i])=>{const hs=S.habits.filter(h=>(h.l||'any')===k);if(!hs.length)return '';return `<div class="sl"><span>${ic(i,16)}${lab}</span><span class="mu">${hs.filter(h=>done.has(h.id)).length}/${hs.length}</span></div>${hs.map(row).join('')}`}).join('')}
<h2 style="margin-top:18px">Add a quest</h2><div class="f" style="margin-top:0"><input id="hn" placeholder="e.g. Study math for 45 minutes" oninput="prev()" aria-label="Quest name"></div>
<div class="f"><select id="hl" aria-label="Time of day"><option value="any">Anytime</option><option value="am">Morning</option><option value="day">Daytime</option><option value="pm">Evening</option></select><button class="btn" onclick="addHab()">Add quest</button></div>
<p class="mu" id="hp" style="margin-top:8px">Try “Code for 45 minutes”, “Edit clips for 1 hour” or “15 sit-ups”. XP is set automatically.</p>
<div class="f"><button class="btn ghost" onclick="edit=!edit;render()">${edit?'Done editing':'Edit quests'}</button></div></div>
<div class="card how"><h2>How XP works</h2><p class="mu">Physical activities use research-based intensity values from the Compendium of Physical Activities: XP = MET × minutes. Reps count about 3 seconds each, plus 1.5 minutes for setup and rest.</p><p class="mu">The Compendium has no values for mental work, so studying, programming and creating earn 1 XP per focused minute (reading and writing earn 0.7). That rate is a game-balance choice, not a research figure. Hydration and routines earn small flat amounts.</p></div>`}

function sHTML(){
const cnt={},ic2={},cx={body:0,mind:0,create:0,life:0};QL().forEach(l=>{cnt[l.n]=(cnt[l.n]||0)+1;ic2[l.n]=l.i;const c=l.c||auto(l.n).c;cx[c]+=l.x});
const arr=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,7),mx=arr[0]?arr[0][1]:1,st=streaks(),cm=Math.max(...Object.values(cx),1);
const xs=[],lb=[];for(let i=13;i>=0;i--){const d=addDays(today(),-i);xs.push(S.log.filter(l=>l.d===d).reduce((a,l)=>a+l.x,0));lb.push(dt(d).getDate())}
const per={};QL().forEach(l=>{(per[l.d]=per[l.d]||new Set()).add(l.h)});let grid='';const crd=new Set(QL().filter(l=>l.cr).map(l=>l.d)),fzs=new Set(S.fzd);
for(let m=0;m<12;m++){const f=new Date(2027,m,1),dim=new Date(2027,m+1,0).getDate();let c='';for(let i=0;i<f.getDay();i++)c+='<b class="e"></b>';
for(let d=1;d<=dim;d++){const k=fmt(new Date(2027,m,d)),n=per[k]?per[k].size:0,tt=Math.max(S.snap[k]||S.habits.length,n),t=tt>1?(n-1)/(tt-1):1;
c+=`<b class="${n>=tt&&n?'full':''}${k===today()?' tdy':''}${crd.has(k)?' cr':''}${fzs.has(k)?' fz':''}" ${n?`style="background:${mix(t)}"`:''} title="${k}: ${n}/${tt}"></b>`}
grid+=`<div class="mo"><span>${f.toLocaleString('en',{month:'short'}).toUpperCase()}</span><div class="mg">${c}</div></div>`}
return `<div class="row3"><div class="st"><b>${N(QL().length)}</b><span>quests done</span></div><div class="st"><b>${N(S.bst)}</b><span>best key streak</span></div><div class="st"><b>${N(st.n)}</b><span>active days</span></div></div>
${statsCard()}
<div class="card"><h2>Most done</h2>${arr.length?arr.map((a,i)=>`<div class="hz"><span class="l">${ic(ic2[a[0]],16)}${esc(a[0])}</span><div class="bar">${bar('m'+i,a[1]/mx*100)}</div><b>${a[1]}</b></div>`).join(''):'<p class="mu">Complete a quest and your stats will appear here.</p>'}</div>
<div class="card"><h2>XP, last 14 days</h2>${vbars(xs,'x',lb)}</div>
<div class="card"><h2>2027 grid</h2><div class="gw">${grid}</div><div class="lg">1 quest<i></i>all quests</div><p class="mu" style="margin-top:6px">Gold outline: a day with a crit. Dashed blue outline: a Streak Freeze day.</p></div>
<div class="card"><h2>Recent activity</h2>${S.log.length?S.log.slice(-8).reverse().map(l=>`<div class="feed"><span>${ic(l.i,18)}${esc(l.n)}</span><span class="mu">${l.d.slice(5)} · <b style="color:var(--glow)">+${l.x}</b></span></div>`).join(''):'<p class="mu">Nothing logged yet.</p>'}</div>`}

function wChart(ws){ws=ws.slice(-30);const W=300,H=120,v=ws.map(w=>w[1]),t=S.goal.target,mn=Math.min(...v,t)-1,mx=Math.max(...v)+1;
const X=i=>ws.length<2?W/2:12+i*(W-24)/(ws.length-1),Y=x=>H-12-(x-mn)/(mx-mn)*(H-24);
return `<svg viewBox="0 0 ${W} ${H}" class="wc"><line x1="0" x2="${W}" y1="${Y(t)}" y2="${Y(t)}" stroke="#a855f7" stroke-dasharray="4 4" opacity=".6"/><text x="4" y="${Y(t)-4}" fill="#c084fc" font-size="9">goal ${t} kg</text>
${ws.length>1?`<polyline class="draw" pathLength="1" fill="none" stroke="#a855f7" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="${ws.map((w,i)=>X(i)+','+Y(w[1])).join(' ')}"/>`:''}
${ws.map((w,i)=>`<circle class="dot" style="animation-delay:${.5+i*.06}s" cx="${X(i)}" cy="${Y(w[1])}" r="4" fill="#c084fc"><title>${w[0]}: ${w[1]} kg</title></circle>`).join('')}</svg>`}

function bHTML(){
const bi=bossInfo(),g=S.goal,L=lvl(tot()),A=S.arm,af=A.hp/A.max,ph=phase(),ap=Math.round((1-af)*100),wp=bi?bi.pct:0,dead=A.hp<=0&&(!bi||bi.pct>=100),rem=bi?bi.rem.toFixed(1):'?',open=S.ls===weekId(today());
const hits=S.log.filter(l=>l.dm>0).slice(-4).reverse();
let w=`<div class="card boss" id="boss"><div class="bh">${ic('target',20)}<b class="hf">${BN.toUpperCase()}</b><span class="mu">Laziness · Procrastination · Weight</span></div>
<div class="arena"><div class="pl" id="pl">${sprite(L,S.od)}</div>${monster(rem,wp,ap,dead)}</div>
<div class="ph"><b>${ic(ph.i,16)}Phase ${ph.k+1}: ${ph.n}</b><span class="mu">${ph.t}${ph.k===3?(open?' It is open this week.':' It is sealed until you clear one.'):''}</span></div>
<div class="hz"><span class="l">${ic('shield',16)}Sloth armor</span><div class="bar arm">${bar('arm',af*100)}<s style="left:25%"></s><s style="left:50%"></s><s style="left:75%"></s></div><b>${N(Math.round(af*100),{suf:"%"})}</b></div>
<p class="mu">${Math.round(A.hp).toLocaleString()} of ${A.max.toLocaleString()} armor left. Habits deal damage. Missed key days let it heal a little, but never back past a phase you have already broken.</p>
${hits.length?`<div class="sl"><span>${ic('bolt',16)}Latest hits</span></div>${hits.map(l=>`<div class="feed"><span>${ic(l.i,16)}${esc(l.n)}${l.cr?' · CRIT':''}</span><span style="color:var(--bad)">−${l.dm}</span></div>`).join('')}`:''}
${S.miss.length?`<div class="sl"><span>${ic('shield',16)}Missed key days</span></div>${S.miss.slice(-3).reverse().map(m=>`<div class="feed"><span>${m.d.slice(5)}</span><span class="mu">${m.h?'boss healed '+m.h:'no healing'}</span></div>`).join('')}`:''}`;
if(!bi){w+=`<h2 style="margin-top:16px">Weight HP</h2><p class="mu">The weight is part of this boss. Set your starting weight and target, and every real weigh-in damages its HP.</p><div class="f"><input id="ws" type="number" step="0.1" inputmode="decimal" placeholder="Start (kg)" aria-label="Start weight in kg"><input id="wg" type="number" step="0.1" inputmode="decimal" placeholder="Goal (kg)" aria-label="Goal weight in kg"></div><div class="err" id="err"></div><div class="f"><button class="btn" onclick="setGoal()">Start the fight</button></div></div>`}
else{const{ws,cur,rem:r2,pct}=bi,wk=Math.max(1,(new Date(2027,11,31)-new Date())/6048e5),pace=r2/wk;
const msg=pct>=100&&A.hp<=0?BN+' is defeated. You did it.':pct>=100?'The weight is gone. Finish breaking the armor with your habits.':pct>=75?'Final stretch. Don’t ease off now.':pct>=50?'Past halfway. The monster is shaking.':pct>=25?'A quarter down. Your streak is doing the work.':pct>0?'Warming up. Every weigh-in is damage.':'Day one. Log a weigh-in and land the first hit.';
w+=`<h2 style="margin-top:16px">Weight HP</h2><div class="big">${N(r2,{d:1})} kg HP left</div><div class="bar hp">${bar('hp',100-pct)}</div>
<div class="ms">${[25,50,75,100].map(p=>`<span class="${pct>=p?'got':''}">${ic(pct>=p?'check':'flame',14)}${p}%</span>`).join('')}</div>
<p class="msg">${msg}</p><p class="mu" style="text-align:center">${g.start} kg start · ${cur} kg now · ${(g.start-cur).toFixed(1)} kg lost · ${g.target} kg target${r2>0?`<br>Pace needed to finish by Dec 31, 2027: ${pace.toFixed(2)} kg per week${pace>1?'. That is above the roughly 0.5 to 1 kg per week usually advised, so consider a softer target.':'.'}`:''}</p>${wChart(ws)}
<div class="f"><input id="wn" type="number" step="0.1" inputmode="decimal" placeholder="Today’s weight (kg)" aria-label="Today’s weight in kg"><button class="btn" onclick="logW(event)">Strike</button></div>
<p class="mu" style="margin-top:6px">Your first weigh-in each day earns +10 XP. Only real weigh-ins reduce weight HP.</p><div class="f"><button class="btn ghost" onclick="S.goal.start=null;save();render()">Change goal</button></div></div>`}
const items=S.cal.filter(c=>c.d===today()),t=items.reduce((a,c)=>a+c.k,0),goal=g.cal||2000,over=t>goal,ds=[],lb=[];
for(let i=6;i>=0;i--){const d=addDays(today(),-i);ds.push(S.cal.filter(c=>c.d===d).reduce((a,c)=>a+c.k,0));lb.push('SMTWTFS'[dt(d).getDay()])}
return w+`<div class="card"><h2>Calories today</h2><div class="big" style="color:${over?'var(--bad)':'var(--glow)'}">${N(t)} <span style="font-size:1rem">/ ${goal} kcal</span></div>
<div class="bar ${over?'over':''}">${bar('cal',t/goal*100)}</div><p class="mu">${over?`${t-goal} kcal over your goal`:`${goal-t} kcal left`}</p>
${items.map(c=>`<div class="feed"><span>${esc(c.n)}</span><span>${c.k} kcal <button class="x" style="display:inline-grid" onclick="delCal(${c.id})" aria-label="Delete">${ic('x',14)}</button></span></div>`).join('')}
<div class="f"><input id="cn" placeholder="Food (optional)" aria-label="Food name"><input id="ck" style="flex:0 0 90px" type="number" inputmode="numeric" placeholder="kcal" aria-label="Calories"></div>
<div class="f"><button class="btn" onclick="addCal()">Add food</button><input type="number" inputmode="numeric" value="${goal}" onchange="S.goal.cal=+this.value||2000;save();render()" aria-label="Daily calorie goal" style="flex:0 0 100px"></div>
<h2 style="margin-top:16px">Last 7 days</h2>${vbars(ds,'c',lb,Math.max(goal*1.3,...ds))}</div>`}

function tHTML(){const L=lvl(tot()),nx=need(L+1)-tot(),T8=tiers(L),owned=T8.reduce((a,t)=>a+t+1,0);
return `<div class="card" style="text-align:center"><div class="pf">${sprite(L,S.od)}</div><div class="tt">${title(L)}</div><p class="mu">Level ${L} · ${owned} of 48 gear pieces</p></div>
${perksCard()}<div class="card"><h2>Equipment</h2><div class="gg">${SLN.map((n,s)=>{const t=T8[s],nl=(t+1)*8+s+2;return `<div class="gc ${t<0?'lock':''}"><span class="gi">${ic(SI[s],20)}<span class="pp">${[0,1,2,3,4,5].map(j=>`<i class="${t>=j?'f':''}"></i>`).join('')}</span></span><b>${t<0?'Empty':GN[s][t]}</b><small>${n} · ${t>=5?'Maxed':'Next at level '+nl}</small></div>`}).join('')}</div><p class="mu" style="margin-top:10px">Every level up drops one piece of gear. Gear is cosmetic: your real weight is what damages the monster.</p></div>
<div class="card"><h2>Titles</h2><p class="mu" style="margin-bottom:10px">${nx} XP to level ${L+1}. There are 48 levels in all.</p>${RANKS.map((r,k)=>{const lo=k*4+1,has=L>=lo;return `<div class="tl ${has?'':'lock'} ${L>=lo&&L<lo+4?'cur':''}"><span>${ic(has?'crown':'x',20)}</span><span style="flex:1"><b>${has?r:'???'}</b><br><span class="mu">Levels ${lo} to ${lo+3} · from ${need(lo)} XP</span></span><span class="pp">${[0,1,2,3].map(j=>`<i class="${L>=lo+j?'f':''}"></i>`).join('')}</span></div>`}).join('')}</div>
<div class="card"><h2>Backup</h2><p class="mu">Your progress is stored only in this browser. Copy the backup code somewhere safe, or paste a code here to restore it.</p><div class="f"><textarea id="bk" rows="3" aria-label="Backup code"></textarea></div><div class="f"><button class="btn ghost" onclick="exportBk()">Show backup code</button><button class="btn" onclick="importBk()">Restore</button></div><div class="err" id="bkm"></div></div>
<div class="card"><button class="btn ghost" onclick="wipe()">${wipeArm?'Tap again to erase everything':'Reset all data'}</button></div>`}

function updateGold(){const e=$('#hgn');if(e)numTo(e,goldBal())}
function bonusList(){const t=today(),wk=weekId(t),td=todayLog().filter(l=>!isSys(l.h)),wl=QL().filter(l=>weekId(l.d)===wk),n=S.habits.length,nd=S.habits.filter(h=>td.some(l=>l.h===h.id)).length;
const sd={};STK.forEach(s=>sd[s]=new Set());wl.forEach(l=>sd[entStat(l)].add(l.d));
const kd=[...new Set(wl.map(l=>l.d))].filter(d=>keyCount(d)>=S.need).length;
return [{id:'tt',n:'Triple Threat',d:'Quests from 3 different stats today',cur:new Set(td.map(entStat)).size,max:3,xp:25,g:10,dm:40},
{id:'eb',n:'Early Bird',d:'Finish a Morning quest before noon',cur:td.some(l=>l.sl==='am'&&l.hr<12)?1:0,max:1,xp:15,g:5,dm:25},
{id:'pd',n:'Perfect Day',d:'Complete every quest today',cur:nd,max:Math.max(1,n),xp:'25%',g:20,dm:50,auto:1},
{id:'bb',w:1,n:'Balanced Build',d:'Earn XP in every stat on 4 days',cur:STK.filter(s=>sd[s].size>=4).length,max:5,xp:150,g:100,dm:200},
{id:'ss',w:1,n:'Seven Strong',d:'Hit 5 key days',cur:kd,max:5,xp:200,g:150,dm:250,fz:1},
{id:'br',w:1,n:'Boss Raid',d:'Clear 3 Hard quests (30+ base XP)',cur:wl.filter(l=>(l.b||0)>=30).length,max:3,xp:120,g:0,dm:300}]}
function applyBonus(){const t=today(),wk=weekId(t),got=[];
bonusList().forEach(q=>{if(q.auto)return;const h='q:'+q.id,ex=S.log.findIndex(l=>l.h===h&&(q.w?weekId(l.d)===wk:l.d===t)),ok=q.cur>=q.max;
if(ok&&ex<0){const x=Math.round(q.xp*(q.w&&lv('int')>=20?1.5:1)),dm=hitArmor(q.dm);S.log.push({d:t,h,n:q.n,i:'trophy',c:'life',x,s:0,g:q.g,dm});if(q.w)S.ls=wk;if(q.fz)S.fz.n=Math.min(maxFz(),S.fz.n+1);got.push(q)}
else if(!ok&&ex>=0){const l=S.log.splice(ex,1)[0];unhit(l.dm);if(q.fz)S.fz.n=Math.max(0,S.fz.n-1)}});return got}
function bonusCard(){const L=bonusList(),row=q=>{const ok=q.cur>=q.max;return `<div class="qd ${ok?'ok':''}"><div class="qt"><b>${q.n}</b><span class="mu">${q.d}</span></div><div class="bar">${bar('bq'+q.id,q.cur/q.max*100)}</div><small>${Math.min(q.cur,q.max)}/${q.max} · +${q.xp} XP${q.g?' · +'+q.g+' gold':''} · ${q.dm} damage${q.fz?' · +1 Freeze':''}</small></div>`};
return `<div class="card"><h2>Bonus quests</h2><div class="sl" style="margin-top:0"><span>${ic('sun',16)}Daily</span></div>${L.filter(q=>!q.w).map(row).join('')}<div class="sl"><span>${ic('flame',16)}Weekly</span><span class="mu">resets Monday</span></div>${L.filter(q=>q.w).map(row).join('')}</div>`}
function xtra(){const kc=pillarState(),n=kc.filter(x=>x.ok).length,sm=smult(),e=effStk(),nx=[3,7,14,30].find(t=>e<t),sl=statLvs(),sd=S.stk+(keyCount(today())>=S.need?1:0);
return `<div class="card"><div class="qh"><h2>Key pillars</h2><span class="mu">${n}/3 today · need ${S.need}</span></div>
<div class="pil">${kc.map(p=>`<span class="${p.ok?'ok':''}">${ic(p.i,18)}${p.n}</span>`).join('')}</div>
<div class="row3 sm"><div class="st"><b>${N(sm,{pre:'×',d:2})}</b><span>streak bonus</span></div><div class="st"><b>${N(Math.round(critCh()*100),{suf:'%'})}</b><span>crit chance</span></div><div class="st"><b>${N(S.fz.n)}</b><span>Streak Freezes</span></div></div>
<p class="mu">${nx?`Streak day ${sd}. Next bonus tier in ${nx-e} day${nx-e>1?'s':''}.`:`Streak day ${sd}. Maximum streak bonus reached.`}${S.cb?' Comeback bonus ready: your next quest deals ×1.5 damage.':''}</p>
<div class="chips" style="margin-top:8px">${STK.map(s=>`<span>${AB[s]} <b>${sl[s]}</b></span>`).join('')}</div></div>${bonusCard()}`}
function statsCard(){const xp=statXP(),sl=statLvs();return `<div class="card"><h2>Character stats</h2>${STK.map(s=>{const l=sl[s],lo=25*l*l,hi=25*(l+1)*(l+1);return `<div class="hz"><span class="l">${ic(STI[s],16)}${STN[s]} ${l}</span><div class="bar">${bar('ss'+s,(xp[s]-lo)/(hi-lo)*100)}</div><b>${xp[s]}</b></div>`}).join('')}<p class="mu">Each quest adds its XP to one stat. Key pillar quests also give Discipline half their XP. Perks unlock at stat levels 5, 10 and 20 (see Profile).</p></div>`}
function perksCard(){const xp=statXP(),sl=statLvs();
return `<div class="card"><h2>Stat perks</h2>${STK.map(s=>{const l=sl[s],lo=25*l*l,hi=25*(l+1)*(l+1);return `<div class="perk"><div class="hz" style="margin:0"><span class="l">${ic(STI[s],16)}${STN[s]} ${l}</span><div class="bar">${bar('sb'+s,(xp[s]-lo)/(hi-lo)*100)}</div><b>${xp[s]}</b></div>${[5,10,20].map(n=>`<div class="${l>=n?'on':''}"><b>L${n}</b>${PERK[s][n]}</div>`).join('')}</div>`}).join('')}</div>
<div class="card"><h2>Streak rules</h2><p class="mu">Your key pillars are Code, Exercise and Clip. A streak day needs at least this many of the three:</p><div class="f">${[1,2,3].map(n=>`<button class="btn ${S.need===n?'':'ghost'}" style="flex:1" onclick="S.need=${n};save();render()">${n} of 3</button>`).join('')}</div><p class="mu" style="margin-top:8px">A missed day with no Freeze drops your streak bonus by one tier and lets the boss heal a little: 1%, then 2%, then 3% of its armor, capped at 6% per week. You never lose XP, level or gold.</p></div>`}
function mHTML(){const g=goldBal(),mf=maxFz(),c=fzCost(),rt=S.rest[today()];
return `<div class="card" style="text-align:center"><div class="mu">Gold</div><div class="big">${ic('coin',30)} ${N(g)}</div><p class="mu">You earn about 1 gold for every 5 XP. Spending gold never lowers your XP or level.</p></div>
<div class="card"><h2>Safety nets</h2>
<div class="rw"><span><b>Streak Freeze</b><small>Covers one missed day: no boss healing and no streak loss. You hold ${S.fz.n} of ${mf}.</small></span><button class="btn" ${g<c||S.fz.n>=mf?'disabled':''} onclick="buy('fz')">${c}g</button></div>
<div class="rw"><span><b>Rest Day Pass</b><small>${rt?'Active. Today is protected.':'A planned day off. Protects today only.'}</small></span><button class="btn" ${g<150||rt?'disabled':''} onclick="buy('rest')">150g</button></div></div>
<div class="card"><div class="qh"><h2>Rewards</h2><button class="c2" onclick="edit=!edit;render()">${edit?'Done':'Edit'}</button></div>
${S.rw.map(r=>`<div class="rw"><span><b>${esc(r.n)}</b></span>${edit?`<button class="x" onclick="delRw('${r.id}')" aria-label="Delete reward">${ic('x',16)}</button>`:''}<button class="btn" ${g<r.c?'disabled':''} onclick="redeem('${r.id}')">${r.c}g</button></div>`).join('')}
<div class="f"><input id="rn" placeholder="New reward" aria-label="Reward name"><input id="rc" type="number" inputmode="numeric" placeholder="Gold" style="flex:0 0 90px" aria-label="Gold cost"></div><div class="f"><button class="btn" onclick="addRw()">Add reward</button></div>
<p class="mu" style="margin-top:8px">Suggested prices: small 50 to 100, medium 250 to 400, large 800 to 1,200 gold.</p></div>
${S.shopLog.length?`<div class="card"><h2>Recent purchases</h2>${S.shopLog.slice(-5).reverse().map(s=>`<div class="feed"><span>${esc(s.n)}</span><span class="mu">${s.d.slice(5)} · −${s.c}g</span></div>`).join('')}</div>`:''}`}
function buy(k){const c=k==='fz'?fzCost():150;if(goldBal()<c)return;if(k==='fz'){if(S.fz.n>=maxFz())return;S.fz.n++}else{if(S.rest[today()])return;S.rest[today()]=1}
S.spent+=c;S.shopLog.push({d:today(),n:k==='fz'?'Streak Freeze':'Rest Day Pass',c});save();toast(k==='fz'?'Streak Freeze added':'Rest day active');render()}
function redeem(id){const r=S.rw.find(x=>x.id===id);if(!r||goldBal()<r.c)return;S.spent+=r.c;S.shopLog.push({d:today(),n:r.n,c:r.c});save();toast('Enjoy: '+r.n);render()}
function addRw(){const n=$('#rn').value.trim(),c=parseInt($('#rc').value);if(!n||!(c>0))return;S.rw.push({id:'r'+Date.now(),n,c});save();$('#rn').value='';$('#rc').value='';render()}
function delRw(id){S.rw=S.rw.filter(r=>r.id!==id);save();render()}

const EZ='cubic-bezier(0.22, 1, 0.36, 1)',RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const N=(v,o={})=>{const d=o.d||0,pre=o.pre||'',suf=o.suf||'';return `<span class="num" data-v="${v}" data-d="${d}" data-pre="${pre}" data-suf="${suf}">${pre}${(+v).toFixed(d)}${suf}</span>`};
function numTo(e,v){const d=+e.dataset.d||0,pre=e.dataset.pre||'',suf=e.dataset.suf||'',from=e._c!==undefined?e._c:v;cancelAnimationFrame(e._r);e._v=v;
if(RM()||from===v){e._c=v;e.textContent=pre+v.toFixed(d)+suf;return}
const t0=performance.now(),f=n=>{const k=Math.min(1,(n-t0)/380),q=k>=1?1:1-Math.pow(2,-10*k),c=from+(v-from)*q;e._c=c;e.textContent=pre+c.toFixed(d)+suf;if(k<1)e._r=requestAnimationFrame(f)};e._r=requestAnimationFrame(f)}
function animNums(){document.querySelectorAll('.num').forEach(e=>{const v=+e.dataset.v;if(isNaN(v))return;if(e._v===undefined){e._v=v;e._c=v;return}if(e._v!==v)numTo(e,v)})}
function ani(e){if(RM()||!e.animate)return;e.animate([{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:220,easing:EZ})}
const keyOf=n=>n.nodeType===1?n.getAttribute('data-id'):null,FORM=/^(INPUT|TEXTAREA|SELECT)$/;
function patchAttrs(x,y){[...x.attributes].forEach(a=>{if(!y.hasAttribute(a.name))x.removeAttribute(a.name)});[...y.attributes].forEach(a=>{if(a.name==='value'&&FORM.test(x.nodeName))return;if(x.getAttribute(a.name)!==a.value)x.setAttribute(a.name,a.value)})}
function morph(a,b){const ac=[...a.childNodes],bc=[...b.childNodes],n=Math.max(ac.length,bc.length);
for(let i=0;i<n;i++){const x=ac[i],y=bc[i];
if(!y){a.removeChild(x);continue}
if(!x){a.appendChild(document.importNode(y,true));continue}
if(x.nodeType!==y.nodeType||x.nodeName!==y.nodeName||keyOf(x)!==keyOf(y)){a.replaceChild(document.importNode(y,true),x);continue}
if(x.nodeType!==1){if(x.nodeValue!==y.nodeValue)x.nodeValue=y.nodeValue;continue}
patchAttrs(x,y);if(FORM.test(x.nodeName))continue;
if(x.classList.contains('num')&&y.classList.contains('num'))continue;
morph(x,y)}}
function updateTop(x){const L=lvl(x),a=need(L),b=need(L+1),bar=$('#hxp'),first=curL===null;numTo($('#hxn'),x-a);$('#hxd').textContent=b-a;
if(first){bar.style.transition='none';bar.style.transform='scaleX('+(x-a)/(b-a)+')';bar.offsetWidth;bar.style.transition='';$('#hl').textContent='LV '+L}
else if(L>curL){bar.style.transform='scaleX(1)';setTimeout(()=>{const l2=lvl(dispXP),a2=need(l2);bar.style.transition='none';bar.style.transform='scaleX(0)';bar.offsetWidth;bar.style.transition='';bar.style.transform='scaleX('+(dispXP-a2)/(need(l2+1)-a2)+')';$('#hl').textContent='LV '+l2;ani($('#hl'))},380)}
else{bar.style.transform='scaleX('+(x-a)/(b-a)+')';if($('#hl').textContent!=='LV '+L){$('#hl').textContent='LV '+L;ani($('#hl'))}}
curL=L}
const setDisp=x=>{dispXP=x;updateTop(x)};
function render(full){tick();const v=$('#v'),html=({q:qHTML,s:sHTML,b:bHTML,m:mHTML,t:tHTML})[T]();
if(full||!v.firstChild)v.innerHTML=html;else{const t=document.createElement('template');t.innerHTML=html;morph(v,t.content)}
$('#hd').textContent=new Date().toLocaleDateString('en',{weekday:'long',day:'numeric',month:'long'});updateTop(dispXP);updateGold();animNums()}
let rtm=0;const later=()=>{if(rtm)return;rtm=setTimeout(()=>{rtm=0;render()},150)};
const TABS=[['q','target','Quests'],['b','scale','Boss'],['s','chart','Stats'],['m','bag','Shop'],['t','crown','Profile']];
function buildNav(){$('#nav').innerHTML=`<div class="ni"><span class="npill" id="np"></span>${TABS.map(x=>`<button class="nb" data-t="${x[0]}" onclick="go('${x[0]}')">${ic(x[1],22)}${x[2]}</button>`).join('')}</div>`;setNav(true)}
function setNav(init){const i=TABS.findIndex(x=>x[0]===T),p=$('#np');document.querySelectorAll('.nb').forEach(b=>b.classList.toggle('on',b.dataset.t===T));
if(init)p.style.transition='none';p.style.transform='translateX('+i*100+'%)';if(init){p.offsetWidth;p.style.transition=''}}
let tabT=0;
function go(t){if(t===T)return;T=t;edit=false;wipeArm=false;setNav();const v=$('#v');clearTimeout(tabT);v.classList.add('out');
tabT=setTimeout(()=>{render(true);scrollTo(0,0);v.classList.add('pre');v.classList.remove('out');void v.offsetWidth;v.classList.remove('pre')},70)}

function ov(i,h,s){const o=document.createElement('div');o.className='ov';o.innerHTML=`<div><div class="ic">${i}</div><h3>${h}</h3><p>${s}</p><p class="mu" style="margin-top:12px">Tap to continue</p></div>`;o.onclick=()=>o.remove();document.body.appendChild(o)}
function fx(x,y,t,c){const f=document.createElement('div');f.className='fl'+(c?' '+c:'');f.textContent=t;f.style.left=(x-24)+'px';f.style.top=(y-18)+'px';document.body.appendChild(f);setTimeout(()=>f.remove(),480)}
function flyXP(x,y,xp,cat,done){const r=$('#xb').getBoundingClientRect();
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!document.body.animate){setDisp(tot());done&&done();return}
const n=Math.min(16,Math.max(5,Math.round(xp/3))),per=xp/n;let fin=0;pend+=n;
for(let i=0;i<n;i++){const o=document.createElement('div');o.className='orb o-'+cat;document.body.appendChild(o);
const ang=-Math.PI/2+(Math.random()-.5)*Math.PI*1.3,d=36+Math.random()*54,bx=x+Math.cos(ang)*d,by=y+Math.sin(ang)*d,tx=r.left+r.width*(.1+Math.random()*.8),ty=r.top+r.height/2;
const a=o.animate([{transform:`translate(${x}px,${y}px) scale(.3)`,opacity:0,easing:'cubic-bezier(.15,.8,.3,1)'},{transform:`translate(${bx}px,${by}px) scale(1.2)`,opacity:1,offset:.3,easing:'cubic-bezier(.55,0,.85,.45)'},{transform:`translate(${tx}px,${ty}px) scale(.5)`,opacity:.9}],{duration:750+Math.random()*250,delay:i*30+Math.random()*50,easing:'linear',fill:'both'});
a.onfinish=()=>{o.remove();pend--;fin++;dispXP=Math.min(tot(),dispXP+per);updateTop(dispXP);if(fin===n){if(pend<=0)setDisp(tot());done&&done()}}}}
const lvCheck=b=>{const a=lvl(tot());if(a>b){const ds=[];for(let l=b+1;l<=a;l++){const g=gearAt(l);if(g)ds.push(g.name+' ('+g.slot+')')}
ov(`<div style="width:110px;margin-top:6px">${sprite(a,S.od)}</div>`,'Level '+a,'New title: <b>'+title(a)+'</b>'+(ds.length?'<br>Gear unlocked: <b>'+ds.join(', ')+'</b>':''))}};
function perfect(){const t=today(),L=todayLog(),ids=new Set(L.map(l=>l.h)),all=S.habits.length&&S.habits.every(h=>ids.has(h.id)),bi=S.log.findIndex(l=>l.d===t&&l.h==='bonus');
if(all&&bi<0){const s=L.filter(l=>l.h!=='weigh'&&!l.h.startsWith('q:')).reduce((a,l)=>a+l.x,0),dm=hitArmor(50);S.log.push({d:t,h:'bonus',n:'Perfect-day bonus',i:'trophy',c:'life',x:Math.round(s*.25),s:0,g:20,dm})}else if(!all&&bi>=0){const l=S.log.splice(bi,1)[0];unhit(l.dm)}}
function complete(h,x,y){const b=lvl(tot()),sl0=statLvs(),om=mult(),m=om*smult(),xp=Math.max(1,Math.round(h.x*m));
let ds=(S.od&&!burnt()?25:0)-(h.r?15:0);const nv=Math.max(0,Math.min(100,S.st.v+ds));ds=nv-S.st.v;S.st.v=nv;if(burnt())S.od=false;
const td=todayLog(),ph=phase(),hard=h.x>=30||td.some(l=>(l.b||0)>=30),guar=(S.stk+1)%7===0&&td.filter(l=>l.cr).length<3,crit=guar||Math.random()<critCh(),
pk=1+(sl0.str>=10?.2:sl0.str>=5?.1:0)+((h.c==='create'&&sl0.cft>=5)?.15:0),cm=crit?(sl0.str>=20||ph.k===2?2.5:2):1,pm=ph.k===1&&!hard?.8:1,cb=S.cb?1.5:1,
gp=(sl0.int>=10?1.2:sl0.int>=5?1.1:1)*(ph.k===2?1.25:1)*(h.c==='create'&&sl0.cft>=10?1.15:1),g=Math.max(1,Math.round(xp*.2*gp)),af0=S.arm.hp/S.arm.max;
S.cb=false;const dm=hitArmor(Math.round(xp*pk*cm*pm*cb)),before=tot();
S.log.push({d:today(),h:h.id,n:h.n,i:h.i,c:h.c,x:xp,s:ds,b:h.x,g,dm,cr:crit?1:0,sl:h.l||'any',hr:new Date().getHours(),st:h.s||statOf(h.n,h.c)});
S.snap[today()]=S.habits.length;perfect();const got=applyBonus(),lt=loot(af0),bonus=tot()-before-xp;save();updateGold();
const sl1=statLvs();STK.forEach(s=>{if(sl1[s]>sl0[s]){const p=PERK[s][sl1[s]];setTimeout(()=>toast(STN[s]+' level '+sl1[s]+(p?' · '+p:'')),900)}});
got.forEach((q,i)=>setTimeout(()=>toast('Bonus quest: '+q.n),1600+i*1200));
const el=document.querySelector('.q[data-id="'+h.id+'"]');if(el){el.classList.add('on');el.setAttribute('aria-pressed','true')}
fx(x,y,'+'+xp+' XP'+(om===2?' ×2':om<1?' ½':''));setTimeout(()=>fx(x,y+26,'−'+dm+(crit?' CRIT':''),'dmg'),140);
const major=lvl(tot())>b||lt.length>0,fin=()=>{lvCheck(b);if(lt.length)ov(ic('trophy',54),'Boss phase broken',lt.join('<br>'))};
if(major){flyXP(x,y,xp,h.c,bonus>0?null:fin);if(bonus>0)setTimeout(()=>flyXP(x,y,bonus,'life',fin),650)}
else{setTimeout(()=>setDisp(tot()),120);if(bonus>0)setTimeout(()=>fx(x,y,'Bonus +'+bonus),320)}
later()}
function tog(id,e){const h=S.habits.find(x=>x.id===id),i=S.log.findIndex(l=>l.d===today()&&l.h===id),el=e.currentTarget;
if(i>=0){const l=S.log.splice(i,1)[0];S.st.v=Math.max(0,Math.min(100,S.st.v-(l.s||0)));unhit(l.dm);perfect();applyBonus();save();updateGold();el.classList.remove('on');el.setAttribute('aria-pressed','false');setDisp(tot());later()}
else{const r=el.getBoundingClientRect();complete(h,e.clientX||r.left+r.width/2,e.clientY||r.top+r.height/2)}}

function setOd(){if(burnt())return;S.od=!S.od;save();render()}
function startSes(id,e){e.stopPropagation();const h=S.habits.find(x=>x.id===id);endSes();const body=h.c==='body';
const o=document.createElement('div');o.className='ov';o.id='ses';
o.innerHTML=`<div class="sb"><div class="rg"><span></span><span></span><span></span><b id="sn">3</b></div><h3>${esc(h.n)}</h3><p class="mu" id="ss">${body?'Workout':'Focus session'} · get ready</p>${S.od&&!burnt()?`<p class="tag">${ic('bolt',14)} Overdrive · 2× XP</p>`:''}<div class="f"><button class="btn ghost" onclick="endSes()">Cancel</button><button class="btn" id="sf" disabled onclick="finSes('${id}')" style="flex:1">Finish</button></div></div>`;
document.body.appendChild(o);let c=3;const n=$('#sn');
ses=setInterval(()=>{c--;if(c>0){n.textContent=c;ani(n)}else if(c===0){n.textContent='GO';ani(n);$('#sf').disabled=false;$('#ss').textContent=body?'Move! Tap Finish when you are done.':'Stay on this one task. Tap Finish when you are done.';o.classList.add('live');t0=Date.now()}else{const s=Math.floor((Date.now()-t0)/1000);n.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}},1000)}
function endSes(){clearInterval(ses);ses=null;const o=$('#ses');if(o)o.remove()}
function finSes(id){const r=$('.sb').getBoundingClientRect(),h=S.habits.find(x=>x.id===id);endSes();if(!S.log.some(l=>l.d===today()&&l.h===id))complete(h,r.left+r.width/2,r.top+40);try{navigator.vibrate&&navigator.vibrate(40)}catch(e){}}
function prev(){const n=$('#hn').value.trim(),p=$('#hp');if(!n){p.textContent='Try “Code for 45 minutes”, “Edit clips for 1 hour” or “15 sit-ups”. XP is set automatically.';return}const a=auto(n);
p.textContent=CN[a.c]+' · '+(a.met?a.label+': '+a.met+' MET × '+a.min+' min':a.rate?a.label+': '+a.rate+' XP per minute × '+a.min+' min':a.label+': flat rate')+' = '+a.xp+' XP'}
function addHab(){const n=$('#hn').value.trim();if(!n)return;S.habits.push(mk('h'+Date.now(),n,$('#hl').value));save();$('#hn').value='';prev();render()}
function del(id){S.habits=S.habits.filter(h=>h.id!==id);save();render()}
function cyc(id){const h=S.habits.find(x=>x.id===id);h.l=NX[h.l||'any'];save();render()}
function setGoal(){const s=parseFloat($('#ws').value),t=parseFloat($('#wg').value),er=$('#err');
if(!(s>0&&t>0)){er.textContent='Enter both weights in kg.';return}
if(t>=s){er.textContent='Your goal must be lower than your starting weight. This tracker is for losing weight.';return}
S.goal.start=s;S.goal.target=t;S.wt[today()]=s;save();render()}
function strike(kg){const pl=$('#pl'),mn=$('#mon');if(!pl||!mn||RM()||!pl.animate){render();return}
const pr=pl.getBoundingClientRect(),mr=mn.getBoundingClientRect(),dx=Math.max(40,mr.left-pr.right+mr.width*.2);
pl.animate([{transform:'translateX(0)',easing:EZ},{transform:'translateX(-10px)',offset:.2,easing:EZ},{transform:`translateX(${dx}px)`,offset:.42,easing:EZ},{transform:`translateX(${dx}px)`,offset:.52,easing:EZ},{transform:'translateX(0)'}],{duration:900});
setTimeout(()=>{render();const m2=$('#mon');if(!m2)return;const mi=m2.querySelector('.mi');mi.animate([{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:260,easing:EZ});
['flash','slash'].forEach(c=>{const s=document.createElement('span');s.className=c;mi.appendChild(s);setTimeout(()=>s.remove(),420)});
const r=m2.getBoundingClientRect();fx(r.left+r.width/2,r.top+10,'−'+kg.toFixed(1)+' kg','dmg')},380)}
function logW(e){const inp=$('#wn'),v=parseFloat(inp.value);if(!(v>0))return;const b=lvl(tot()),br=e.currentTarget.getBoundingClientRect(),ws=Object.entries(S.wt).sort(),prev=ws.length?ws[ws.length-1][1]:v;let gain=0;
if(!S.log.some(l=>l.d===today()&&l.h==='weigh')){S.log.push({d:today(),h:'weigh',n:'Weigh-in',i:'scale',c:'life',x:10,s:0});gain=10}
S.wt[today()]=v;save();inp.value='';const dec=v<prev;if(dec)strike(prev-v);else render();updateGold();
if(gain){fx(br.left+br.width/2,br.top,'+10 XP');if(lvl(tot())>b)flyXP(br.left+br.width/2,br.top,gain,'life',()=>lvCheck(b));else setTimeout(()=>setDisp(tot()),120)}
if(v<=S.goal.target)setTimeout(()=>ov(ic('trophy',54),S.arm.hp<=0?BN+' is defeated':'Weight HP depleted',S.arm.hp<=0?'Armor and weight are both gone.':'You reached '+S.goal.target+' kg. Finish breaking its armor with your habits.'),dec?1400:600)}

function addCal(){const k=parseInt($('#ck').value);if(!(k>0))return;S.cal.push({id:Date.now(),d:today(),n:$('#cn').value.trim()||'Food',k});save();$('#cn').value='';$('#ck').value='';render()}
function delCal(id){S.cal=S.cal.filter(c=>c.id!==id);save();render()}
function exportBk(){const t=$('#bk');t.value=JSON.stringify(S);t.focus();t.select()}
function importBk(){const m=$('#bkm');try{const o=JSON.parse($('#bk').value);if(!o||!Array.isArray(o.habits)||!Array.isArray(o.log))throw 0;S=o;fix();S.st=S.st||{v:0,d:today()};S.snap=S.snap||{};save();T='q';setNav();dispXP=tot();curL=null;render(true)}catch(e){m.textContent='That code could not be read. Paste the full backup code and try again.'}}
function wipe(){if(!wipeArm){wipeArm=true;render();return}try{localStorage.removeItem(KEY)}catch(e){}S=mkState();wipeArm=false;T='q';setNav();dispXP=0;curL=null;render(true)}
$('#lg').innerHTML=ic('bolt',20);$('#hgi').innerHTML=ic('coin',14);buildNav();dispXP=tot();render(true);
