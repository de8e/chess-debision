// Learn: opening courses and explorer, repertoire drill (spaced repetition), middlegame lessons, endgame course.
import {COURSES,STARTER,TACTICS,STRATEGY,ENDGAMES} from './learn-data.js';
export function initLearn(X){
const {$,$$,esc,Chess,eng,ST,save}=X;
X.TACTICS=TACTICS;
ST.rep=ST.rep||STARTER.map(l=>({...l}));ST.drill=ST.drill||{};ST.eg=ST.eg||{};ST.les=ST.les||{};
let LINES=null,sub='open',cg,view=null;
const root=$('#lv');
root.innerHTML=`<div class="seg flat" id="lSub"><button data-s="open">Openings</button><button data-s="rep">Repertoire</button><button data-s="mid">Middlegame</button><button data-s="end">Endgame</button></div>
<div id="lList"></div>
<div id="lView" hidden><button class="sec backL" id="lBack">← Back</button><h2 id="lTitle"></h2><div class="bd"><div id="lboard"></div></div>
 <div class="verdict" id="lStat"></div><div class="nav n4" id="lNav"></div><div id="lBody"></div></div>`;
cg=X.makeBoard($('#lboard'),{events:{after:(f,t)=>view&&view.move&&view.move(f,t)}});
$('#lSub').onclick=e=>{const b=e.target.closest('button');if(b){sub=b.dataset.s;closeView();list()}};
$('#lBack').onclick=()=>{closeView();list()};
function closeView(){view=null;$('#lView').hidden=true;$('#lList').hidden=false}
function openView(title){$('#lList').hidden=true;$('#lView').hidden=false;$('#lTitle').textContent=title;cg.setAutoShapes([]);requestAnimationFrame(()=>cg.redrawAll());window.scrollTo(0,0)}
const sans=m=>m.split(' ');
function fenAfter(moves){const c=new Chess();for(const s of moves)c.move(s);return c}
function setPos(c,movable){const t=c.turn()==='w'?'white':'black';const h=c.history({verbose:true});const lm=h[h.length-1];
 cg.set({fen:c.fen(),turnColor:t,check:c.inCheck(),lastMove:lm?[lm.from,lm.to]:[],movable:{color:movable?t:undefined,dests:movable?X.dests(c.fen()):new Map()}})}
const due=k=>{const d=ST.drill[k];return !d||d.due<=Date.now()};
function repCards(){const out=[];ST.rep.forEach((l,li)=>{sans(l.m).forEach((s,i)=>{if((i%2===0)===(l.side==='w'))out.push({k:l.side+':'+sans(l.m).slice(0,i+1).join(' '),li,i})})});
 const seen=new Map();for(const c of out)if(!seen.has(c.k))seen.set(c.k,c);return [...seen.values()]}
X.repDue=()=>repCards().filter(c=>due(c.k)).length;
X.rep=()=>ST.rep;

/* ---------- lists ---------- */
function list(){$$('#lSub button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===sub));const el=$('#lList');let h='';
 if(sub==='open'){h=`<div class="card"><h3>Explore every named opening</h3><p class="mute">About 3,500 openings from the Lichess opening database. Search by name, or play moves on the board.</p><div class="row"><input id="oq" placeholder="Search: Sicilian Najdorf, London, Caro…" autocomplete="off"><button class="sec" id="oExp">Open explorer</button></div><div id="oRes"></div></div>
  <h3>Courses</h3><div class="gl">${COURSES.map(c=>`<button class="gc o2" data-c="${c.id}"><b>${esc(c.name)}</b><span>${c.side==='w'?'For White':'For Black'} · ${c.lines.length} line${c.lines.length>1?'s':''}${c.traps.length?' · '+c.traps.length+' trap'+(c.traps.length>1?'s':''):''}</span></button>`).join('')}</div>`}
 if(sub==='rep'){const cards=repCards(),d=cards.filter(c=>due(c.k)).length,known=cards.filter(c=>(ST.drill[c.k]||{}).box>=3).length;
  h=`<div class="card"><h3>Your repertoire</h3><p>${cards.length} positions to know · <b>${d} due now</b> · ${known} learned</p><p class="mute">The trainer plays the other side; you play your moves from memory. Positions you get right come back after 1, 3, 7, 14, then 30 days, the way Chessable does it.</p><div class="row"><button class="pri" id="rGo" ${d?'':'disabled'}>Train ${d?d+' due':'(nothing due)'}</button></div></div>
  <h3>Lines</h3><div class="gl">${ST.rep.map((l,i)=>{const cs=cards.filter(c=>c.li===i);const dd=cs.filter(c=>due(c.k)).length;return`<div class="gc"><button class="o" data-r="${i}"><b>${esc(l.name)} <span class="mute">${l.side==='w'?'White':'Black'}</span></b><span>${esc(X.numbered(new Chess().fen(),sans(l.m).slice(0,8)))}${sans(l.m).length>8?' …':''} · ${dd} due</span></button><button class="x" data-rx="${i}">Remove</button></div>`}).join('')}</div>
  <p class="mute">Add more lines from the Openings courses. ${ST.rep.length<STARTER.length?'<button class="sec" id="rReset">Restore the starter repertoire</button>':''}</p>`}
 if(sub==='mid'){h=`<h3>Tactics</h3><p class="mute">Read the idea, then practise it on real puzzles at your level.</p><div class="gl">${TACTICS.map(t=>{const a=(ST.th||{})[t[0]];return`<div class="gc"><div class="o"><b>${esc(t[1])}</b><span>${esc(t[2])}</span>${a?`<span class="mute"> You solved ${a[0]} of ${a[1]}.</span>`:''}</div><button class="x" data-t="${t[0]}">Practise</button></div>`}).join('')}</div>
  <h3>Strategy</h3><div class="gl">${STRATEGY.map(s=>`<button class="gc o2" data-st="${s.id}"><b>${ST.les[s.id]?'✓ ':''}${esc(s.name)}</b><span>${esc(s.t[0])}</span></button>`).join('')}</div>`}
 if(sub==='end'){const done=ENDGAMES.filter(e=>ST.eg[e.id]).length;h=`<div class="card"><h3>Endgame course</h3><p>${done} of ${ENDGAMES.length} done. Play each position against full-strength Stockfish until you win it, or hold the draw.</p></div><div class="gl">${ENDGAMES.map(e=>`<button class="gc o2" data-e="${e.id}"><b>${ST.eg[e.id]?'✓ ':''}${esc(e.name)}</b><span>${e.goal==='mate'?'Goal: checkmate':e.goal==='win'?'Goal: win it':'Goal: hold the draw'} · ${esc(e.t.slice(0,90))}…</span></button>`).join('')}</div>`}
 el.innerHTML=h;
 if(sub==='open'){$('#oq').oninput=search;$('#oExp').onclick=()=>explorer([])}
 if(sub==='rep'){if($('#rGo'))$('#rGo').onclick=()=>drill();if($('#rReset'))$('#rReset').onclick=()=>{ST.rep=STARTER.map(l=>({...l}));save();list()}}}
$('#lList').onclick=e=>{const t=e.target.closest('[data-c],[data-r],[data-rx],[data-t],[data-st],[data-e],[data-l]');if(!t)return;const d=t.dataset;
 if(d.c)course(COURSES.find(c=>c.id===d.c));if(d.r)lineView(ST.rep[+d.r].name,ST.rep[+d.r].m,ST.rep[+d.r].side);if(d.rx){ST.rep.splice(+d.rx,1);save();list()}
 if(d.t)X.puzzleTheme(d.t);if(d.st)strategy(STRATEGY.find(s=>s.id===d.st));if(d.e)endgame(ENDGAMES.find(x=>x.id===d.e));if(d.l){const L=LINES[+d.l];lineView(L[1],L[2],null)}};
async function lines(){if(!LINES)LINES=await (await fetch('lines.json')).json();return LINES}
async function search(){const q=$('#oq').value.trim().toLowerCase();const el=$('#oRes');if(q.length<2){el.innerHTML='';return}await lines();
 const words=q.split(/\s+/);const hits=[];LINES.forEach((l,i)=>{const n=l[1].toLowerCase();if(words.every(w=>n.includes(w)||l[0].toLowerCase()===w))hits.push(i)});
 el.innerHTML=hits.slice(0,30).map(i=>`<button class="km" data-l="${i}"><span class="mute">${esc(LINES[i][0])}</span><span><b>${esc(LINES[i][1])}</b></span></button>`).join('')+(hits.length>30?`<p class="mute">${hits.length-30} more: type more of the name.</p>`:'')+(hits.length?'':'<p class="mute">No opening with that name.</p>');
 el.onclick=e=>{const b=e.target.closest('[data-l]');if(b){const L=LINES[+b.dataset.l];lineView(L[1],L[2],null)}}}

/* ---------- viewers ---------- */
function stepper(moves,i0,render){let i=i0;const nav=$('#lNav');nav.className='nav n4';nav.innerHTML='<button data-a="f">⏮</button><button data-a="p">◀</button><button data-a="n">▶</button><button data-a="l">⏭</button>';
 const go=k=>{i=Math.max(0,Math.min(moves.length,k));const c=fenAfter(moves.slice(0,i));setPos(c,false);render(i,c)};
 nav.onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;go({f:0,p:i-1,n:i+1,l:moves.length}[a.dataset.a])};go(i0);return go}
function lineText(moves,i,onClick){let s='',c=new Chess();moves.forEach((m,k)=>{if(k%2===0)s+=`<span class="n">${k/2+1}.</span>`;s+=`<button class="mv${k===i-1?' cur':''}" data-k="${k+1}">${esc(m)}</button>`});return`<div class="var big">${s}</div>`}
function lineView(name,m,side,extra=''){openView(name);const moves=sans(m);cg.set({orientation:side==='b'?'black':'white'});view={};
 const inRep=ST.rep.some(l=>l.m===m);
 const go=stepper(moves,moves.length,(i,c)=>{const o=X.openingAt(c.fen());$('#lStat').innerHTML=`<div class="t">${esc(o||name)}</div><div class="s">${i?esc(X.numbered(fenAfter(moves.slice(0,i-1)).fen(),[moves[i-1]])):'Starting position'} · move ${i} of ${moves.length}</div>`;
  $('#lBody').innerHTML=lineText(moves,i)+extra+`<div class="row">${inRep?'<span class="mute">In your repertoire.</span>':`<button class="sec" id="addW">Add to repertoire as White</button><button class="sec" id="addB">Add as Black</button>`}<button class="sec" id="exHere">Explore from here</button></div>`;
  const add=s=>{ST.rep.push({side:s,name,m});save();lineView(name,m,s,extra)};if($('#addW')){$('#addW').onclick=()=>add('w');$('#addB').onclick=()=>add('b')}
  $('#exHere').onclick=()=>explorer(moves.slice(0,i))});
 $('#lBody').onclick=e=>{const b=e.target.closest('[data-k]');if(b)go(+b.dataset.k)}}
function course(c){openView(c.name);cg.set({orientation:c.side==='b'?'black':'white'});view={};const moves=sans(c.start);
 stepper(moves,moves.length,(i,ch)=>{$('#lStat').innerHTML=`<div class="t">${esc(c.name)}</div><div class="s">${esc(X.numbered(new Chess().fen(),moves.slice(0,i)))}</div>`});
 $('#lBody').innerHTML=`<h3>Key ideas</h3><ul>${c.ideas.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><h3>Lines to learn</h3><div class="gl">${c.lines.map((l,i)=>`<button class="gc o2" data-li="${i}"><b>${esc(l.n)}</b><span>${esc(X.numbered(new Chess().fen(),sans(l.m)))}</span></button>`).join('')}</div>${c.traps.length?`<h3>Traps</h3><div class="gl">${c.traps.map((t,i)=>`<button class="gc o2" data-tr="${i}"><b>${esc(t.n)}</b><span>${esc(t.t)}</span></button>`).join('')}</div>`:''}<p class="mute">All lines checked with Stockfish. Opening names from the Lichess opening database.</p>`;
 $('#lBody').onclick=e=>{const a=e.target.closest('[data-li],[data-tr]');if(!a)return;if(a.dataset.li){const l=c.lines[+a.dataset.li];lineView(l.n,l.m,c.side)}else{const t=c.traps[+a.dataset.tr];lineView(t.n,t.m,null,`<p>${esc(t.t)}</p>`)}}}
async function explorer(start){await lines();openView('Opening explorer');cg.set({orientation:'white'});let seq=[...start];
 function render(){const c=fenAfter(seq);setPos(c,true);const key=seq.join(' ');const kids=new Map();
  for(const L of LINES){const s=L[2];if(key&&!(s===key||s.startsWith(key+' ')))continue;const rest=key?s.slice(key.length+1):s;if(!rest)continue;const nx=rest.split(' ')[0];const k=kids.get(nx)||{n:0,ex:L[1]};k.n++;if(L[2].split(' ').length===seq.length+1)k.ex=L[1];kids.set(nx,k)}
  const o=X.openingAt(c.fen());$('#lStat').innerHTML=`<div class="t">${esc(o||'Starting position')}</div><div class="s">${esc(X.numbered(new Chess().fen(),seq))||'Play a move or pick one below.'}</div>`;
  $('#lNav').className='nav n2';$('#lNav').innerHTML='<button data-a="u">◀ Undo</button><button data-a="r">Reset</button>';
  $('#lNav').onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='u')seq.pop();else seq=[];render()};
  const arr=[...kids.entries()].sort((a,b)=>b[1].n-a[1].n);
  $('#lBody').innerHTML=arr.length?`<h3>Named continuations</h3>`+arr.map(([m,k])=>`<button class="km" data-m="${esc(m)}"><b style="min-width:56px">${esc(m)}</b><span class="mute">${esc(k.ex)} · ${k.n} line${k.n>1?'s':''}</span></button>`).join(''):`<p class="mute">You have left the named openings. Keep playing on the board, or undo.</p>`;
  $('#lBody').onclick=e=>{const b=e.target.closest('[data-m]');if(b){seq.push(b.dataset.m);render()}}}
 view={move(f,t){const c=fenAfter(seq);const m=X.uciMove(c,f+t);if(m){seq.push(m.san)}render()}};render()}
