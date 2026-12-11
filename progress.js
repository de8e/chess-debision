// Progress: daily 20-minute plan, dashboard, quick trainers.
export function initProgress(X){
const {$,$$,esc,Chess,ST,save}=X;
const root=$('#prv');
let cg,tr=null;
root.innerHTML=`<div id="prMain"></div>
<div id="prTr" hidden><button class="sec backL" id="trBack">← Back</button><h2 id="trT"></h2><div class="verdict" id="trS"></div><div class="bd"><div id="trboard"></div></div><div id="trB"></div></div>`;
cg=X.makeBoard($('#trboard'),{events:{after:(f,t)=>tr&&tr.move&&tr.move(f,t)},select:k=>tr&&tr.sel&&tr.sel(k)});
$('#trBack').onclick=()=>{stop();render()};
function stop(){if(tr&&tr.timer)clearInterval(tr.timer);tr=null;$('#prTr').hidden=true;$('#prMain').hidden=false}
const D=()=>ST.daily[X.today()]||{};
function plan(){const d=D();const rep=X.repDue();const eg=X.nextEndgame(),les=X.nextLesson();
 const items=[
  {k:'pz',n:'10 puzzles at your level',v:Math.min(d.pz||0,10),of:10,go:()=>{location.hash='puzzles'}},
  {k:'rep',n:rep?`Repertoire training (${rep} positions due)`:'Repertoire training',v:d.rep?1:0,of:1,go:()=>X.openDrill()},
  {k:'eg',n:les&&(d.eg||0)>0?`Lesson: ${les.name}`:`Endgame: ${eg.name}`,v:(d.eg||0)+(d.les||0)>=1?1:0,of:1,go:()=>{if(les&&(d.eg||0)>0)X.openLesson(les.id);else X.openEndgame(eg.id)}},
  {k:'mist',n:'Replay one of your own mistakes',v:Math.min(d.mist||0,1),of:1,go:()=>{X.puzzleMine()}}];
 const done=items.filter(i=>i.v>=i.of).length;
 let streak=0;for(let t=new Date();;t.setDate(t.getDate()-1)){const k=X.today(t);const x=ST.daily[k];if(x&&((x.pz||0)>=10||x.rep||x.eg||x.les))streak++;else if(k!==X.today())break;if(streak>3650)break}
 return`<div class="card plan"><h2>Today, about 20 minutes</h2><p class="mute">${done} of 4 done${streak>1?` · ${streak}-day streak`:''}</p>${items.map((i,n)=>`<button class="km" data-p="${n}"><span class="ib" style="background:${i.v>=i.of?'var(--c-best)':'var(--line)'}">${i.v>=i.of?'✓':n+1}</span><span style="flex:1"><b>${esc(i.n)}</b>${i.of>1?` <span class="mute">${i.v}/${i.of}</span>`:''}</span><span class="mute">Start ›</span></button>`).join('')}</div>`}
function myStats(){const rows=[];for(const g of X.games.values()){if(!g.me||!g.acc||g.acc[g.me]==null)continue;let p;try{p=X.parsePgn(g.pgn)}catch{continue}
  const ph={o:0,m:0,e:0};let res=p.h.Result==='1/2-1/2'?'d':(p.h.Result==='1-0')===(g.me==='w')?'w':p.h.Result==='*'?'?':'l';
  p.plies.forEach((m,i)=>{if(m.color!==g.me)return;const A=g.ev[i],B=g.ev[i+1];if(!A||!B)return;const l=(X.forSide(X.winW(A),m.color)-X.forSide(X.winW(B),m.color))/100;if(l<0.1)return;
   const c=new Chess(m.before);let mat=0;for(const r of c.board())for(const q of r)if(q&&'nbrq'.includes(q.type))mat+={n:3,b:3,r:5,q:9}[q.type];ph[i<20?'o':mat<=26?'e':'m']++});
  rows.push({d:g.added,acc:g.acc[g.me],ph,res,open:g.open||'Unknown'})}return rows.sort((a,b)=>a.d-b.d)}
function line(pts,yMin,yMax,lbl){if(pts.length<2)return`<p class="mute">Not enough data yet.</p>`;return`<div class="fig small" data-pts='${JSON.stringify(pts)}' data-y="${yMin},${yMax}" data-l="${esc(lbl)}"><svg></svg></div>`}
function drawFigs(){for(const f of $$('#prMain .fig')){const s=f.querySelector('svg');const W=s.clientWidth,H=s.clientHeight;if(!W)continue;const pts=JSON.parse(f.dataset.pts);const [a,b]=f.dataset.y.split(',').map(Number);
  const lo=Math.min(a,...pts),hi=Math.max(b,...pts);const x=i=>8+i/(pts.length-1)*(W-16),y=v=>H-18-(v-lo)/(hi-lo||1)*(H-30);
  const d=pts.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join('');
  s.innerHTML=`<path d="${d}" fill="none" stroke="var(--acc)" stroke-width="2.5"/>${pts.map((v,i)=>`<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3" fill="var(--acc)"/>`).join('')}<text x="8" y="${H-4}" font-size="12" fill="var(--mute)">${esc(f.dataset.l)}</text><text x="${W-8}" y="14" font-size="13" font-weight="800" text-anchor="end" fill="var(--ink)">${pts[pts.length-1]}</text>`}}
const ro=new ResizeObserver(()=>drawFigs());ro.observe(root);
function render(){const rows=myStats();const n=rows.length;let h=plan();
 h+=`<div class="card"><h2>Your progress</h2>`;
 if(!n)h+=`<p class="mute">Review some of your games (with your username set in Settings) and your accuracy, mistakes and openings appear here.</p>`;
 else{const avg=k=>rows.reduce((s,r)=>s+r.ph[k],0)/n;const ph=[['Opening','o'],['Middlegame','m'],['Endgame','e']].map(([a,k])=>[a,avg(k)]);const mx=Math.max(...ph.map(p=>p[1]),.1);
  h+=`<h3>Your accuracy, game by game</h3>${line(rows.slice(-30).map(r=>Math.round(r.acc)),40,100,`last ${Math.min(n,30)} reviewed games`)}
  <h3>Mistakes per game, by phase</h3>${ph.map(([a,v])=>`<div class="hb"><span>${a}</span><i style="width:${(v/mx*100).toFixed(0)}%"></i><b>${v.toFixed(1)}</b></div>`).join('')}
  <p class="mute">${ph.slice().sort((a,b)=>b[1]-a[1])[0][0]} is where you lose the most. ${ph.slice().sort((a,b)=>b[1]-a[1])[0][0]==='Opening'?'The repertoire trainer helps most.':ph.slice().sort((a,b)=>b[1]-a[1])[0][0]==='Endgame'?'The endgame course helps most.':'Tactics puzzles help most.'}</p>`;
  const ops={};for(const r of rows){const k=r.open.split(':')[0];const o=ops[k]||(ops[k]={w:0,d:0,l:0,n:0});o.n++;if(r.res in o)o[r.res]++}
  h+=`<h3>Your openings</h3><table><thead><tr><th>Opening</th><th>Games</th><th>Won</th><th>Drawn</th><th>Lost</th></tr></thead><tbody>${Object.entries(ops).sort((a,b)=>b[1].n-a[1].n).slice(0,8).map(([k,o])=>`<tr><td>${esc(k)}</td><td>${o.n}</td><td>${o.w}</td><td>${o.d}</td><td>${o.l}</td></tr>`).join('')}</tbody></table>`}
 const pr=(ST.prh||[]).map(x=>x[1]);h+=`<h3>Puzzle rating</h3>${pr.length?line(pr.slice(-60),800,1200,'last '+Math.min(pr.length,60)+' puzzles'):'<p class="mute">Solve some puzzles to start your curve.</p>'}`;
 const th=Object.entries(ST.th||{}).filter(([k,a])=>a[1]>=4&&X.TACTICS.some(t=>t[0]===k)).map(([k,a])=>[k,a[0]/a[1],a[1]]).sort((a,b)=>a[1]-b[1]).slice(0,5);
 if(th.length)h+=`<h3>Weakest puzzle themes</h3>`+th.map(([k,r,t])=>`<button class="km" data-th="${esc(k)}"><span style="flex:1"><b>${esc(X.TACTICS.find(x=>x[0]===k)[1])}</b> <span class="mute">${Math.round(r*100)}% of ${t}</span></span><span class="mute">Practise ›</span></button>`).join('');
 const pg=ST.pgames||[];if(pg.length){const w=pg.filter(g=>(g.res==='1-0')===(g.me==='w')&&g.res!=='1/2-1/2').length;h+=`<p class="mute" style="margin-top:12px">Against Stockfish: ${pg.length} games, ${w} won. Highest level beaten: ${Math.max(0,...pg.filter(g=>g.res!=='1/2-1/2'&&(g.res==='1-0')===(g.me==='w')).map(g=>g.lv))||'none yet'}.</p>`}
 h+=`</div><div class="card"><h2>Quick trainers</h2><div class="gl">
  <button class="gc o2" data-q="coord"><b>Board coordinates</b><span>Tap the named square, 30 seconds. Best: ${ST.best_coord||0}</span></button>
  <button class="gc o2" data-q="cc"><b>Find all checks and captures</b><span>The habit that stops blunders: before each move, see every forcing move.</span></button>
  <button class="gc o2" data-q="blind"><b>Blindfold visualisation</b><span>Read a few moves without a board, then say what stands on a square. Best: ${ST.best_blind||0}</span></button></div></div>
  <div class="card"><h2>Your games</h2><p class="mute">${X.games.size} saved.</p><button class="sec" id="toGames">Open the list</button></div>`;
 $('#prMain').innerHTML=h;requestAnimationFrame(drawFigs);$('#toGames').onclick=()=>location.hash='games'}
$('#prMain').onclick=e=>{const p=e.target.closest('[data-p]'),q=e.target.closest('[data-q]'),t=e.target.closest('[data-th]');
 if(p){const its=[()=>location.hash='puzzles',()=>X.openDrill(),null,()=>X.puzzleMine()];const d=D();const les=X.nextLesson(),eg=X.nextEndgame();
  if(+p.dataset.p===2){if(les&&(d.eg||0)>0)X.openLesson(les.id);else X.openEndgame(eg.id)}else its[+p.dataset.p]()}
 if(t)X.puzzleTheme(t.dataset.th);if(q)({coord,cc,blind})[q.dataset.q]()};
function open(t){$('#prMain').hidden=true;$('#prTr').hidden=false;$('#trT').textContent=t;$('#trB').innerHTML='';cg.setAutoShapes([]);requestAnimationFrame(()=>cg.redrawAll());window.scrollTo(0,0)}
const SQ=[...'abcdefgh'].flatMap(f=>[1,2,3,4,5,6,7,8].map(r=>f+r));
function coord(){open('Board coordinates');const o=Math.random()<.5?'white':'black';cg.set({fen:'8/8/8/8/8/8/8/8 w - - 0 1',orientation:o,coordinates:false,movable:{dests:new Map()},selectable:{enabled:true}});
 let score=0,left=30,target=SQ[Math.floor(Math.random()*64)];const show=()=>$('#trS').innerHTML=`<div class="t">Tap <span style="font-size:28px">${target}</span></div><div class="s">${left}s left · score ${score} · board seen from ${o}</div>`;
 tr={timer:setInterval(()=>{left--;if(left<=0){clearInterval(tr.timer);tr.sel=null;if(score>(ST.best_coord||0)){ST.best_coord=score;save()}$('#trS').innerHTML=`<div class="t">Time! Score ${score}</div><div class="s">Best ${ST.best_coord}.</div><div class="row"><button class="pri" id="trAgain">Again</button></div>`;$('#trAgain').onclick=coord;cg.set({coordinates:true})}else show()},1000),
  sel(k){if(k===target){score++;cg.setAutoShapes([{orig:k,brush:'green'}])}else cg.setAutoShapes([{orig:k,brush:'red'},{orig:target,brush:'green'}]);target=SQ[Math.floor(Math.random()*64)];show();setTimeout(()=>cg.selectSquare(null),10)}};show()}
async function cc(){open('Checks and captures');const r=await fetch('puzzles.json');const P=await r.json();const p=P[Math.floor(Math.random()*P.length)];const c=new Chess(p[1]);X.uciMove(c,p[2].split(' ')[0]);const fen=c.fen();
 const all=c.moves({verbose:true}).filter(m=>m.captured||m.san.includes('+')||m.san.includes('#'));const found=new Set();
 cg.set({fen,orientation:c.turn()==='w'?'white':'black',coordinates:true,turnColor:c.turn()==='w'?'white':'black',movable:{color:c.turn()==='w'?'white':'black',dests:X.dests(fen)}});
 const show=()=>{$('#trS').innerHTML=`<div class="t">Play every check and capture for ${c.turn()==='w'?'White':'Black'}</div><div class="s">Found ${found.size}. Make each one on the board; the piece jumps back.</div>`;$('#trB').innerHTML=`<div class="var big">${[...found].map(s=>`<span class="mv">${esc(s)}</span>`).join('')}</div><div class="row"><button class="pri" id="ccDone">I found them all</button></div>`;$('#ccDone').onclick=fin};
 const fin=()=>{const miss=all.filter(m=>!found.has(m.san));$('#trS').innerHTML=`<div class="t">${miss.length?X.ib('inaccuracy')+' You missed '+miss.length:X.ib('best')+' All '+all.length+' found!'}</div><div class="s">${miss.length?'Missed: '+esc(miss.map(m=>m.san).join(', ')):'Great board vision.'}</div><div class="row"><button class="pri" id="ccAgain">Another position</button></div>`;cg.setAutoShapes(miss.map(m=>({orig:m.from,dest:m.to,brush:'red'})));$('#ccAgain').onclick=cc;tr.move=null};
 tr={move(f,t){const m=all.find(x=>x.from===f&&x.to===t);if(m){found.add(m.san)}else{$('#trS').querySelector('.s').textContent='That move is neither a check nor a capture.'}cg.set({fen,movable:{dests:X.dests(fen)}});if(m)show()}};show()}
async function blind(){open('Blindfold visualisation');const L=await X.lines();let score=0;
 function round(){const pool=L.filter(l=>l[2].split(' ').length>=4+Math.min(score,6));const l=pool[Math.floor(Math.random()*pool.length)];const mv=l[2].split(' ').slice(0,4+Math.min(score,6));const c=new Chess();for(const m of mv)c.move(m);
  const occ=SQ.filter(s=>c.get(s));const moved=c.history({verbose:true}).map(m=>m.to);const ask=Math.random()<.7?moved[Math.floor(Math.random()*moved.length)]:SQ[Math.floor(Math.random()*64)];const p=c.get(ask);
  const name=p=>p?(p.color==='w'?'White ':'Black ')+{p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'}[p.type]:'Empty';const right=name(p);
  const opts=new Set([right]);const all=['Empty',...['White','Black'].flatMap(c=>['pawn','knight','bishop','rook','queen','king'].map(t=>c+' '+t))];while(opts.size<4)opts.add(all[Math.floor(Math.random()*all.length)]);
  cg.set({fen:'8/8/8/8/8/8/8/8 w - - 0 1',orientation:'white',movable:{dests:new Map()}});
  $('#trS').innerHTML=`<div class="t">From the starting position: ${esc(X.numbered(new Chess().fen(),mv))}</div><div class="s">Picture it, without a board. What stands on <b>${ask}</b> now?</div>`;
  $('#trB').innerHTML=`<div class="gl two">${[...opts].sort(()=>Math.random()-.5).map(o=>`<button class="sec" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  $('#trB').onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;const ok=b.dataset.o===right;cg.set({fen:c.fen()});cg.setAutoShapes([{orig:ask,brush:ok?'green':'red'}]);
   if(ok){score++;if(score>(ST.best_blind||0)){ST.best_blind=score;save()}}
   $('#trS').innerHTML=`<div class="t">${ok?X.ib('best')+' Right!':X.ib('mistake')+' It was: '+esc(right)}</div><div class="s">${ok?`Score ${score}. Next round has more moves.`:`Final score ${score}. Best ${ST.best_blind||0}.`}</div>`;$('#trB').innerHTML=`<div class="row"><button class="pri" id="bNext">${ok?'Next':'Start again'}</button></div>`;$('#bNext').onclick=()=>{if(!ok)score=0;round()}}}
 tr={};round()}
X.onShow.progress=()=>{if(!tr)render();else cg.redrawAll()};
render();
}
