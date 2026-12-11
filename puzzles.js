// Puzzles: rated Lichess puzzles by theme, and your own mistakes with spaced repetition.
export function initPuzzles(X){
const {$,$$,esc,Chess,eng,ST,save}=X;
const THEMES=[['','All themes'],...X.TACTICS.map(t=>[t[0],t[1]]),['opening','Opening'],['middlegame','Middlegame'],['short','Short (2 moves)'],['long','Long (3+ moves)'],['crushing','Win big'],['equality','Save the draw']];
let DATA=null,mode='rated',theme='',pz=null,cg;
ST.pr=ST.pr||900;ST.prh=ST.prh||[];ST.tried=ST.tried||{};ST.th=ST.th||{};ST.mist=ST.mist||{};ST.streak=ST.streak||0;
const root=$('#zv');
root.innerHTML=`<div class="seg flat" id="zMode"><button data-m="rated">Rated</button><button data-m="mine">Your mistakes</button></div>
 <div class="ztop"><div><span class="mute">Puzzle rating</span> <b id="zR"></b> <span id="zD" class="mute"></span></div><select id="zTheme" aria-label="Theme">${THEMES.map(t=>`<option value="${t[0]}">${esc(t[1])}</option>`).join('')}</select></div>
 <div class="bd"><div id="zboard"></div></div>
 <div class="verdict" id="zStat"><div class="t">Loading puzzles…</div></div>
 <div class="nav n4"><button id="zHint">Hint</button><button id="zSol">Solution</button><button id="zRetry">Retry</button><button id="zNext" class="pri">Next ▶</button></div>`;
cg=X.makeBoard($('#zboard'),{events:{after:onMove}});
const today=()=>X.today();
function head(){$('#zR').textContent=Math.round(ST.pr);$('#zD').textContent=ST.streak>1?`· streak ${ST.streak}`:'';$$('#zMode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));$('#zTheme').hidden=mode!=='rated';$('#zTheme').value=theme}
$('#zMode').onclick=e=>{const b=e.target.closest('button');if(b){mode=b.dataset.m;head();next()}};
$('#zTheme').onchange=e=>{theme=e.target.value;next()};
X.puzzleTheme=t=>{mode='rated';theme=t;head();location.hash='puzzles';next()};
async function load(){if(DATA)return DATA;const r=await fetch('puzzles.json');DATA=await r.json();return DATA}
function pick(){const tried=ST.tried;let lo=ST.pr-120,hi=ST.pr+120,pool=[];
 for(let k=0;k<6&&pool.length<5;k++){pool=DATA.filter(p=>p[3]>=lo&&p[3]<=hi&&!(p[0] in tried)&&(!theme||(' '+p[4]+' ').includes(' '+theme+' ')));lo-=150;hi+=150}
 if(!pool.length)pool=DATA.filter(p=>!theme||(' '+p[4]+' ').includes(' '+theme+' '));return pool[Math.floor(Math.random()*pool.length)]}
function mistakes(){const out=[];for(const g of X.games.values()){if(!g.me||!g.ev)continue;let p;try{p=X.parsePgn(g.pgn)}catch{continue}
 p.plies.forEach((m,i)=>{const side=m.color;if(side!==g.me)return;const A=g.ev[i],B=g.ev[i+1];if(!A||!B||!A.b||A.b===m.lan)return;
  const l=(X.forSide(X.winW(A),side)-X.forSide(X.winW(B),side))/100;if(l>=0.1){const key=g.id+':'+i;out.push({key,fen:m.before,best:A.b,played:m.lan,san:m.san,loss:l,ev:A,name:(p.h.White||'')+' – '+(p.h.Black||'')})}})}
 const now=Date.now();return out.map(m=>({...m,st:ST.mist[m.key]||{box:0,due:0}})).filter(m=>m.st.due<=now).sort((a,b)=>a.st.due-b.st.due||b.loss-a.loss)}
async function next(){head();cg.setAutoShapes([]);
 if(mode==='mine'){const list=mistakes();if(!list.length){pz=null;cg.set({fen:'8/8/8/8/8/8/8/8 w - - 0 1',movable:{dests:new Map()}});$('#zStat').innerHTML=`<div class="t">Nothing to review right now.</div><div class="s">Every mistake and blunder from your reviewed games becomes a puzzle here, and comes back after 1, 3, 7 and 21 days until you know it. Set your username in Settings so the app knows which side you played.</div>`;return}
  const m=list[0];pz={mine:m,fen:m.fen,sol:[m.best],k:0,failed:false,done:false};cg.set({fen:m.fen,orientation:m.fen.split(' ')[1]==='w'?'white':'black',lastMove:[]});setMov();
  $('#zStat').innerHTML=`<div class="t">Find a better move than ${esc(m.san)}</div><div class="s">From ${esc(m.name)}. You lost ${Math.round(m.loss*100)}% of your winning chances here. ${list.length-1} more due.</div>`;return}
 await load();const p=pick();if(!p)return;const c=new Chess(p[1]);const sol=p[2].split(' ');
 pz={p,c,sol,k:1,failed:false,done:false,fen:p[1]};const me=c.turn()==='w'?'black':'white';
 cg.set({fen:p[1],orientation:me,lastMove:[],movable:{dests:new Map()}});
 $('#zStat').innerHTML=`<div class="t">${me==='white'?'White':'Black'} to play</div><div class="s">Puzzle rated ${p[3]}. Watch your opponent's move first.</div>`;
 setTimeout(()=>{if(pz&&pz.p===p){X.uciMove(c,sol[0]);cg.move(sol[0].slice(0,2),sol[0].slice(2,4));pz.fen=c.fen();setMov()}},700)}
function setMov(){const c=new Chess(pz.fen);const t=c.turn()==='w'?'white':'black';cg.set({fen:pz.fen,turnColor:t,check:c.inCheck(),movable:{color:t,dests:pz.done?new Map():X.dests(pz.fen)}})}
function rate(win){if(!pz||!pz.p||pz.rated)return;pz.rated=true;const R=pz.p[3];const E=1/(1+10**((R-ST.pr)/400));const n=Object.keys(ST.tried).length;const K=n<20?48:28;
 ST.pr=Math.max(400,ST.pr+K*((win?1:0)-E));ST.tried[pz.p[0]]=win?1:0;ST.prh.push([Date.now(),Math.round(ST.pr)]);ST.prh=ST.prh.slice(-400);ST.streak=win?ST.streak+1:0;
 for(const t of pz.p[4].split(' ')){const a=ST.th[t]||[0,0];a[1]++;if(win)a[0]++;ST.th[t]=a}X.bump('pz');save();head()}
async function onMove(from,to){if(!pz||pz.done)return;const c=new Chess(pz.fen);const p=c.get(from);let m;try{m=c.move({from,to,promotion:p&&p.type==='p'&&(to[1]==='8'||to[1]==='1')?'q':undefined})}catch{setMov();return}
 if(pz.mine){const mm=pz.mine;pz.fen=c.fen();pz.done=true;setMov();let ok=m.lan===mm.best,note='';
  if(!ok){$('#zStat').innerHTML=`<div class="t">Checking ${esc(m.san)}…</div>`;const r=await eng.run(c.fen(),{urgent:true,depth:13,mpv:1});const e=X.norm(r,c.fen());if(e){const side=mm.fen.split(' ')[1];const l=(X.forSide(X.winW(mm.ev),side)-X.forSide(X.winW(e),side))/100;if(l<=0.05){ok=true;note=' Not the engine\'s first choice, but just as good.'}}}
  const st=ST.mist[mm.key]||{box:0};st.box=ok?Math.min(st.box+1,4):0;st.due=Date.now()+[0.5,1,3,7,21][st.box]*864e5;ST.mist[mm.key]=st;X.bump('mist');save();
  const bs=X.pvSan(mm.fen,mm.ev.pv,5);
  $('#zStat').innerHTML=ok?`<div class="t">${X.ib('best')} Correct!${esc(note)}</div><div class="s">Best line: ${esc(X.numbered(mm.fen,bs))}. Back in ${[0.5,1,3,7,21][st.box]>=1?[0.5,1,3,7,21][st.box]+' days':'a few hours'}.</div>`:`<div class="t">${X.ib('mistake')} Not quite.</div><div class="s">The best move was ${esc(bs[0]||'')}: ${esc(X.numbered(mm.fen,bs))}. This one comes back soon.</div>`;
  if(!ok)cg.setAutoShapes([{orig:mm.best.slice(0,2),dest:mm.best.slice(2,4),brush:'green'}]);return}
 const want=pz.sol[pz.k];if(m.lan===want||c.isCheckmate()){pz.fen=c.fen();pz.k++;
  if(pz.k>=pz.sol.length||c.isCheckmate()){pz.done=true;setMov();rate(!pz.failed);$('#zStat').innerHTML=`<div class="t">${X.ib(pz.failed?'good':'best')} ${pz.failed?'Solved, with help.':'Solved!'}</div><div class="s">Themes: ${esc(pz.p[4].split(' ').join(', '))}. Rating ${Math.round(ST.pr)}.</div>`;return}
  setMov();$('#zStat').innerHTML=`<div class="t">${X.ib('best')} Good, keep going.</div>`;
  setTimeout(()=>{const r=pz.sol[pz.k];X.uciMove(c,r);pz.fen=c.fen();pz.k++;cg.move(r.slice(0,2),r.slice(2,4));setMov()},450)}
 else{pz.failed=true;rate(false);$('#zStat').innerHTML=`<div class="t">${X.ib('mistake')} ${esc(m.san)} is not it.</div><div class="s">Try again, ask for a hint, or see the solution.</div>`;setTimeout(()=>{setMov()},350)}}
$('#zNext').onclick=()=>next();
$('#zRetry').onclick=()=>{if(!pz)return;if(pz.mine){pz.done=false;pz.fen=pz.mine.fen;cg.setAutoShapes([]);setMov();return}const p=pz.p;const c=new Chess(p[1]);X.uciMove(c,pz.sol[0]);pz.c=c;pz.k=1;pz.fen=c.fen();pz.done=false;cg.setAutoShapes([]);setMov()};
$('#zHint').onclick=()=>{if(!pz||pz.done)return;const u=pz.mine?pz.mine.best:pz.sol[pz.k];if(!pz.mine){pz.failed=true;rate(false)}cg.setAutoShapes([{orig:u.slice(0,2),brush:'green'}])};
$('#zSol').onclick=()=>{if(!pz||pz.done)return;if(pz.mine){const u=pz.mine.best;cg.setAutoShapes([{orig:u.slice(0,2),dest:u.slice(2,4),brush:'green'}]);return}
 pz.failed=true;rate(false);pz.done=true;const c=new Chess(pz.fen);const rest=pz.sol.slice(pz.k);let i=0;(function step(){if(i>=rest.length){$('#zStat').innerHTML=`<div class="t">Solution shown</div><div class="s">Themes: ${esc(pz.p[4].split(' ').join(', '))}.</div>`;return}const u=rest[i++];X.uciMove(c,u);cg.move(u.slice(0,2),u.slice(2,4));setTimeout(step,650)})()};
X.onShow.puzzles=()=>{cg.redrawAll();if(!pz)next()};
head();
}
