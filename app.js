import {Chess} from './chess.js';
import {Chessground} from './chessground.js';
import {initPlay} from './play.js';
import {initPuzzles} from './puzzles.js';
import {initLearn} from './learn.js';
import {initProgress} from './progress.js';
{
const SAMPLE="[Event \"Live Chess\"]\n[Site \"Sample\"]\n[Date \"2026.12.10\"]\n[White \"You\"]\n[Black \"Opponent\"]\n[Result \"0-1\"]\n[TimeControl \"600+5\"]\n[Termination \"Opponent won by resignation\"]\n\n1. e4 {[%clk 0:10:03]} e5 {[%clk 0:10:04]} 2. Nf3 {[%clk 0:10:05]} Nc6 {[%clk 0:10:07]} 3. Bc4 {[%clk 0:10:06]} Nf6 {[%clk 0:10:06]} 4. Ng5 {[%clk 0:10:06]} d5 {[%clk 0:10:02]} 5. exd5 {[%clk 0:10:08]} Nxd5 {[%clk 0:09:59]} 6. Nxf7 {[%clk 0:10:01]} Kxf7 {[%clk 0:09:44]} 7. Qf3+ {[%clk 0:10:00]} Ke6 {[%clk 0:09:34]} 8. Nc3 {[%clk 0:09:57]} Nb4 {[%clk 0:09:17]} 9. a3 {[%clk 0:09:48]} Nxc2+ {[%clk 0:09:12]} 10. Kd1 {[%clk 0:09:44]} Nxa1 {[%clk 0:09:11]} 11. Nxd5 {[%clk 0:09:24]} Kd6 {[%clk 0:08:45]} 12. d4 {[%clk 0:09:18]} c6 {[%clk 0:08:32]} 13. dxe5+ {[%clk 0:08:43]} Kc5 {[%clk 0:08:25]} 14. Be3+ {[%clk 0:08:32]} Kxc4 {[%clk 0:08:21]} 15. Qe2+ {[%clk 0:08:16]} Kxd5 {[%clk 0:08:13]} 16. Qd3+ {[%clk 0:08:14]} Ke6 {[%clk 0:08:08]} 17. Kc1 {[%clk 0:07:31]} Kf7 {[%clk 0:07:54]} 18. Qf5+ {[%clk 0:07:25]} Ke8 {[%clk 0:07:51]} 19. e6 {[%clk 0:07:00]} Qf6 {[%clk 0:07:30]} 20. Qxf6 {[%clk 0:06:50]} gxf6 {[%clk 0:07:26]} 21. e7 {[%clk 0:06:33]} Bxe7 {[%clk 0:07:17]} 22. Bh6 {[%clk 0:06:03]} Bf5 {[%clk 0:07:04]} 23. Re1 {[%clk 0:05:56]} Kd7 {[%clk 0:06:49]} 24. Bf4 {[%clk 0:05:00]} Rhe8 {[%clk 0:06:37]} 25. Kd2 {[%clk 0:04:56]} Bd6 {[%clk 0:06:28]} 26. Rxe8 {[%clk 0:04:51]} Rxe8 {[%clk 0:06:22]} 27. Bxd6 {[%clk 0:04:48]} Kxd6 {[%clk 0:06:18]} 28. f3 {[%clk 0:04:40]} Re2+ {[%clk 0:06:01]} 29. Kc3 {[%clk 0:04:38]} Rxg2 {[%clk 0:05:50]} 30. h4 {[%clk 0:04:31]} Rg3 {[%clk 0:05:46]} 31. Kd4 {[%clk 0:04:16]} Rxf3 {[%clk 0:05:40]} 32. h5 {[%clk 0:04:13]} Rh3 {[%clk 0:05:38]} 33. b4 {[%clk 0:04:03]} Rxh5 {[%clk 0:05:37]} 34. a4 {[%clk 0:03:59]} Rh4+ {[%clk 0:05:34]} 35. Kc3 {[%clk 0:03:58]} Ke5 {[%clk 0:05:32]} 36. b5 {[%clk 0:03:58]} cxb5 {[%clk 0:05:28]} 37. axb5 {[%clk 0:03:51]} Rb4 {[%clk 0:05:25]} 38. Kxb4 {[%clk 0:03:50]} Kd4 {[%clk 0:05:23]} 39. b6 {[%clk 0:03:51]} axb6 {[%clk 0:05:22]} 40. Kb5 {[%clk 0:03:51]} Kc3 {[%clk 0:05:19]} 41. Kxb6 {[%clk 0:03:50]} Nb3 {[%clk 0:05:20]} 42. Kxb7 {[%clk 0:03:52]} 0-1";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};

/* ---------- move grades ---------- */
const K={brilliant:['Brilliant','!!'],great:['Great','!'],best:['Best','★'],excellent:['Excellent','✓'],good:['Good','✓'],book:['Book','B'],inaccuracy:['Inaccuracy','?!'],mistake:['Mistake','?'],miss:['Miss','✗'],blunder:['Blunder','??']};
const ORDER=['brilliant','great','best','excellent','good','book','inaccuracy','miss','mistake','blunder'];
const col=k=>`var(--c-${k})`;
const ib=(k,cls='ib')=>k?`<span class="${cls}" style="background:${col(k)}" title="${K[k][0]}">${K[k][1]}</span>`:'';
const SENT={brilliant:'is brilliant: a strong sacrifice.',great:'is a great move: the only one that keeps your position.',best:'is the best move.',excellent:'is excellent.',good:'is good.',book:'is a book move.',inaccuracy:'is an inaccuracy.',mistake:'is a mistake.',miss:'is a miss: your opponent had just erred and this lets them off.',blunder:'is a blunder.'};

/* ---------- settings ---------- */
const DEPTHS=[{d:12,ms:900,n:'Fast: about 1 second a move. Good for a quick look.'},{d:15,ms:2500,n:'Balanced: a 40-move game takes about 2 minutes on a phone.'},{d:18,ms:6000,n:'Deep: most accurate, several minutes per game.'}];
let S=Object.assign({depth:1,user:''},LS.get('cd.settings',{}));
const saveS=()=>LS.set('cd.settings',S);

