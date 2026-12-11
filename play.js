// Play against Stockfish: levels, styles, random colour, clocks, then straight to Review.
export function initPlay(X){
const {$,$$,esc,Chess,eng,ST,save}=X;
const LV=[
 {r:'about 400',d:1,mpv:5,win:450,rnd:.32},{r:'about 600',d:2,mpv:5,win:320,rnd:.2},{r:'about 800',d:3,mpv:5,win:220,rnd:.11},
 {r:'about 1000',d:4,mpv:4,win:150,rnd:.05},{r:'about 1200',d:6,mpv:4,win:95,rnd:.02},{r:'about 1400',d:8,mpv:3,win:60,rnd:0},
 {r:'about 1700',d:10,mpv:3,win:35,rnd:0},{r:'about 2000',d:12,mpv:2,win:18,rnd:0},{r:'about 2400',d:16,mpv:1,win:0,rnd:0},{r:'full strength',d:22,mpv:1,win:0,rnd:0,ms:2500}];
const STY={balanced:'Balanced',aggressive:'Aggressive',solid:'Solid'};
const TC={none:['No clock',0,0],r10:['10 + 5',600,5],r15:['15 + 10',900,10],b3:['3 + 2',180,2],b5:['5 + 0',300,0]};
const P=Object.assign({lv:2,sty:'balanced',col:'random',tc:'none'},ST.play||{});
const root=$('#pv');
root.innerHTML=`<div id="pSet" class="card"><h2>Play against Stockfish</h2>
 <span class="lbl">Strength: <b id="lvL"></b></span><input type="range" id="lvR" min="1" max="10" step="1" aria-label="Strength">
 <span class="lbl">Style</span><div class="toggle" id="styT">${Object.entries(STY).map(([k,v])=>`<button data-k="${k}">${v}</button>`).join('')}</div>
 <span class="lbl">Your colour</span><div class="toggle" id="colT"><button data-k="random">Random</button><button data-k="w">White</button><button data-k="b">Black</button></div>
 <span class="lbl">Clock</span><div class="toggle wrap" id="tcT">${Object.entries(TC).map(([k,v])=>`<button data-k="${k}">${v[0]}</button>`).join('')}</div>
 <p class="mute" id="fromNote"></p>
 <div class="row"><button class="pri" id="pStart">Start a game</button></div>
 <p class="mute">Stockfish runs on your device, so playing costs nothing. Every finished game opens in Review.</p></div>
<div id="pGame" hidden>
 <div class="plr" id="ppTop"></div><div class="bd"><div id="pboard"></div></div><div class="plr" id="ppBot"></div>
 <div class="verdict" id="pStat"></div>
 <div class="nav n4"><button id="pHint">Hint</button><button id="pUndo">Undo</button><button id="pResign">Resign</button><button id="pFlip" aria-label="Flip board">⇅</button></div>
</div>`;
let cg=X.makeBoard($('#pboard'),{events:{after:onUser}});
let g=null,fromFen=null,tick=0;
function rset(){$('#lvR').value=P.lv;$('#lvL').textContent=`level ${P.lv}, ${LV[P.lv-1].r}`;
 for(const [id,k] of [['#styT','sty'],['#colT','col'],['#tcT','tc']])$$(id+' button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===P[k]));
 $('#fromNote').textContent=fromFen?'Starting from the position you picked in Review.':''}
$('#lvR').oninput=e=>{P.lv=+e.target.value;rset()};
for(const [id,k] of [['#styT','sty'],['#colT','col'],['#tcT','tc']])$(id).onclick=e=>{const b=e.target.closest('button');if(b){P[k]=b.dataset.k;rset()}};
rset();
X.playFrom=fen=>{fromFen=fen;P.col=new Chess(fen).turn();$('#pGame').hidden=true;$('#pSet').hidden=false;rset();location.hash='play'};
$('#pStart').onclick=()=>{ST.play={...P};save();start()};
function start(){const col=P.col==='random'?(Math.random()<.5?'w':'b'):P.col;const c=new Chess(fromFen||undefined);
 const [,base,inc]=TC[P.tc];g={c,me:col,lv:P.lv,sty:P.sty,base,inc,clk:{w:base,b:base},clks:[],start:fromFen,over:null,hints:0,t0:Date.now(),last:performance.now()};fromFen=null;
 $('#pSet').hidden=true;$('#pGame').hidden=false;cg.set({orientation:col==='w'?'white':'black'});sync();cg.redrawAll();
 clearInterval(tick);if(base)tick=setInterval(clock,200);
 if(c.turn()!==col)botMove()}
function clock(){if(!g||g.over)return;const now=performance.now();const s=g.c.turn();g.clk[s]-=(now-g.last)/1000;g.last=now;
 if(g.clk[s]<=0){g.clk[s]=0;end(s===g.me?'You ran out of time.':'Stockfish ran out of time.',s===g.me?(g.me==='w'?'0-1':'1-0'):(g.me==='w'?'1-0':'0-1'))}players()}
const ft=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function players(){if(!g)return;const top=g.me==='w'?'b':'w';const row=s=>`<span class="dot" style="background:${s==='w'?'#f4f1ea':'#2d2621'}"></span><span class="nm">${s===g.me?'You':`Stockfish level ${g.lv} <span class="mute">${esc(STY[g.sty].toLowerCase())}</span>`}</span>${g.base?`<span class="clk${g.c.turn()===s&&!g.over?' on':''}">${ft(g.clk[s])}</span>`:''}`;
 const flip=cg.state.orientation!==(g.me==='w'?'white':'black');$('#ppTop').innerHTML=row(flip?g.me:top);$('#ppBot').innerHTML=row(flip?top:g.me)}
function sync(){const c=g.c;const turn=c.turn()==='w'?'white':'black';const h=c.history({verbose:true});const lm=h.length?h[h.length-1]:null;
 cg.set({fen:c.fen(),turnColor:turn,lastMove:lm?[lm.from,lm.to]:[],check:c.inCheck(),movable:{color:g.over?undefined:(c.turn()===g.me?turn:undefined),dests:g.over||c.turn()!==g.me?new Map():X.dests(c.fen())}});cg.setAutoShapes([]);players();
 if(!g.over)$('#pStat').innerHTML=c.turn()===g.me?`<div class="t">Your move</div><div class="s">${h.length?esc('Stockfish played '+lm.san+'.'):'You have White. Good luck.'}</div>`:`<div class="t">Stockfish is thinking…</div>`}
function stamp(){const s=g.c.turn()==='w'?'b':'w';if(g.base){g.clk[s]+=g.inc;g.clks.push(g.clk[s])}g.last=performance.now()}
function onUser(from,to){if(!g||g.over)return;const c=g.c;const p=c.get(from);let m;try{m=c.move({from,to,promotion:p&&p.type==='p'&&(to[1]==='8'||to[1]==='1')?'q':undefined})}catch{sync();return}
 stamp();sync();if(!checkEnd())botMove()}
function material(c,side){const V={p:1,n:3,b:3,r:5,q:9,k:0};let s=0;for(const r of c.board())for(const p of r)if(p)s+=(p.color===side?1:-1)*V[p.type];return s}
function styleBonus(c,uci){if(g.sty==='balanced')return 0;const t=new Chess(c.fen());const m=X.uciMove(t,uci);if(!m)return 0;let b=0;
 if(g.sty==='aggressive'){if(t.inCheck())b+=60;if(m.captured)b+=25;const ek=t.board().flat().find(p=>p&&p.type==='k'&&p.color!==m.color);if(ek){const d=Math.max(Math.abs(m.to.charCodeAt(0)-ek.square.charCodeAt(0)),Math.abs(+m.to[1]-+ek.square[1]));if(d<=3&&m.piece!=='k')b+=25}if(m.piece==='p'&&'fgh'.includes(m.to[0]))b+=10}
 else{if(m.san.startsWith('O-'))b+=60;if(m.captured&&material(t,m.color)>=material(c,m.color))b+=20;if(m.piece==='p'&&'fgh'.includes(m.from[0])&&!m.captured)b-=40;if(m.piece==='q'&&c.history().length<16)b-=40}
 return b}
async function botMove(){const my=g;const c=g.c;const L=LV[g.lv-1];const t0=performance.now();
 const lines=await eng.run(c.fen(),{urgent:true,mpv:L.mpv,depth:L.d,ms:L.ms||Math.max(300,L.d*120)});if(my!==g||g.over)return;
 let uci=null;const legal=c.moves({verbose:true});
 if(lines&&lines.length){const sc=ln=>ln.mate!=null?(ln.mate>0?100000-ln.mate:-100000-ln.mate):ln.cp;const best=sc(lines[0]);
  if(lines[0].mate!=null&&lines[0].mate>0&&lines[0].mate<=(g.lv>=3?1:0)+ (g.lv>=6?2:0))uci=lines[0].pv[0];
  else if(Math.random()<L.rnd){const caps=legal.filter(m=>m.captured);const pool=Math.random()<.5&&caps.length?caps:legal;const m=pool[Math.floor(Math.random()*pool.length)];uci=m.lan}
  else{const cand=lines.filter(ln=>ln&&best-sc(ln)<=L.win).map(ln=>({u:ln.pv[0],s:sc(ln)+styleBonus(c,ln.pv[0])}));
   const top=Math.max(...cand.map(x=>x.s));const T=Math.max(8,L.win/3);const w=cand.map(x=>Math.exp((x.s-top)/T));let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<cand.length;i++){r-=w[i];if(r<=0){uci=cand[i].u;break}}uci=uci||cand[0].u}}
 else uci=legal[Math.floor(Math.random()*legal.length)].lan;
 const wait=Math.max(0,(g.lv<=4?500+Math.random()*900:250)-(performance.now()-t0));setTimeout(()=>{if(my!==g||g.over)return;X.uciMove(c,uci);stamp();sync();checkEnd()},wait)}
function checkEnd(){const c=g.c;if(!c.isGameOver())return false;
 if(c.isCheckmate()){const loser=c.turn();end(loser===g.me?'Checkmate. Stockfish wins.':'Checkmate. You win!',loser==='w'?'0-1':'1-0')}
 else end(c.isStalemate()?'Stalemate.':c.isThreefoldRepetition()?'Draw by repetition.':c.isInsufficientMaterial()?'Draw: not enough material.':'Draw by the 50-move rule.','1/2-1/2');return true}
function pgn(){const c=new Chess(g.start||undefined);const h=g.c.history();let i=0;const d=new Date();
 c.setHeader('Event','Practice game');c.setHeader('Site','Chess Debision');c.setHeader('Date',`${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`);
 c.setHeader('White',g.me==='w'?'You':'Stockfish level '+g.lv);c.setHeader('Black',g.me==='b'?'You':'Stockfish level '+g.lv);c.setHeader('Result',g.over.res);if(g.base)c.setHeader('TimeControl',g.base+'+'+g.inc);
 for(const s of h){c.move(s);if(g.base){const t=Math.max(0,Math.round(g.clks[i]||0));c.setComment(`[%clk ${Math.floor(t/3600)}:${String(Math.floor(t%3600/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}]`)}i++}
 return c.pgn()}
function end(msg,res){g.over={msg,res};clearInterval(tick);sync();X.bump('games');
 const n=g.c.history().length;ST.pgames=(ST.pgames||[]).concat([{d:Date.now(),lv:g.lv,me:g.me,res}]).slice(-200);save();
 $('#pStat').innerHTML=`<div class="t">${esc(msg)}</div><div class="s">${n} moves.</div><div class="row"><button class="pri" id="pRev">Review this game</button><button class="sec" id="pAgain">New game</button></div>`;
 $('#pRev').onclick=()=>{if(n)X.openPgn(pgn())};$('#pAgain').onclick=()=>{$('#pGame').hidden=true;$('#pSet').hidden=false}}
$('#pResign').onclick=()=>{if(g&&!g.over)end('You resigned.',g.me==='w'?'0-1':'1-0')};
$('#pUndo').onclick=()=>{if(!g||g.over)return;const c=g.c;if(c.turn()!==g.me)return;c.undo();c.undo();g.clks.splice(-2);sync()};
$('#pFlip').onclick=()=>{cg.toggleOrientation();players()};
$('#pHint').onclick=async()=>{if(!g||g.over||g.c.turn()!==g.me)return;g.hints++;$('#pHint').disabled=true;const r=await eng.run(g.c.fen(),{urgent:true,mpv:1,depth:14});$('#pHint').disabled=false;
 if(r&&r[0]&&g&&g.c.turn()===g.me){const u=r[0].pv[0];cg.setAutoShapes([{orig:u.slice(0,2),dest:u.slice(2,4),brush:'blue'}])}};
X.onShow.play=()=>cg.redrawAll();
}
