(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,c=document.getElementById('bg'),x=c.getContext('2d'),home=document.body.dataset.page==='index';
let W,H,t=0,mx=0,my=0;const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};size();
const dots=Array.from({length:1100},(_,i)=>{const y=1-2*(i+.5)/1100,r=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r]});
// stars, plus where each particle has been pushed to and how fast it is moving
const stars=Array.from({length:180},()=>[Math.random(),Math.random(),Math.random()*6.3,Math.random()<.08?2.2:1.3]);
const push=dots.map(()=>[0,0,0,0]);let px0=-1e4,py0=-1e4;
addEventListener('pointermove',e=>{px0=e.clientX;py0=e.clientY});addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')px0=py0=-1e4});
// globe spin: w is the turn per frame around the screen's x, y and z axes, so it can go any way
const BASE=.0025,cs=Math.cos(.35),sn=Math.sin(.35);let w=[0,BASE*cs,BASE*sn],held=null,coast=0,gx=0,gy=0,gr=0;
let axes=[[1,0,0],[0,cs,sn],[0,-sn,cs]];
const turn=v=>{const n=Math.hypot(...v);if(!n)return;const[i,j,k]=v.map(q=>q/n),C=Math.cos(n),S=Math.sin(n);
axes=axes.map(([X,Y,Z])=>{const d=(i*X+j*Y+k*Z)*(1-C);return[X*C+(j*Z-k*Y)*S+i*d,Y*C+(k*X-i*Z)*S+j*d,Z*C+(i*Y-j*X)*S+k*d]})};
// two spheres in two places. whichever is in the big place gets the spin controls and effects
const BLUE={core:['#05060c','#0b1533','#3b7bff','#3b7bff00'],dot:z=>`rgba(170,200,255,${.15+z*.6})`,hit:(z,h)=>`rgba(${170-h*60|0},${200+h*55|0},255,${Math.min(1,.15+z*.6+h*.45)})`,stir:z=>`rgba(127,243,255,${.5+z*.5})`};
const GOLD={core:['#120703','#3a1606','#ff7a2a','#ff7a2a00'],dot:z=>`rgba(255,196,120,${.2+z*.65})`,hit:(z,h)=>`rgba(255,${196+h*55|0},${120+h*110|0},${Math.min(1,.2+z*.65+h*.45)})`,stir:z=>`rgba(255,240,190,${.5+z*.5})`};
let goal=0,swap=0;
const places=()=>{const m=W<800;return{big:[m?W*.85:home?W*.76:document.body.dataset.page==='invoice'?W*.92:W*1.02,H*.46,m?Math.min(W*.6,360):Math.min(W*.34,H*.62,380)],small:[W*.3,H*.24,Math.max(28,Math.min(70,W*.045))]}};
const sphere=(skin,[cx,cy,R],fx,main)=>{
const g=x.createRadialGradient(cx-R*.4,cy-R*.2,R*.6,cx,cy,R*1.18);[0,.72,.85,1].forEach((at,n)=>g.addColorStop(at,skin.core[n]));x.fillStyle=g;x.beginPath();x.arc(cx,cy,R*1.18,0,7);x.fill();
// the big one turns with your drags; the small one just turns slowly by itself
const C=Math.cos(t*.6),S=Math.sin(t*.6),wave=(t*6)%3-1.5,[U,V,N]=axes;
dots.forEach(([ox,oy,oz],i)=>{let X,Y,z;if(main){X=U[0]*ox+V[0]*oy+N[0]*oz;Y=U[1]*ox+V[1]*oy+N[1]*oz;z=U[2]*ox+V[2]*oy+N[2]*oz}else{X=ox*C+oz*S;Y=oy;z=oz*C-ox*S}
let px=cx+X*R,py=cy+Y*R,hit=0,stir=0;
if(fx){const o=push[i],dx=px+o[0]-px0,dy=py+o[1]-py0,far=Math.hypot(dx,dy)||1;if(far<90&&z>0){const f=(1-far/90)*3.2;o[2]+=dx/far*f;o[3]+=dy/far*f}
o[2]=(o[2]-o[0]*.04)*.88;o[3]=(o[3]-o[1]*.04)*.88;o[0]+=o[2];o[1]+=o[3];px+=o[0];py+=o[1];
hit=Math.max(0,1-Math.abs((py-cy)/R-wave)/.22);stir=Math.min(1,Math.hypot(o[0],o[1])/30)}
if(z<=0)return;const size=Math.max(1.3,Math.min(2,R/60))+hit*1.6+stir*1.5;
x.fillStyle=stir>.15?skin.stir(z):hit?skin.hit(z,hit):skin.dot(z);x.fillRect(px-size/2,py-size/2,size,size)})};
function draw(){t+=BASE;if(!held){const n=Math.hypot(...w);if(performance.now()>coast&&n){const m=n+(BASE-n)*.03;w=w.map(q=>q*m/n)}turn(w)}x.clearRect(0,0,W,H);
x.fillStyle=document.body.dataset.page==='invoice'?'#000':'#dbe6ff';stars.forEach(([sx,sy,o,z])=>{x.globalAlpha=.45+.3*Math.sin(t*14+o);x.fillRect(sx*W,sy*H,z,z)});
// move toward the goal; 0 means blue is big, 1 means the sun is big
swap=still?goal:goal>swap?Math.min(goal,swap+.014):Math.max(goal,swap-.014);
const e=swap*swap*(3-2*swap),{big,small}=places(),mix=(a,b,k,lift)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k+Math.sin(k*Math.PI)*H*lift,a[2]+(b[2]-a[2])*k];
[gx,gy,gr]=big;
const dim=document.body.dataset.page!=='invoice'&&(W<800||!home)?.5:1;
const items=[{skin:document.body.dataset.page==='invoice'?{...GOLD,core:['#b8330f','#e8481f','#ff5a3c','#ff5a3c00']}:BLUE,at:mix(big,small,e,.16),main:e<.5,fx:!still&&swap===0,alpha:dim+(1-dim)*e},{skin:GOLD,at:mix(small,big,e,-.16),main:e>=.5,fx:!still&&swap===1,alpha:1+(dim-1)*e}];
// smaller first, so the bigger one passes in front
items.sort((a,b)=>a.at[2]-b.at[2]).forEach(o=>{x.globalAlpha=o.alpha;sphere(o.skin,o.at,o.fx,o.main)});
x.globalAlpha=1;if(!still)requestAnimationFrame(draw)}
// click the small sphere to trade places
const overSmall=e=>{const second=document.getElementById('more'),[sx,sy,r]=places().small;return home&&(!second||e.clientY<second.getBoundingClientRect().top)&&!(e.target.closest&&e.target.closest('a,button,input,.win,.info,.intro,.stats'))&&Math.hypot(e.clientX-sx,e.clientY-sy)<r*1.3};
addEventListener('click',e=>{if(!overSmall(e)||swap!==goal)return;goal=1-goal;push.forEach(o=>o.fill(0));if(still)draw()});
addEventListener('pointermove',e=>{if(overSmall(e))setTimeout(()=>document.body.style.cursor='pointer')});
draw();addEventListener('resize',()=>{size();if(still)draw()});
const q=s=>document.querySelectorAll(s);
const info={net:['Networks','Cisco (basic)','Packet Tracer','Wireshark','Wi-Fi','OutdoorRouter'],sec:['Security','Security cameras','myQ cameras','LiftMaster myQ Video Keypad'],sys:['Systems','Ubuntu','Ubuntu Server','Windows','Windows Server','Active Directory','Proxmox cluster','VMware','VirtualBox','Remote Desktop'],hw:['Hardware','3 gaming PCs','ASUS and EVGA motherboards','Intel','AMD Ryzen','NVIDIA','Soldering','Console modding','RTX 3080 Ti','RTX 3070','EVGA 3080 Ti'],host:['Web & data','Cloudflare Pages','Cloudflare R2','GitHub','SQL Server','CSV import'],gate:['Gates','LiftMaster','Ghost Controls']};
// the square tile opens the skill map in a pop-up window
const tile=document.querySelector('.maptile'),dlg=document.getElementById('mapbox');
if(tile){tile.onclick=()=>dlg.showModal();document.getElementById('mapclose').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()}}
const nodes=q('.map [data-k]'),lines=q('.map .flow'),panel=document.getElementById('detail'),map=document.querySelector('.map');
if(map){const wrap=map.parentElement;wrap.classList.add('mapbox');let open=-1;
const HOME=[[180,50],[68,150],[292,150],[68,300],[292,300],[180,390]],REACH=32;
const out=i=>{const X=HOME[i][0]-180,Y=HOME[i][1]-220,d=Math.hypot(X,Y);return[X/d*(still?0:REACH),Y/d*(still?0:REACH)]};
const close=()=>{open=-1;panel.classList.remove('show');nodes.forEach((o,j)=>{o.setAttribute('aria-pressed',false);lines[j].classList.remove('on')})};
const pick=i=>{if(open===i)return;open=i;const n=nodes[i],[title,...items]=info[n.dataset.k];nodes.forEach((o,j)=>{o.setAttribute('aria-pressed',i===j);lines[j].classList.toggle('on',i===j)});
panel.innerHTML='<h3>'+title+'</h3><ul class="tags">'+items.map(s=>'<li>'+s+'</li>').join('')+'</ul>';
// pop up over the graph: above the bubble, or just under it for the top one
const m=map.getScreenCTM(),e=out(i),P=new DOMPoint(HOME[i][0]+e[0],HOME[i][1]+e[1]).matrixTransform(m),b={left:P.x-77*m.a,width:154*m.a,top:P.y-32*m.a,bottom:P.y+32*m.a},o=wrap.getBoundingClientRect(),pw=panel.offsetWidth,ph=panel.offsetHeight,up=i!==0;
const x=Math.max(8,Math.min(b.left+b.width/2-o.left-pw/2,o.width-pw-8)),y=up?b.top-o.top-ph-14:b.bottom-o.top+14;
panel.style.left=x+'px';panel.style.top=y+'px';panel.style.setProperty('--tip',b.left+b.width/2-o.left-x+'px');panel.dataset.side=up?'u':'d';panel.classList.add('show')};
nodes.forEach((n,i)=>{n.onclick=n.onpointerenter=n.onfocus=()=>pick(i);n.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i)}}});
if(dlg)dlg.addEventListener('close',close);
wrap.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')close()});
addEventListener('pointerdown',e=>{if(!wrap.contains(e.target))close()});addEventListener('keydown',e=>{if(e.key==='Escape')close()});
// magnet: the pointer pulls on the lines and bubbles, and they spring back
if(!still){const home=[[180,50],[68,150],[292,150],[68,300],[292,300],[180,390]];let mouse=null;
// one spring per line middle, then one per bubble
const springs=[...home.map(([x,y])=>({x:(180+x)/2,y:(220+y)/2,reach:170,max:55})),...home.map(([x,y])=>({x,y,reach:110,max:14}))];
springs.forEach(p=>{p.dx=p.dy=p.vx=p.vy=0});
addEventListener('pointermove',e=>{const m=map.getScreenCTM();if(m)mouse=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse())});
['pointercancel','pointerup'].forEach(t=>addEventListener(t,e=>{if(e.pointerType!=='mouse')mouse=null}));
document.documentElement.onpointerleave=()=>mouse=null;
(function pull(){springs.forEach(p=>{let tx=0,ty=0;if(mouse){const X=mouse.x-p.x,Y=mouse.y-p.y,d=Math.hypot(X,Y)||1,k=Math.max(0,1-d/p.reach),step=Math.min(d,p.max*k*2)/d;tx=X*step;ty=Y*step}
const j=springs.indexOf(p),i=j%6;
// the selected line stretches out and shoves everything else away
if(open>=0){const e=out(open),f=j<6?.5:1;if(i===open){tx+=e[0]*f;ty+=e[1]*f}else{const X=p.x-HOME[open][0]-e[0],Y=p.y-HOME[open][1]-e[1],d=Math.hypot(X,Y)||1,push=30*Math.max(0,1-d/330);tx+=X/d*push;ty+=Y/d*push}}
p.vx=(p.vx+(tx-p.dx)*.12)*.8;p.vy=(p.vy+(ty-p.dy)*.12)*.8;p.dx+=p.vx;p.dy+=p.vy});
nodes.forEach((n,i)=>{const b=springs[i+6],c=springs[i];n.style.translate=b.dx+'px '+b.dy+'px';
lines[i].setAttribute('d',`M180 220Q${c.x+c.dx} ${c.y+c.dy} ${home[i][0]+b.dx} ${home[i][1]+b.dy}`)});
requestAnimationFrame(pull)})()}
}
q('[data-c]').forEach(b=>b.addEventListener('click',()=>{const i=document.getElementById('cmd');i.value=b.dataset.c;i.onkeydown({key:'Enter',target:i})}));
const type=document.getElementById('type');if(type)type.textContent='IT support';
// snap only between the two home sections, then let the page scroll freely
const second=document.getElementById('more'),root=document.documentElement;root.style.scrollSnapType='';
if(second)addEventListener('scroll',()=>{const d=second.getBoundingClientRect().top;if(d<-5)root.style.scrollSnapType='none';else if(d>5)root.style.scrollSnapType=''},{passive:true});
// round button: down to the second section, then back up to the top
const jump=document.getElementById('jump');if(jump&&second){const down=()=>second.getBoundingClientRect().top<innerHeight*.5;
const face=()=>{jump.textContent=down()?'↑':'↓';jump.setAttribute('aria-label',down()?'Back to the top':'Go to the next section')};
jump.onclick=()=>{const behavior=still?'auto':'smooth';if(down()){root.style.scrollSnapType='';scrollTo({top:0,behavior})}else second.scrollIntoView({behavior})};
addEventListener('scroll',face,{passive:true});face()}
if(still)return;
// the globe only responds in the top section of the home page
const top=e=>home&&(!second||e.clientY<second.getBoundingClientRect().top);
addEventListener('pointermove',e=>{if(top(e)&&!held){mx=e.clientX/W-.5;my=e.clientY/H-.5}});
// click and hold the globe to stop it, swipe to spin it
const busy='a,button,input,summary,dialog,label,.win,.info,.block,.intro,.stats,iframe';
const over=e=>top(e)&&!e.target.closest(busy)&&Math.hypot(e.clientX-gx,e.clientY-gy)<gr;
// while the globe is held, a finger moves the globe instead of the page
document.addEventListener('touchmove',e=>{if(held)e.preventDefault()},{passive:false});
addEventListener('pointerdown',e=>{if(e.button||!over(e))return;e.preventDefault();held={id:e.pointerId,x:e.clientX,y:e.clientY,trail:[[e.timeStamp,e.clientX,e.clientY]]};document.body.style.userSelect='none';document.body.style.cursor='grabbing'});
addEventListener('pointermove',e=>{if(!held){document.body.style.cursor=over(e)?'grab':'';return}if(e.pointerId!==held.id)return;
turn(axes[1].map(q=>q*(e.clientX-held.x)/gr));held.x=e.clientX;held.y=e.clientY;held.trail.push([e.timeStamp,e.clientX,e.clientY]);while(held.trail.length>2&&e.timeStamp-held.trail[0][0]>100)held.trail.shift()});
const drop=e=>{if(!held||e.pointerId!==held.id)return;const[t0,x0]=held.trail[0],v=(held.x-x0)*16.7/Math.max(e.timeStamp-t0,16)/gr;
// a sideways swipe sets the new direction and speed for a moment; a still hold just carries on
if(Math.abs(v)>.004){const m=Math.max(-.12,Math.min(.12,v));w=axes[1].map(q=>q*m);coast=performance.now()+1200}
held=null;document.body.style.userSelect='';document.body.style.cursor=''};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
q('.pill,.btn,.win,.info,.stats div,.block').forEach(el=>{const btn=el.matches('.pill,.btn');
el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;el.style.setProperty('--x',X+'px');el.style.setProperty('--y',Y+'px');if(btn)el.style.transform=`translate(${(X-r.width/2)*.2}px,${(Y-r.height/2)*.35}px)`});
el.addEventListener('pointerleave',()=>el.style.transform='');
if(btn)el.addEventListener('pointerdown',e=>{const r=el.getBoundingClientRect(),s=document.createElement('i');s.className='rip';s.style.left=e.clientX-r.left+'px';s.style.top=e.clientY-r.top+'px';el.append(s);setTimeout(()=>s.remove(),600)})});
if(type){const w=['IT support','Network administration','Virtualization','Gate automation'];let i=0,n=0,d=1;(function go(){n+=d;type.textContent=w[i].slice(0,n)+'▌';let ms=d>0?80:35;if(n===w[i].length){d=-1;ms=1500}else if(!n){d=1;i=(i+1)%w.length}setTimeout(go,ms)})()}
const word=document.getElementById('word');if(word){const list=['Support.','Solutions.','Security.','Automation.'];let i=0,n=list[0].length,d=-1;(function go(){n+=d;word.textContent=list[i].slice(0,n)+'▌';let ms=d>0?110:55;if(n===list[i].length){d=-1;ms=1800}else if(!n){d=1;i=(i+1)%list.length;ms=250}setTimeout(go,ms)})()}
const m=document.querySelector('.mail');if(m)m.addEventListener('pointerenter',()=>{const r=m.getBoundingClientRect();for(let i=0;i<18;i++){const p=document.createElement('i');p.className='bit';p.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;background:${i%2?'#3b7bff':'#fff'}`;document.body.append(p);p.animate([{opacity:1},{transform:`translate(${Math.random()*160-80}px,${-Math.random()*130}px)`,opacity:0}],700).onfinish=()=>p.remove()}})})();