/* ---------- engine ---------- */
class Engine{
 constructor(){this.q=[];this.cur=null;this.ok=false;this.dead=false;
  try{this.w=new Worker('sf.js')}catch(e){setTimeout(()=>this.fail(),0);return}
  this.w.onerror=()=>this.fail();
  this.w.onmessage=e=>this.line(String(e.data));
  this.w.postMessage('uci');
  this.t=setTimeout(()=>{if(!this.ok)this.fail()},30000);}
 fail(){if(this.ok||this.dead)return;this.dead=true;for(const j of this.q)j.res(null);this.q=[];engineFailed()}
 line(l){
  if(l==='uciok'){this.w.postMessage('setoption name MultiPV value 2');this.w.postMessage('setoption name Hash value 32');this.w.postMessage('isready');return}
  if(l==='readyok'){if(!this.ok){this.ok=true;clearTimeout(this.t);engineReady()}this.next();return}
  const j=this.cur;if(!j)return;
  if(l.startsWith('info ')&&l.includes(' pv ')&&!l.includes('bound')){
   const t=l.split(' ');const g=k=>{const i=t.indexOf(k);return i<0?null:t[i+1]};
   const mpv=+(g('multipv')||1),i=t.indexOf('score');
   const ln={d:+g('depth'),pv:t.slice(t.indexOf('pv')+1)};
   if(t[i+1]==='cp')ln.cp=+t[i+2];else ln.mate=+t[i+2];
   j.lines[mpv-1]=ln;
  }else if(l.startsWith('bestmove')){
   this.cur=null;
   if(j.requeue){j.requeue=false;j.lines=[];let k=0;while(k<this.q.length&&this.q[k].urgent)k++;this.q.splice(k,0,j)}
   else j.res(j.lines);
   this.next();}}
 run(fen,o={}){return new Promise(res=>{if(this.dead)return res(null);
  const j={fen,o,res,lines:[],urgent:!!o.urgent};
  if(j.urgent){this.q=this.q.filter(x=>{if(x.urgent){x.res(null);return false}return true});this.q.unshift(j);
   if(this.cur){if(!this.cur.urgent)this.cur.requeue=true;this.w.postMessage('stop')}}
  else this.q.push(j);
  this.next()})}
 next(){if(!this.ok||this.cur||!this.q.length)return;const j=this.cur=this.q.shift();const D=DEPTHS[S.depth];
  this.w.postMessage('setoption name MultiPV value '+(j.o.mpv||2));this.w.postMessage('position fen '+j.fen);this.w.postMessage(`go depth ${j.o.depth||D.d} movetime ${j.o.ms||D.ms}`)}
}
const eng=new Engine();

/* ---------- evaluation helpers ---------- */
// ev: {s: centipawns, white POV} or {m: mate in n, white POV}; b best uci; pv; s2/m2 second line; d depth; end '#'|'½'
function norm(lines,fen){if(!lines||!lines.length||!lines[0])return null;const sgn=fen.split(' ')[1]==='w'?1:-1;const e={d:lines[0].d,b:lines[0].pv[0],pv:lines[0].pv.slice(0,10).join(' ')};
 const put=(ln,sfx)=>{if(ln.mate!=null)e['m'+sfx]=ln.mate*sgn;else e['s'+sfx]=ln.cp*sgn};put(lines[0],'');
 if(lines[1]){put(lines[1],'2');e.pv2=lines[1].pv.slice(0,6).join(' ')}return e}
function terminal(fen){const c=new Chess(fen);if(c.isCheckmate())return{s:c.turn()==='w'?-10000:10000,end:'#',d:99};if(c.isDraw()||c.isStalemate())return{s:0,end:'½',d:99};return null}
const wp=cp=>{cp=Math.max(-1000,Math.min(1000,cp));return 50+50*(2/(1+Math.exp(-0.00368208*cp))-1)};
function winW(e,sfx=''){const m=e['m'+sfx];if(m!=null)return m>0?100:0;const s=e['s'+sfx];if(s==null)return null;if(Math.abs(s)>=10000)return s>0?100:0;return wp(s)}
const forSide=(w,side)=>side==='w'?w:100-w;
function fmt(e,sfx=''){if(!e)return'…';if(e.end&&!sfx)return e.end==='#'?(e.s>0?'1-0':'0-1'):'½-½';const m=e['m'+sfx];if(m!=null)return(m>0?'M':'-M')+Math.abs(m);const s=e['s'+sfx];if(s==null)return'';const v=s/100;return(v>0?'+':'')+v.toFixed(Math.abs(v)>=10?0:1)}
const VAL={p:1,n:3,b:3,r:5,q:9,k:0};
function mat(c,side){let s=0;for(const r of c.board())for(const p of r)if(p)s+=(p.color===side?1:-1)*VAL[p.type];return s}
function uciMove(c,u){try{return c.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||'q'})}catch{return null}}
function pvSan(fen,pv,n=8){const c=new Chess(fen);const out=[];for(const u of (pv||'').split(' ').filter(Boolean).slice(0,n)){const m=uciMove(c,u);if(!m)break;out.push(m.san)}return out}
function numbered(fen,sans){let [,t,,,,fm]=fen.split(' ');fm=+fm;let s='';sans.forEach((x,i)=>{if(t==='w')s+=fm+'. ';else if(i===0)s+=fm+'… ';s+=x+' ';if(t==='b')fm++;t=t==='w'?'b':'w'});return s.trim()}

/* ---------- openings ---------- */
let OPEN=null;const epd=f=>f.split(' ').slice(0,4).join(' ');
fetch('openings.json').then(r=>r.json()).then(j=>{OPEN=j;clearCls();if(G)renderAll()}).catch(()=>{});

