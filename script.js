/* Rigging-Ballast Carillon — game logic */
(()=>{'use strict';
const $=id=>document.getElementById(id),canvas=$('deck'),ctx=canvas.getContext('2d');
const W=900,H=506,notes=['C','E','G','B'],gravityNames=['DOWN ↓','LEFT ←','UP ↑','RIGHT →'];
const bellX=[170,355,545,730],bellY=[0,0,0,0];
let game=null,paused=true,raf=0,last=0,selectedBell=0;
const levels={
1:{time:110,objective:'LEVEL 1: Ring the C · E · G chord to open the training gate.',lanes:[{id:'main',y:190,target:[0,1,2],label:'TRAINING GATE'}],ballasts:[{x:445,y:80,r:19,v:0}],player:{x:450,y:405},hull:3},
2:{time:145,objective:'LEVEL 2: Open BOTH split-lane gates. Each lane has its own three-note chord.',lanes:[{id:'upper',y:135,target:[0,2,3],label:'UPPER GATE'},{id:'lower',y:355,target:[1,2,3],label:'LOWER GATE'}],ballasts:[{x:270,y:255,r:20,v:1},{x:650,y:255,r:20,v:3}],player:{x:450,y:445},hull:3}
};
function makeGame(level){const cfg=levels[level];return{level,time:cfg.time,hull:cfg.hull,actions:0,gravity:0,player:{...cfg.player,r:12},lanes:cfg.lanes.map(l=>({...l,sequence:[],open:false})),ballasts:cfg.ballasts.map(b=>({...b})),selected:0,done:false,invuln:0,frame:0};}
function say(t){$('log').textContent=t;}
function laneForY(y){return game.level===1?game.lanes[0]:game.lanes[y<253?0:1];}
function activeLane(){return laneForY(game.player.y);}
function updateHud(){
 $('level').textContent='0'+game.level+' / 02';$('time').textContent=Math.ceil(game.time);$('hull').textContent='◆ '.repeat(game.hull).trim()||'—';
 $('actions').textContent=(game.actions%5)+' / 5';$('gravity').textContent=gravityNames[game.gravity];
 $('gate').textContent=game.lanes.every(l=>l.open)?'OPEN':'SEALED';
 $('objective').textContent=game.level===1?levels[1].objective:levels[2].objective;
 $('chordHint').textContent=game.level===1?'CHORD: C · E · G':'UPPER: C · G · B  //  LOWER: E · G · B';
 $('sequence').textContent='LAST STRIKES: '+(activeLane().sequence.map(n=>notes[n]).join(' · ')||'—');
 document.querySelectorAll('[data-bell]').forEach(b=>b.classList.toggle('selected',Number(b.dataset.bell)===game.selected));
}
function start(level=1){cancelAnimationFrame(raf);game=makeGame(level);paused=false;selectedBell=0;game.selected=0;$('pause').textContent='PAUSE';$('overlay').classList.add('hidden');say(level===1?'Training room ready. The first gate needs C, E, and G. Walk to a bell, select it, then strike.':'Split-lane summit active. Upper chord: C–G–B. Lower chord: E–G–B. Open both gates.');updateHud();draw();last=performance.now();raf=requestAnimationFrame(loop);}
function nearestBell(){const lane=activeLane(),p=game.player;let best=null,dist=Infinity;for(let i=0;i<4;i++){const d=Math.hypot(p.x-bellX[i],p.y-lane.y);if(d<dist){dist=d;best=i;}}return{index:best,distance:dist,lane};}
function doAction(){game.actions++;if(game.actions%5===0)rotateGravity();}
function rotateGravity(){
 game.gravity=(game.gravity+1)%4;
 const vectors=[{x:0,y:1},{x:-1,y:0},{x:0,y:-1},{x:1,y:0}],v=vectors[game.gravity];
 for(const b of game.ballasts){b.x+=v.x*118;b.y+=v.y*118;if(b.x<42)b.x=W-42;if(b.x>W-42)b.x=42;if(b.y<48)b.y=H-48;if(b.y>H-48)b.y=48;}
 say('GRAVITY SHIFT! '+gravityNames[game.gravity]+' — cannon ballast slides across the deck. Watch your footing.');
 checkCollisions();
}
function checkCollisions(){const p=game.player;if(game.invuln>0)return;for(const b of game.ballasts){if(Math.hypot(p.x-b.x,p.y-b.y)<p.r+b.r+4){game.hull--;game.invuln=18;b.x=game.gravity===1?W-60:game.gravity===3?60:Math.max(60,Math.min(W-60,b.x+90));b.y=game.gravity===0?70:game.gravity===2?H-70:Math.max(70,Math.min(H-70,b.y+90));say('CANNON BALLAST IMPACT! Hull integrity -1. Keep away from the iron weight.');if(game.hull<=0){finish(false);return;}}}}
function move(dx,dy){if(paused||game.done)return;const p=game.player,nx=Math.max(35,Math.min(W-35,p.x+dx*34)),ny=Math.max(48,Math.min(H-35,p.y+dy*34));if(nx===p.x&&ny===p.y)return;p.x=nx;p.y=ny;doAction();checkCollisions();updateHud();}
function strike(){
 if(paused||game.done)return;const near=nearestBell();if(near.distance>76){say('Move closer to a bell before striking. The nearest bell is '+Math.round(near.distance)+' pixels away.');return;}
 const note=game.selected,lane=near.lane;lane.sequence.push(note);if(lane.sequence.length>3)lane.sequence.shift();
 doAction();const wanted=[...lane.target].sort((a,b)=>a-b),heard=[...lane.sequence].sort((a,b)=>a-b);
 if(lane.sequence.length===3&&heard.every((n,i)=>n===wanted[i])){
  lane.open=true;lane.sequence=[];say(lane.label+' RELEASED! The harmonic chord rings through the flooded hull.');
 }else if(lane.sequence.length===3){
  lane.sequence=[];say('DISSONANCE! The chord does not match '+lane.label+'. The three-note phrase has reset; try again.');
 }else say('Bell '+notes[note]+' rings out. '+(3-lane.sequence.length)+' note'+(3-lane.sequence.length===1?'':'s')+' remain in this chord.');
 checkCollisions();updateHud();
 if(game.done)return;
 if(game.lanes.every(l=>l.open))finish(true);
}
function finish(win){game.done=true;paused=true;cancelAnimationFrame(raf);$('dialogTitle').textContent=win?'ACOUSTIC GATES OPEN':'THE BALLAST WINS';$('dialogText').textContent=win?(game.level===1?'The training gate opens. You have learned to tune the rigging carillon. The split-deck challenge awaits.':'Both acoustic gates resonate in harmony. The galleon is yours to escape.'):'Cannon ballast has overwhelmed the deck. Restart and plan your route between the bells.';$('start').textContent=win&&game.level===1?'ENTER LEVEL 2':'PLAY AGAIN';$('overlay').classList.remove('hidden');}
function tick(dt){if(paused||game.done)return;game.time-=dt/1000;game.frame++;if(game.invuln>0)game.invuln--;if(game.time<=0){game.time=0;finish(false);}updateHud();}
function draw(){
 ctx.clearRect(0,0,W,H);
 const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#183943');bg.addColorStop(1,'#0a1b25');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 ctx.strokeStyle='#244a50';ctx.lineWidth=1;for(let x=18;x<W;x+=36){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}for(let y=18;y<H;y+=36){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
 ctx.strokeStyle='#8b7550';ctx.lineWidth=8;ctx.strokeRect(18,18,W-36,H-36);ctx.strokeStyle='#3e6565';ctx.lineWidth=2;ctx.strokeRect(32,32,W-64,H-64);
 // rigging ropes and lane dividers
 ctx.strokeStyle='#927b55';ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(bellX[i],48);ctx.lineTo(bellX[i],game.level===1?190:135);ctx.stroke();}
 if(game.level===2){ctx.setLineDash([8,8]);ctx.strokeStyle='#527477';ctx.beginPath();ctx.moveTo(50,253);ctx.lineTo(850,253);ctx.stroke();ctx.setLineDash([]);}
 for(const lane of game.lanes){
  ctx.fillStyle=lane.open?'#9ce0c0':'#d5b06b';ctx.font='12px monospace';ctx.textAlign='left';ctx.fillText(lane.label+(lane.open?' // OPEN':' // SEALED'),48,lane.y-65);
  // acoustic gate
  ctx.strokeStyle=lane.open?'#9ce0c0':'#b98b54';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(835,lane.y-34);ctx.lineTo(835,lane.y+35);ctx.stroke();
  if(!lane.open){ctx.lineWidth=2;for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(823+k*6,lane.y-34);ctx.lineTo(823+k*6,lane.y+35);ctx.stroke();}}
  for(let i=0;i<4;i++){const x=bellX[i],y=lane.y,active=game.selected===i&&activeLane().id===lane.id;ctx.strokeStyle='#9b8056';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y-46);ctx.lineTo(x,y-27);ctx.stroke();ctx.fillStyle=active?'#f1c879':'#b8a16e';ctx.beginPath();ctx.ellipse(x,y-14,17,21,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#30454a';ctx.fillRect(x-12,y+2,24,7);ctx.fillStyle='#f5e8c5';ctx.font='bold 13px monospace';ctx.textAlign='center';ctx.fillText(notes[i],x,y-10);ctx.font='9px monospace';ctx.fillStyle='#b6c9be';ctx.fillText(String(i+1),x,y+23);}
  ctx.fillStyle='#b9d1c6';ctx.font='10px monospace';ctx.textAlign='left';ctx.fillText('CHORD: '+lane.target.map(n=>notes[n]).join(' · '),48,lane.y+49);
  ctx.fillStyle='#9ce0c0';ctx.fillText('HEARD: '+(lane.sequence.map(n=>notes[n]).join(' · ')||'—'),48,lane.y+63);
 }
 // cannon ballast
 for(const b of game.ballasts){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(game.gravity*Math.PI/2);ctx.fillStyle='#5b6262';ctx.strokeStyle='#d09b62';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,b.r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#b6c2b6';ctx.fillRect(-5,-b.r-7,10,14);ctx.restore();}
 // envoy
 const p=game.player;ctx.save();ctx.translate(p.x,p.y);if(game.invuln>0&&Math.floor(game.frame/2)%2===0)ctx.globalAlpha=.35;ctx.fillStyle='#e9c77e';ctx.fillRect(-9,-12,18,24);ctx.fillStyle='#314b4d';ctx.fillRect(-6,-7,12,6);ctx.fillStyle='#9ce0c0';ctx.fillRect(-7,10,5,5);ctx.fillRect(2,10,5,5);ctx.restore();
 // gravity compass
 const gx=[0,-1,0,1][game.gravity],gy=[1,0,-1,0][game.gravity];ctx.strokeStyle='#f1c879';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(810,55);ctx.lineTo(810+gx*23,55+gy*23);ctx.stroke();ctx.fillStyle='#f1c879';ctx.font='10px monospace';ctx.textAlign='right';ctx.fillText('GRAVITY',850,42);
}
function loop(now){const dt=Math.min(60,now-last);last=now;tick(dt);draw();if(!paused&&!game.done)raf=requestAnimationFrame(loop);}
function pause(){if(!game||game.done)return;paused=!paused;if(paused){cancelAnimationFrame(raf);$('dialogTitle').textContent='CARILLON PAUSED';$('dialogText').textContent='The deck is still. Resume when you are ready.';$('start').textContent='RESUME';$('overlay').classList.remove('hidden');$('pause').textContent='RESUME';}else{$('overlay').classList.add('hidden');$('pause').textContent='PAUSE';last=performance.now();raf=requestAnimationFrame(loop);}}
function selectBell(n){if(paused||game.done)return;game.selected=n;updateHud();say('Bell '+(n+1)+' selected: '+notes[n]+'. Move close to a bell in your current lane and strike.');}
document.addEventListener('keydown',e=>{
 if(e.repeat||e.target instanceof HTMLElement&&e.target.closest('button,select,input,textarea'))return;
 const k=e.key.length===1?e.key.toLowerCase():e.key;
 const dirs={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]};
 if(dirs[k]){e.preventDefault();move(...dirs[k]);return;}
 if(k>='1'&&k<='4'){selectBell(Number(k)-1);return;}
 if(k==='e'||k===' '){e.preventDefault();strike();return;}
 if(k==='Escape'){e.preventDefault();pause();}
});
canvas.addEventListener('click',e=>{if(paused||game.done)return;const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;let found=null,dist=Infinity;const lane=laneForY(y);for(let i=0;i<4;i++){const d=Math.hypot(x-bellX[i],y-lane.y);if(d<35&&d<dist){found=i;dist=d;}}if(found!==null){selectBell(found);if(Math.hypot(game.player.x-bellX[found],game.player.y-lane.y)<76)strike();else say('Bell '+notes[found]+' selected. Walk closer before striking.');}});
document.querySelectorAll('[data-bell]').forEach(b=>b.addEventListener('click',()=>selectBell(Number(b.dataset.bell))));
document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>{const dirs={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};move(...dirs[b.dataset.dir]);}));
$('strike').addEventListener('click',strike);$('pause').addEventListener('click',pause);
$('restart').addEventListener('click',()=>{paused=true;cancelAnimationFrame(raf);$('dialogTitle').textContent='RESTART THE DESCENT?';$('dialogText').textContent='Reset the current puzzle, restore hull integrity, and begin again?';$('start').textContent='RESTART';$('overlay').classList.remove('hidden');});
$('start').addEventListener('click',()=>{const label=$('start').textContent;if(label==='RESUME'){pause();return;}if(label==='ENTER LEVEL 2'){start(2);return;}start(1);});
game=makeGame(1);updateHud();draw();
})();