function strategy(s){openView(s.name);view={};const c=new Chess(s.fen);cg.set({orientation:'white'});setPos(c,false);$('#lNav').className='nav n2';$('#lNav').innerHTML='<button id="sPlay">Play it vs Stockfish</button><button id="sDone">Mark as read</button>';
 $('#lStat').innerHTML=`<div class="t">${esc(s.name)}</div>`;$('#lBody').innerHTML=`<ul class="les">${s.t.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;
 $('#sPlay').onclick=()=>X.playFrom(s.fen);$('#sDone').onclick=()=>{ST.les[s.id]=Date.now();X.bump('les');save();closeView();list()}}

/* ---------- repertoire drill ---------- */
function drill(){const cards=repCards().filter(c=>due(c.k));if(!cards.length){list();return}
 const li=cards[0].li;const L=ST.rep[li];const moves=sans(L.m);openView('Train: '+L.name);cg.set({orientation:L.side==='w'?'white':'black'});
 let i=0,errs=0,done=0;const c=new Chess();
 const myTurn=()=>(i%2===0)===(L.side==='w');
 function adv(){while(i<moves.length&&!myTurn()){c.move(moves[i]);i++}setPos(c,i<moves.length);
  if(i>=moves.length){X.bump('rep');save();$('#lStat').innerHTML=`<div class="t">${X.ib(errs?'good':'best')} Line finished${errs?` with ${errs} slip${errs>1?'s':''}`:', no mistakes'}.</div><div class="s">${X.repDue()} positions still due.</div>`;
   $('#lNav').className='nav n2';$('#lNav').innerHTML='<button id="dNext" class="pri">Next line</button><button id="dStop">Stop</button>';$('#dNext').onclick=drill;$('#dStop').onclick=()=>{closeView();list()};return}
  const k=L.side+':'+moves.slice(0,i+1).join(' ');const st=ST.drill[k];
  $('#lStat').innerHTML=`<div class="t">Your move</div><div class="s">${esc(X.numbered(new Chess().fen(),moves.slice(0,i)))||'Starting position'}${st?'':' · new position'}</div>`}
 $('#lNav').className='nav n2';$('#lNav').innerHTML='<button id="dShow">Show me</button><button id="dStop">Stop</button>';
 $('#dStop').onclick=()=>{closeView();list()};
 $('#dShow').onclick=()=>{if(i>=moves.length)return;const t=new Chess(c.fen());const m=t.move(moves[i]);cg.setAutoShapes([{orig:m.from,dest:m.to,brush:'green'}]);grade(false)};
 function grade(ok){const k=L.side+':'+moves.slice(0,i+1).join(' ');const st=ST.drill[k]||{box:0};st.box=ok?Math.min((st.box||0)+1,5):0;st.due=Date.now()+(ok?[1,1,3,7,14,30][st.box]:0.01)*864e5;ST.drill[k]=st;if(!ok)errs++}
 view={move(f,t){const tc=new Chess(c.fen());const m=X.uciMove(tc,f+t);if(!m){setPos(c,true);return}
  if(m.san===moves[i]){grade(!view.slipped);view.slipped=false;c.move(moves[i]);i++;done++;cg.setAutoShapes([]);adv()}
  else{if(!view.slipped)grade(false);view.slipped=true;const want=new Chess(c.fen()).move(moves[i]);$('#lStat').innerHTML=`<div class="t">${X.ib('inaccuracy')} Not ${esc(m.san)} in your line.</div><div class="s">Your move here is ${esc(want.san)}. Play it to continue.</div>`;cg.setAutoShapes([{orig:want.from,dest:want.to,brush:'green'}]);setPos(c,true)}}};
 adv()}

/* ---------- endgames ---------- */
function endgame(e){openView(e.name);const c=new Chess(e.fen);const me=e.side||c.turn();cg.set({orientation:me==='w'?'white':'black'});let busy=false,moves=0,over=false;
 $('#lBody').innerHTML=`<p>${esc(e.t)}</p>`;
 $('#lNav').className='nav n3';$('#lNav').innerHTML='<button id="eHint">Hint</button><button id="eUndo">Undo</button><button id="eRe">Restart</button>';
 const status=(t,s='')=>$('#lStat').innerHTML=`<div class="t">${t}</div><div class="s">${s}</div>`;
 status(e.goal==='mate'?'Deliver checkmate':e.goal==='win'?'Win this position':'Hold the draw',`You play ${me==='w'?'White':'Black'} against full-strength Stockfish.${e.goal==='draw'?' Survive 25 moves.':''}`);
 const finish=(ok,msg)=>{over=true;setPos(c,false);if(ok){ST.eg[e.id]=Date.now();X.bump('eg');save()}status(`${X.ib(ok?'best':'mistake')} ${esc(msg)}`,ok?'Done. It is ticked in the course.':'Tap Restart and try again.')};
 async function judge(){const r=await eng.run(c.fen(),{urgent:true,mpv:1,depth:16,ms:1500});const ev=X.norm(r,c.fen());if(!ev)return null;return X.forSide(X.winW(ev),me)}
 async function reply(){if(c.isGameOver()){end();return}busy=true;const r=await eng.run(c.fen(),{urgent:true,mpv:1,depth:20,ms:1200});busy=false;if(!r||!r[0]||over)return;X.uciMove(c,r[0].pv[0]);setPos(c,true);moves++;if(c.isGameOver()){end();return}
  if(e.goal==='draw'&&moves>=25){finish(true,'You held the draw for 25 moves.');return}
  const w=await judge();if(w==null||over)return;if(e.goal!=='draw'&&w<75&&!c.isGameOver())status(X.ib('inaccuracy')+' Careful: the win is slipping.',`Your winning chances are about ${Math.round(w)}%. Undo and try another way.`);else if(e.goal==='draw'&&w<25)status(X.ib('inaccuracy')+' Careful: you are losing this.','Undo and find a safer move.');else status('Your move',e.goal==='draw'?`${25-moves} moves to go.`:'');
  if(e.goal==='win'&&c.history({verbose:true}).some(m=>m.promotion&&m.color===me)&&w>=95)finish(true,'You promoted and the win is secure.')}
 function end(){if(c.isCheckmate())finish(c.turn()!==me,c.turn()!==me?'Checkmate!':'You were checkmated.');else finish(e.goal==='draw','It is a draw'+(e.goal==='draw'?': mission done.':'. The win got away.'))}
 view={move(f,t){if(busy||over)return;const m=X.uciMove(c,f+t+(c.get(f)?.type==='p'&&(t[1]==='8'||t[1]==='1')?'q':''));if(!m){setPos(c,true);return}cg.setAutoShapes([]);setPos(c,false);reply()}};
 $('#eRe').onclick=()=>endgame(e);
 $('#eUndo').onclick=()=>{if(busy)return;over=false;if(c.turn()===me&&c.history().length>=2){c.undo();c.undo();moves=Math.max(0,moves-1)}setPos(c,true);status('Your move')};
 $('#eHint').onclick=async()=>{if(busy||over)return;const r=await eng.run(c.fen(),{urgent:true,mpv:1,depth:18});if(r&&r[0]){const u=r[0].pv[0];cg.setAutoShapes([{orig:u.slice(0,2),dest:u.slice(2,4),brush:'blue'}])}};
 setPos(c,c.turn()===me);if(c.turn()!==me)reply()}
X.openEndgame=id=>{location.hash='learn';sub='end';endgame(ENDGAMES.find(e=>e.id===id))};
X.openDrill=()=>{location.hash='learn';sub='rep';drill()};
X.nextEndgame=()=>ENDGAMES.find(e=>!ST.eg[e.id])||ENDGAMES[0];
X.nextLesson=()=>STRATEGY.find(s=>!ST.les[s.id]);
X.openLesson=id=>{location.hash='learn';sub='mid';strategy(STRATEGY.find(s=>s.id===id))};
X.onShow.learn=()=>{cg.redrawAll();if(!view)list()};
list();
}