/* ---------- classification ---------- */
function classify(n){
 if(!n.par)return null;if(n._c!==undefined)return n._c;
 const A=evOf(n.par),B=evOf(n);if(!A||!B)return null;
 const side=n.par.fen.split(' ')[1],wA=forSide(winW(A),side),wB=forSide(winW(B),side);
 const loss=Math.max(0,wA-wB)/100;n.loss=loss;n.wA=wA;n.wB=wB;
 let k;
 if(n.par.par)classify(n.par);
 const inBook=OPEN&&OPEN[epd(n.fen)]&&(!n.par.par||n.par.book);n.book=!!inBook;
 if(inBook)k='book';
 else{
  const best=A.b===n.uci;
  const c=new Chess(n.par.fen);const legal=c.moves().length;const m0=mat(c,side);uciMove(c,n.uci);
  let sac=false;if((best||loss<=0.02)&&wB>=50&&wA<97){const pv=(B.pv||'').split(' ').filter(Boolean);const d=[];for(let i=0;i<Math.min(3,pv.length);i++){if(!uciMove(c,pv[i]))break;if(i%2===0)d.push(m0-mat(c,side))}sac=d.length>0&&d.every(x=>x>=2)}
  const prev=n.par.par?n.par:null;const recapture=prev&&prev.uci&&prev.uci.slice(2,4)===n.uci.slice(2,4);
  const w2=A.s2!=null||A.m2!=null?forSide(winW(A,'2'),side):null;
  if(sac&&!recapture)k='brilliant';
  else if((best||loss<=0.01)&&w2!=null&&legal>1&&wA-w2>=20&&wA<90&&wB>=40&&!recapture)k='great';
  else if(best||loss<=0.003||legal===1)k='best';
  else{
   const oppLoss=prev&&prev.loss!=null?prev.loss:(prev?(classify(prev),prev.loss||0):0);
   if(oppLoss>=0.1&&loss>=0.1&&wB>=30&&prev.wA!=null&&wB>=100-prev.wA-5)k='miss';
   else k=loss<=0.02?'excellent':loss<=0.05?'good':loss<=0.1?'inaccuracy':loss<=0.2?'mistake':'blunder';
  }}
 return n._c=k}
function clearCls(){if(!G)return;for(const n of G.nodes.values())n._c=undefined}
const moveAcc=l=>Math.max(0,Math.min(100,103.1668*Math.exp(-0.04354*l*100)-3.1669));

/* ---------- game model ---------- */
let G=null,cur=null,cg=null,orient='white',runTok=0;
function parsePgn(txt){
 txt=txt.replace(/\r/g,'').trim();if(!txt)throw new Error('The box is empty.');
 const c=new Chess();try{c.loadPgn(txt)}catch(e){
  // fall back: strip comments, variations and NAGs
  const body=txt.replace(/\[[^\]]*\]/g,'').replace(/\{[^}]*\}/g,'').replace(/\([^()]*\)/g,'').replace(/\$\d+/g,'');
  try{c.loadPgn(body)}catch{throw new Error('That does not look like a game (PGN). Copy it from Share → PGN and try again.')}}
 const h=c.getHeaders?c.getHeaders():c.header();
 const plies=c.history({verbose:true});if(!plies.length)throw new Error('No moves found in that text.');
 const clk=[...txt.matchAll(/%clk\s+(\d+):(\d+):(\d+(?:\.\d+)?)/g)].map(m=>+m[1]*3600+ +m[2]*60+ +m[3]);
 return{h,plies,clk:clk.length===plies.length?clk:null,start:plies[0].before}}
function gameId(p){let s=p.h.White+'|'+p.h.Black+'|'+p.h.Date+'|'+p.plies.map(m=>m.lan).join('');let x=5381;for(let i=0;i<s.length;i++)x=(x*33+s.charCodeAt(i))|0;return'g'+(x>>>0).toString(36)}
function build(rec){
 const p=parsePgn(rec.pgn);const nodes=new Map();let id=0;
 const root={id:id++,fen:p.start,ply:0,main:true,kids:[],par:null};nodes.set(root.id,root);let prev=root;const main=[root];
 p.plies.forEach((m,i)=>{const n={id:id++,fen:m.after,san:m.san,uci:m.lan,from:m.from,to:m.to,ply:i+1,main:true,kids:[],par:prev,clk:p.clk?p.clk[i]:null};prev.kids.push(n);nodes.set(n.id,n);main.push(n);prev=n});
 rec.ev=rec.ev||[];
 main.forEach((n,i)=>{const t=terminal(n.fen);if(t)rec.ev[i]=t});
 return{rec,h:p.h,nodes,main,root,nid:id,clk:p.clk}}
function evOf(n){return n.main?G.rec.ev[n.ply]:n.ev}
function mySide(h){const u=(S.user||'').trim().toLowerCase();if(u){if((h.White||'').toLowerCase()===u)return'w';if((h.Black||'').toLowerCase()===u)return'b'}return null}

/* ---------- storage: this browser + account sync ---------- */
let DB=null,UID=null;const games=new Map(LS.get('cd.games',[]).map(g=>[g.id,g]));
const persistLocal=()=>{const arr=[...games.values()].sort((a,b)=>b.added-a.added).slice(0,60);LS.set('cd.games',arr)};
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch{}
$('#syncNote').textContent='Your games stay on this device. Use Settings → Back up to keep a copy.';
const writing=new Map();
const ST=LS.get('cd.state',{});ST.daily=ST.daily||{};let stT=0;
function saveState(){ST.updated=Date.now();LS.set('cd.state',ST);if(!DB)return;clearTimeout(stT);stT=setTimeout(async()=>{try{await DB.doc('data/users/'+UID+'/state').set(JSON.parse(JSON.stringify(ST)))}catch{}},1500)}
const today=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function bump(k){ST.daily=ST.daily||{};const d=ST.daily[today()]=ST.daily[today()]||{};d[k]=(d[k]||0)+1;saveState()}
function saveGame(rec,now){rec.updated=Date.now();games.set(rec.id,rec);persistLocal();if(!DB)return;
 clearTimeout(writing.get(rec.id));writing.set(rec.id,setTimeout(async()=>{try{await DB.doc('data/users/'+UID+'/lists/games/'+rec.id).set(JSON.parse(JSON.stringify(rec)))}catch{}},now?0:2000))}
async function delGame(id){games.delete(id);persistLocal();renderGames();if(DB)try{await DB.doc('data/users/'+UID+'/lists/games/'+id).delete()}catch{}}

/* ---------- open + analyse ---------- */
function openGame(rec,nav=true){
 G=build(rec);const me=rec.me||mySide(G.h)||'w';rec.me=me;orient=me==='b'?'black':'white';
 games.set(rec.id,rec);persistLocal();
 cur=G.root;go(G.root);if(nav)location.hash='review';analyse();renderGames()}
function loadText(txt,nav=true){const p=parsePgn(txt);const id=gameId(p);const ex=games.get(id);
 openGame(ex||{id,pgn:txt,added:Date.now(),ev:[]},nav)}
async function analyse(){const tok=++runTok;const g=G;const N=g.main.length;
 for(let i=0;i<N;i++){if(tok!==runTok)return;if(g.rec.ev[i]&&g.rec.ev[i].d>=Math.min(DEPTHS[S.depth].d,12))continue;
  prog(i,N);const n=g.main[i];const r=await eng.run(n.fen);if(tok!==runTok)return;if(r===null&&eng.dead)return;
  const e=norm(r,n.fen);if(e){g.rec.ev[i]=e;for(const k of [n,...n.kids])k._c=undefined;if(g.main[i+1])g.main[i+1]._c=undefined;if(g.main[i+2])g.main[i+2]._c=undefined}
  if(i%6===5)saveGame(g.rec);lightRender()}
 prog(N,N);g.rec.acc=accuracy();g.rec.open=openingName().name;saveGame(g.rec,true);renderAll()}
function prog(i,N){const el=$('#prog');if(i>=N){el.innerHTML='';return}el.innerHTML=`Analysing move ${Math.ceil(i/2)||1} of ${Math.ceil((N-1)/2)} · ${DEPTHS[S.depth].n.split(':')[0]}<div class="bar"><i style="width:${(i/N*100).toFixed(1)}%"></i></div>`}
let lrT=0;function lightRender(){if(lrT)return;lrT=requestAnimationFrame(()=>{lrT=0;renderMoves();drawGraph();renderVerdict();renderBadge();evBar();shapes()})}
async function ensureEv(n){const need=[];if(n.par&&!evOf(n.par))need.push(n.par);if(!evOf(n))need.push(n);
 for(const x of need){const r=await eng.run(x.fen,{urgent:true});if(!r)return;const e=norm(r,x.fen);if(!e)continue;if(x.main)G.rec.ev[x.ply]=e;else x.ev=e;x._c=undefined;for(const k of x.kids)k._c=undefined}
 if(n===cur)renderAll()}

/* ---------- board ---------- */
function dests(fen){const c=new Chess(fen);const d=new Map();for(const m of c.moves({verbose:true})){if(!d.has(m.from))d.set(m.from,[]);d.get(m.from).push(m.to)}return d}
function makeBoard(el,o={}){const b=Chessground(el,{coordinates:true,animation:{duration:180},highlight:{lastMove:true,check:true},movable:{free:false,showDests:true,events:{after:o.events&&o.events.after}},premovable:{enabled:false},drawable:{enabled:true,eraseOnClick:true},events:{select:o.select}});for(const ev of ['mousedown','touchstart'])el.addEventListener(ev,()=>{try{b.state.dom.bounds.clear()}catch{}},{capture:true,passive:true});return b}
function initBoard(){cg=Chessground($('#board'),{coordinates:true,animation:{duration:180},highlight:{lastMove:true,check:true},movable:{free:false,showDests:true,events:{after:userMove}},premovable:{enabled:false},drawable:{enabled:true,eraseOnClick:true}});for(const ev of ['mousedown','touchstart'])$('#board').addEventListener(ev,()=>{try{cg.state.dom.bounds.clear()}catch{}},{capture:true,passive:true})}
function userMove(from,to){if(!G){syncBoardEmpty();return}const c=new Chess(cur.fen);const m=uciMove(c,from+to+((c.get(from)?.type==='p'&&(to[1]==='8'||to[1]==='1'))?'q':''));if(!m){syncBoard();return}
 let n=cur.kids.find(k=>k.uci===m.lan);
 if(!n){n={id:G.nid++,fen:m.after,san:m.san,uci:m.lan,from:m.from,to:m.to,ply:cur.ply+1,main:false,kids:[],par:cur};const t=terminal(n.fen);if(t)n.ev=t;cur.kids.push(n);G.nodes.set(n.id,n)}
 go(n)}
function shapes(){const e=evOf(cur);const sh=[];
 if(e&&e.b&&!e.end)sh.push({orig:e.b.slice(0,2),dest:e.b.slice(2,4),brush:'blue'});
 const pe=cur.par&&evOf(cur.par);if(pe&&pe.b&&pe.b!==cur.uci)sh.push({orig:pe.b.slice(0,2),dest:pe.b.slice(2,4),brush:'green'});
 const key=JSON.stringify(sh);if(key!==shapes.k){shapes.k=key;cg.setAutoShapes(sh)}}
function syncBoardEmpty(){cg.set({movable:{dests:new Map()}})}
function syncBoard(){const c=new Chess(cur.fen);const turn=c.turn()==='w'?'white':'black';
 cg.set({fen:cur.fen,orientation:orient,turnColor:turn,lastMove:cur.from?[cur.from,cur.to]:[],check:c.inCheck(),movable:{color:turn,dests:dests(cur.fen)}});shapes.k=null;shapes()}
function renderBadge(){const el=$('#badges');const k=cur&&classify(cur);if(!k||!cur.to){el.innerHTML='';return}
 let f=cur.to.charCodeAt(0)-97,r=+cur.to[1]-1;if(orient==='black'){f=7-f;r=7-r}
 el.innerHTML=`<span class="badge" style="left:${(f+1)*12.5}%;top:${(7-r)*12.5}%;background:${col(k)}">${K[k][1]}</span>`}
function evBar(){const e=evOf(cur)||(cur.par&&evOf(cur.par));const bar=$('#evb');if(!e)return;const w=winW(e);
 bar.querySelector('i').style.height=w+'%';if(orient==='black'){bar.style.transform='rotate(180deg)'}else bar.style.transform='';
 const b=bar.querySelector('b');b.textContent=fmt(e).replace('+','');b.style.top=w>=50?'auto':'4px';b.style.bottom=w>=50?'4px':'auto';b.style.color=w>=50?'#222':'#eee';if(orient==='black')b.style.transform='rotate(180deg)';else b.style.transform=''}

/* ---------- navigation ---------- */
function go(n){if(!n)return;cur=n;$('#aiBox').hidden=true;aiAbort&&aiAbort.abort();syncBoard();renderAll();if(!evOf(n)||(n.par&&!evOf(n.par)))ensureEv(n);
 const el=$('#moves .mv.cur'),box=$('#moves');if(el){const t=el.offsetTop-box.offsetTop;if(t<box.scrollTop||t>box.scrollTop+box.clientHeight-40)box.scrollTop=t-box.clientHeight/2}}
const mainAnchor=n=>{while(n&&!n.main)n=n.par;return n};
const ok=()=>G&&cur;
$('#nFirst').onclick=()=>{if(ok())go(G.root)};
$('#nPrev').onclick=()=>{if(ok())go(cur.par||cur)};
$('#nNext').onclick=()=>{if(ok())go(cur.kids.find(k=>k.main)||cur.kids[0])};
$('#nLast').onclick=()=>{if(!ok())return;if(!cur.main){let n=cur;while(n.kids.length)n=n.kids[0];go(n)}else go(G.main[G.main.length-1])};
$('#nBest').onclick=()=>{if(!ok())return;const e=evOf(cur);if(e&&e.b)userMove(e.b.slice(0,2),e.b.slice(2,4))};
$('#backB').onclick=()=>{if(ok())go(mainAnchor(cur))};
document.addEventListener('keydown',e=>{if(!G||e.target.closest('textarea,input')||!$('#rv').classList.contains('on'))return;if(e.key==='ArrowLeft'){$('#nPrev').click();e.preventDefault()}if(e.key==='ArrowRight'){$('#nNext').click();e.preventDefault()}});
$('#gTitle').onclick=()=>location.hash='games';
$('#playHere').onclick=()=>{if(ok())X.playFrom(cur.fen)};
$('#flipB').onclick=()=>{orient=orient==='white'?'black':'white';syncBoard();renderAll()};

/* ---------- rendering ---------- */
function renderAll(){if(!G)return;shapes();renderPlayers();renderVerdict();renderMoves();drawGraph();renderBadge();evBar();renderReport();renderTime();$('#backB').classList.toggle('on',!cur.main)}
function clockAt(side){let n=cur;while(n&&!n.main)n=n.par;while(n&&n.par){if(n.par.fen.split(' ')[1]===side&&n.clk!=null)return n.clk;n=n.par}const tc=(G.h.TimeControl||'').split('+')[0];return +tc||null}
const ft=s=>{if(s==null)return'';s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
function renderPlayers(){const top=orient==='white'?'b':'w',bot=top==='w'?'b':'w';
 const row=s=>{const nm=s==='w'?G.h.White:G.h.Black;const c=G.clk?clockAt(s):null;const me=G.rec.me===s;
  return`<span class="dot" style="background:${s==='w'?'#f4f1ea':'#2d2621'}"></span><span class="nm">${esc(nm&&nm!=='?'?nm:(s==='w'?'White':'Black'))}${me?' <span class="mute">(you)</span>':''}</span>${c!=null?`<span class="clk">${ft(c)}</span>`:''}`};
 $('#pTop').innerHTML=row(top);$('#pBot').innerHTML=row(bot);$('#gName').textContent=`${G.h.White||'White'} – ${G.h.Black||'Black'}${G.h.Result&&G.h.Result!=='*'?' · '+G.h.Result:''}`}
function renderVerdict(){const v=$('#verdict');if(!G)return;const e=evOf(cur);const n=cur;let h='';
 if(!n.par){h=`<div class="t">Starting position</div><div class="s">${esc(openingLine())}</div>`}
 else{const k=classify(n);const pe=evOf(n.par);const mn=numbered(n.par.fen,[n.san]);
  if(k){h=`<div class="t">${ib(k)}<span>${esc(mn)} ${SENT[k]}</span></div>`;
   const ws=n.par.fen.split(' ')[1]==='w'?'White':'Black';
   const extra=[];if(['inaccuracy','mistake','blunder','miss'].includes(k))extra.push(`${ws}'s winning chances went from ${Math.round(n.wA)}% to ${Math.round(n.wB)}%.`);
   if(pe&&pe.b&&pe.b!==n.uci&&k!=='book'){const bs=pvSan(n.par.fen,pe.b,1)[0];if(bs)extra.push(`Best was ${bs} (${fmt(pe)}).`)}
   if(k==='book'&&OPEN&&OPEN[epd(n.fen)])extra.push(OPEN[epd(n.fen)][1]+'.');
   h+=`<div class="s">${esc(extra.join(' '))}</div>`}
  else h=`<div class="t"><span>${esc(mn)}</span></div><div class="s">${eng.dead?'Engine unavailable.':'Thinking…'}</div>`}
 if(e&&!e.end){const side=cur.fen.split(' ')[1]==='w'?'White':'Black';const l1=pvSan(cur.fen,e.pv,8),l2=pvSan(cur.fen,e.pv2,6);
  h+=`<div class="lines"><div class="ln"><span class="e">${fmt(e)}</span><span class="m">${esc(numbered(cur.fen,l1))}</span><span class="k">best for ${side}</span></div>${l2.length?`<div class="ln"><span class="e">${fmt(e,'2')}</span><span class="m">${esc(numbered(cur.fen,l2))}</span><span class="k">2nd</span></div>`:''}</div>`;
  h+=`<div class="key"><span style="--k:#3d7fd6">next best move</span>${n.par&&evOf(n.par)?.b!==n.uci?'<span style="--k:#3d9b5a">what should have been played</span>':''}</div>`}
 else if(e&&e.end)h+=`<div class="s">${e.end==='#'?'Checkmate.':'Draw.'}</div>`;
 if(!cur.main)h+=`<div class="s" style="margin-top:6px">You are exploring your own line. Keep moving pieces and the engine follows.</div>`;
 v.innerHTML=h}
function mvBtn(n){const k=classify(n);return`<button class="mv${n===cur?' cur':''}" data-id="${n.id}">${['inaccuracy','mistake','blunder','miss','brilliant','great'].includes(k)?ib(k):''}<span>${esc(n.san)}</span></button>`}
function varLine(n){let s='',x=n,first=true;while(x){const b=x.par.fen.split(' ')[1]==='b';const num=x.par.fen.split(' ')[5];if(!b)s+=`<span class="n">${num}.</span>`;else if(first)s+=`<span class="n">${num}…</span>`;s+=mvBtn(x);first=false;
  for(const k of x.kids.slice(1))s+=`<span>(</span>${varLine(k)}<span>)</span>`;x=x.kids[0]}return s}
function renderMoves(){if(!G)return;let h='';const M=G.main;
 for(let i=1;i<M.length;i+=2){const a=M[i],b=M[i+1];h+=`<span class="n">${Math.ceil(i/2)}.</span>${mvBtn(a)}${b?mvBtn(b):'<span></span>'}`;
  for(const n of [a,b]){if(!n)continue;const p=n.par;for(const k of p.kids)if(!k.main)h+=`<div class="var">${varLine(k)}</div>`}}
 for(const k of M[M.length-1].kids)if(!k.main)h+=`<div class="var">${varLine(k)}</div>`;
 $('#moves').innerHTML=h}
$('#moves').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)go(G.nodes.get(+b.dataset.id))});

/* graph */
const gs=$('#gsvg');function drawGraph(){if(!G)return;const W=gs.clientWidth,H=gs.clientHeight;if(!W)return;const M=G.main,N=M.length-1||1;
 const pts=M.map((n,i)=>{const e=G.rec.ev[i];return e?[i/N*W,H*(1-winW(e)/100)]:null});
 let d='',last=null;pts.forEach(p=>{if(p){d+=(last?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1);last=p}});
 const firstX=(pts.find(Boolean)||[0])[0];
 let s=`<rect width="${W}" height="${H}" fill="#3a332d"/>`;
 if(last)s+=`<path d="${d}L${last[0].toFixed(1)} ${H}L${firstX.toFixed(1)} ${H}Z" fill="#f2ede4"/><path d="${d}" fill="none" stroke="#b58863" stroke-width="1.5"/>`;
 s+=`<line x1="0" x2="${W}" y1="${H/2}" y2="${H/2}" stroke="#8885" stroke-dasharray="3 3"/>`;
 M.forEach((n,i)=>{if(!i||!pts[i])return;const k=classify(n);if(['mistake','blunder','miss','brilliant','great','inaccuracy'].includes(k))s+=`<circle cx="${pts[i][0].toFixed(1)}" cy="${pts[i][1].toFixed(1)}" r="${k==='inaccuracy'?2.5:4}" style="fill:var(--c-${k})" stroke="#0006"/>`});
 const a=mainAnchor(cur);s+=`<line x1="${(a.ply/N*W).toFixed(1)}" x2="${(a.ply/N*W).toFixed(1)}" y1="0" y2="${H}" stroke="#d9a66b" stroke-width="2"/>`;
 gs.innerHTML=s}
const gro=new ResizeObserver(()=>drawGraph());gro.observe($('#graph'));
$('#graph').addEventListener('click',e=>{if(!G)return;const r=gs.getBoundingClientRect();const N=G.main.length-1;const i=Math.round((e.clientX-r.left)/r.width*N);go(G.main[Math.max(0,Math.min(N,i))])});

/* report */
function accuracy(){const out={w:null,b:null};for(const s of ['w','b']){const a=[];for(const n of G.main.slice(1)){if(n.par.fen.split(' ')[1]!==s)continue;classify(n);if(n.loss==null)continue;a.push(moveAcc(n.loss))}
 if(a.length){const mean=a.reduce((x,y)=>x+y,0)/a.length;const harm=a.length/a.reduce((x,y)=>x+1/Math.max(y,1),0);out[s]=Math.round((mean+harm)/2*10)/10}}return out}
function openingName(){if(!OPEN)return{};let name=null,eco=null,left=null;for(const n of G.main.slice(1)){const o=OPEN[epd(n.fen)];if(o&&left===null){[eco,name]=o}else if(left===null)left=n}return{name,eco,left}}
function openingLine(){const o=openingName();return o.name?`${o.name} (${o.eco})`:''}
function renderReport(){const el=$('#pRep');const done=G.rec.ev.filter(Boolean).length>=G.main.length;const A=accuracy();const cnt={w:{},b:{}};
 for(const n of G.main.slice(1)){const k=classify(n);if(k){const s=n.par.fen.split(' ')[1];cnt[s][k]=(cnt[s][k]||0)+1}}
 const nm=s=>esc((s==='w'?G.h.White:G.h.Black)||(s==='w'?'White':'Black'));
 const o=openingName();
 let h=`<div class="acc"><div class="w"><small>${nm('w')}</small><big>${A.w??'…'}</big><small>accuracy</small></div><div class="b"><small>${nm('b')}</small><big>${A.b??'…'}</big><small>accuracy</small></div></div>`;
 if(!done)h+=`<p class="mute">Numbers fill in as the analysis runs.</p>`;
 if(o.name)h+=`<h3>Opening</h3><p>${esc(o.name)} <span class="mute">${esc(o.eco)}</span></p>`+(o.left?`<p class="mute">Theory ended at ${esc(numbered(o.left.par.fen,[o.left.san]))}, played by ${o.left.par.fen.split(' ')[1]==='w'?nm('w'):nm('b')}.</p>`:'');
 h+=`<h3>Move grades</h3><table><thead><tr><th>Grade</th><th>${nm('w')}</th><th>${nm('b')}</th></tr></thead><tbody>${ORDER.map(k=>`<tr><td>${ib(k)} ${K[k][0]}</td><td>${cnt.w[k]||0}</td><td>${cnt.b[k]||0}</td></tr>`).join('')}</tbody></table>`;
 const dr=drift();if(dr)h+=`<h3>Your repertoire</h3><p>${esc(dr)}</p>`;
 const sw=G.main.slice(1).filter(n=>n.loss!=null&&n.loss>=0.1).sort((a,b)=>b.loss-a.loss).slice(0,5).sort((a,b)=>a.ply-b.ply);
 if(sw.length)h+=`<h3>Key moments</h3>`+sw.map(n=>{const k=classify(n);const bs=pvSan(n.par.fen,evOf(n.par).b,1)[0];return`<button class="km" data-id="${n.id}">${ib(k)}<span><b>${esc(numbered(n.par.fen,[n.san]))}</b> <span class="mute">−${Math.round(n.loss*100)}% · best ${esc(bs||'')}</span></span></button>`}).join('');
 if(AI&&done)h+=`<h3>Coach debrief</h3><p class="mute">Claude reads the engine's findings and writes you three lessons from this game. Uses your Claude plan, so only when you ask.</p><button class="sec ai" id="debriefB">Ask Claude for a debrief</button><div class="aibox" id="debriefBox" ${G.debrief?'':'hidden'}></div>`;
 el.innerHTML=h;if(G.debrief)paint($('#debriefBox'),G.debrief)}
$('#pRep').addEventListener('click',e=>{if(e.target.id==='debriefB'){debrief();return}const b=e.target.closest('[data-id]');if(b){go(G.nodes.get(+b.dataset.id));$('[data-p=pMoves]').click()}});

/* opening drift against the repertoire */
function drift(){if(!X.rep||!G.rec.me)return null;const me=G.rec.me;const reps=X.rep().filter(l=>l.side===me).map(l=>({...l,mv:l.m.split(' ')}));if(!reps.length)return null;
 let alive=reps;const M=G.main;for(let i=1;i<M.length;i++){const san=M[i].san,k=i-1;const nextMoves=alive.filter(l=>l.mv.length>k);if(!nextMoves.length)return alive.length?`You played your prepared line (${alive[0].name}) all the way to its end.`:null;
  const match=nextMoves.filter(l=>l.mv[k]===san);const mine=M[i].par.fen.split(' ')[1]===me;const mn=numbered(M[i].par.fen,[san]);
  if(!match.length){if(mine)return`You left your repertoire at ${mn}. Your line (${nextMoves[0].name}) plays ${nextMoves[0].mv[k]} here.`;return k===0?null:`Your opponent left your prepared lines at ${mn}. From here you are on your own: use the opening principles.`}
  alive=match}return null}
/* Claude: explain a move, debrief a game (only on a click) */
let AI=null,aiAbort=null;function debrief(){}
/* clock */
function renderTime(){const el=$('#pTime');if(!G.clk){el.innerHTML=`<p>This game has no clock times.</p><p class="mute">Copy the PGN from the game page (Share → PGN) on chess.com or Lichess: it includes the clock after every move.</p>`;return}
 const [base,inc]=(G.h.TimeControl||'0+0').split('+').map(Number);const spent=[];const last={w:base||G.clk[0],b:base||G.clk[1]};
 G.main.slice(1).forEach((n,i)=>{const s=n.par.fen.split(' ')[1];const t=Math.max(0,last[s]-n.clk+(inc||0));last[s]=n.clk;spent.push({n,s,t})});
 const me=G.rec.me,myS=spent.filter(x=>x.s===me),opS=spent.filter(x=>x.s!==me);const avg=a=>a.length?a.reduce((x,y)=>x+y.t,0)/a.length:0;
 const mx=Math.max(...spent.map(x=>x.t),1);
 let h=`<p><b>You</b> used ${ft(avg(myS))} per move on average, your opponent ${ft(avg(opS))}.</p>`;
 h+=`<div class="tbars" aria-label="Time spent per move">${spent.map(x=>`<i class="${x.s==='b'?'b':''}" style="height:${(x.t/mx*100).toFixed(1)}%" title="${esc(x.n.san)} ${ft(x.t)}"></i>`).join('')}</div><p class="mute">Each bar is one move: brown for White, grey for Black.</p>`;
 const lg=[...myS].sort((a,b)=>b.t-a.t).slice(0,3);
 h+=`<h3>Your longest thinks</h3>`+lg.map(x=>{const k=classify(x.n);return`<button class="km" data-id="${x.n.id}">${ib(k)}<span><b>${esc(numbered(x.n.par.fen,[x.n.san]))}</b> <span class="mute">${ft(x.t)}${k?' · '+K[k][0].toLowerCase():''}</span></span></button>`}).join('');
 const low=Math.max(30,(base||600)*0.1);const tt=myS.filter(x=>['mistake','blunder','miss'].includes(classify(x.n))&&(x.n.clk<=low||x.t<=3));
 const rush=myS.filter(x=>['mistake','blunder'].includes(classify(x.n))&&x.t>avg(myS)*3&&x.t>20);
 if(tt.length)h+=`<h3>Rushed or short on time</h3>`+tt.map(x=>`<button class="km" data-id="${x.n.id}">${ib(classify(x.n))}<span><b>${esc(numbered(x.n.par.fen,[x.n.san]))}</b> <span class="mute">played in ${ft(x.t)} with ${ft(x.n.clk)} left</span></span></button>`).join('');
 if(rush.length)h+=`<h3>Long think, then a mistake</h3>`+rush.map(x=>`<button class="km" data-id="${x.n.id}">${ib(classify(x.n))}<span><b>${esc(numbered(x.n.par.fen,[x.n.san]))}</b> <span class="mute">after ${ft(x.t)}</span></span></button>`).join('');
 if(!tt.length&&!rush.length)h+=`<p class="mute" style="margin-top:10px">No mistakes came from time pressure in this game.</p>`;
 el.innerHTML=h}
$('#pTime').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)go(G.nodes.get(+b.dataset.id))});
$$('.seg button').forEach(b=>b.onclick=()=>{$$('.seg button').forEach(x=>x.setAttribute('aria-selected',x===b));$$('.pane').forEach(p=>p.classList.toggle('on',p.id===b.dataset.p))});

/* games list */
function renderGames(){const el=$('#glist');const arr=[...games.values()].sort((a,b)=>b.added-a.added);
 if(!arr.length){el.innerHTML=`<div class="empty"><p>No games yet.</p><button class="pri" data-paste style="padding:0 24px">Paste your first game</button></div>`;return}
 el.innerHTML=arr.map(g=>{let h={};try{h=g.h||(g.h=parsePgn(g.pgn).h)}catch{}const acc=g.acc&&g.me?g.acc[g.me]:null;
  return`<div class="gc"><button class="o" data-open="${esc(g.id)}"><b>${esc(h.White||'White')} – ${esc(h.Black||'Black')} <span class="mute">${esc(h.Result||'')}</span></b><span>${esc((h.Date||'').replace(/\./g,'-').replace(/-\?\?/g,''))}${g.open?' · '+esc(g.open):''}${acc!=null?' · your accuracy '+acc:''}${G&&G.rec.id===g.id?' · open now':''}</span></button><button class="x" data-del="${esc(g.id)}">Delete</button></div>`}).join('')}
let pendingDel=null;
$('#glist').addEventListener('click',e=>{const o=e.target.closest('[data-open]'),d=e.target.closest('[data-del]');
 if(o){const g=games.get(o.dataset.open);if(g)openGame(g)}
 if(d){pendingDel=d.dataset.del;const g=games.get(pendingDel);$('#confT').textContent=g&&g.h?`${g.h.White} – ${g.h.Black}`:'';$('#confS').classList.add('on')}
 if(e.target.closest('[data-paste]'))openPaste()});
$('#confY').onclick=()=>{if(pendingDel){const wasOpen=G&&G.rec.id===pendingDel;if(wasOpen){G=null;runTok++}delGame(pendingDel);if(wasOpen)openLatest()}$('#confS').classList.remove('on')};
$('#confN').onclick=()=>$('#confS').classList.remove('on');

/* paste sheet */
function openPaste(){$('#pasteS').classList.add('on');$('#pgnErr').textContent='';const t=$('#pgnIn');t.value='';setTimeout(()=>t.focus(),50)}
function tryLoad(txt){try{loadText(txt);$('#pasteS').classList.remove('on');return true}catch(e){$('#pgnErr').textContent=e.message;return false}}
$('#fab').onclick=openPaste;
$('#closeP').onclick=()=>$('#pasteS').classList.remove('on');
$('#goB').onclick=()=>tryLoad($('#pgnIn').value);
$('#pgnIn').addEventListener('paste',()=>setTimeout(()=>{const v=$('#pgnIn').value;if(/\d\.\s*\S/.test(v))tryLoad(v)},30));
$('#sampleB').onclick=()=>tryLoad(SAMPLE);
$$('.sheet').forEach(s=>s.addEventListener('click',e=>{if(e.target===s)s.classList.remove('on')}));

/* settings */
function renderSet(){$$('#depthT button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===S.depth));$('#depthNote').textContent=DEPTHS[S.depth].n;$('#uname').value=S.user||''}
$('#setB').onclick=()=>{renderSet();$('#setS').classList.add('on')};
$$('#depthT button').forEach(b=>b.onclick=()=>{S.depth=+b.dataset.d;saveS();renderSet()});
$('#setDone').onclick=()=>{S.user=$('#uname').value.trim();saveS();$('#setS').classList.remove('on');if(G){const m=mySide(G.h);if(m&&m!==G.rec.me){G.rec.me=m;orient=m==='b'?'black':'white';saveGame(G.rec);syncBoard();renderAll()}analyse()}};

/* backup and restore */
function backupBlob(){return new Blob([JSON.stringify({app:'chess-debision',v:1,at:Date.now(),settings:S,state:ST,games:[...games.values()]})],{type:'application/json'})}
$('#bkB').onclick=async()=>{const name=`chess-debision-backup-${today()}.json`;const blob=backupBlob();
 try{const f=new File([blob],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Chess Debision backup'});$('#bkMsg').textContent='Backup shared.';return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();$('#bkMsg').textContent='Backup saved as '+name+'.'};
$('#rsF').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(j.app!=='chess-debision')throw 0;
 for(const g of j.games||[]){const l=games.get(g.id);if(!l||(g.ev||[]).filter(Boolean).length>=(l.ev||[]).filter(Boolean).length)games.set(g.id,g)}persistLocal();
 if(j.state){for(const k of Object.keys(ST))Reflect.deleteProperty(ST,k);Object.assign(ST,j.state);saveState()}if(j.settings){Object.assign(S,j.settings);saveS()}
 $('#bkMsg').textContent=`Restored ${(j.games||[]).length} games and your progress. Reloading…`;setTimeout(()=>location.reload(),900)}catch{$('#bkMsg').textContent='That file is not a Chess Debision backup.'}e.target.value=''};
let instEv=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;$('#instB').hidden=false});
$('#instB').onclick=async()=>{if(!instEv)return;instEv.prompt();await instEv.userChoice;instEv=null;$('#instB').hidden=true};
/* routing */
const VIEWS={review:'rv',games:'gv',play:'pv',puzzles:'zv',learn:'lv',progress:'prv'};const TABV={gv:'rv'};
function route(){const v=VIEWS[location.hash.slice(1)]||'rv';$$('.view').forEach(x=>x.classList.toggle('on',x.id===v));$$('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.v===(TABV[v]||v)));const nm=Object.keys(VIEWS).find(k=>VIEWS[k]===v);if(X.onShow[nm])requestAnimationFrame(()=>{try{X.onShow[nm]()}catch(e){console.error(e)}});if(v==='rv'){requestAnimationFrame(()=>{cg&&cg.redrawAll();drawGraph()})}if(v==='gv')renderGames()}
addEventListener('hashchange',route);

/* engine status */
function engineReady(){if(G)analyse();else renderVerdictIdle()}
function engineFailed(){$('#verdict').innerHTML=`<div class="t">The engine could not start here.</div><div class="s">Stockfish needs WebAssembly. Try reopening the page, or open it in Safari or Chrome.</div>`;$('#prog').innerHTML=''}
function renderVerdictIdle(){if(!G)$('#verdict').innerHTML=`<div class="t">Paste a game to start.</div><div class="s">Tap Paste game at the top.</div>`}
function openLatest(){const arr=[...games.values()].sort((a,b)=>(b.updated||b.added)-(a.updated||a.added));if(arr.length){try{openGame(arr[0],false);return}catch{}}
 try{loadText(SAMPLE,false)}catch{}}

initBoard();
const X={$,$$,esc,Chess,eng,ST,save:saveState,bump,today,games,parsePgn,makeBoard,dests,uciMove,norm,winW,forSide,fmt,pvSan,numbered,ib,K,onShow:{},
 openPgn:t=>{try{loadText(t)}catch(e){console.error(e)}},openingAt:f=>OPEN&&OPEN[epd(f)]?OPEN[epd(f)][1]:null,
 lines:async()=>{if(!X._lines)X._lines=await (await fetch('lines.json')).json();return X._lines}};
X.puzzleMine=()=>{location.hash='puzzles';setTimeout(()=>{const b=document.querySelector('#zMode [data-m=mine]');b&&b.click()},50)};
for(const f of [initLearn,initPlay,initPuzzles,initProgress])try{f(X)}catch(e){console.error(e)}
route();renderGames();openLatest();
}
