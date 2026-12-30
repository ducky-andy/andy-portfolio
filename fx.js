(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,c=document.getElementById('bg'),x=c.getContext('2d'),home=document.body.dataset.page==='index';
let W,H,t=0,mx=0,my=0;const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};size();
const dots=Array.from({length:1100},(_,i)=>{const y=1-2*(i+.5)/1100,r=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r]});
const hubs=[20,140,300,450,610,770,900,1040].map(i=>dots[i]);
// globe spin: w is the turn per frame around the screen's x, y and z axes, so it can go any way
const BASE=.0025,cs=Math.cos(.35),sn=Math.sin(.35);let w=[0,BASE*cs,BASE*sn],held=null,coast=0,gx=0,gy=0,gr=0;
let axes=[[1,0,0],[0,cs,sn],[0,-sn,cs]];
const turn=v=>{const n=Math.hypot(...v);if(!n)return;const[i,j,k]=v.map(q=>q/n),C=Math.cos(n),S=Math.sin(n);
axes=axes.map(([X,Y,Z])=>{const d=(i*X+j*Y+k*Z)*(1-C);return[X*C+(j*Z-k*Y)*S+i*d,Y*C+(k*X-i*Z)*S+j*d,Z*C+(i*Y-j*X)*S+k*d]})};
// stars, placed as fractions of the screen so they survive resizing
const stars=Array.from({length:180},()=>[Math.random(),Math.random(),Math.random()*6.3,Math.random()<.08?2.2:1.3]);
function draw(){t+=BASE;if(!held){const n=Math.hypot(...w);if(performance.now()>coast&&n){const m=n+(BASE-n)*.03;w=w.map(q=>q*m/n)}turn(w)}x.clearRect(0,0,W,H);const m=W<800,R=m?W*.6:Math.min(W*.34,H*.62),cx=m?W*.85:home?W*.76:W*1.02,cy=H*.46,a=mx*1.2,b=my*.5;gx=cx;gy=cy;gr=R;
const P=([ox,oy,oz])=>{const[px,py,pz]=[0,1,2].map(k=>axes[0][k]*ox+axes[1][k]*oy+axes[2][k]*oz);const X=px*Math.cos(a)+pz*Math.sin(a),Z=pz*Math.cos(a)-px*Math.sin(a),Y=py*Math.cos(b)-Z*Math.sin(b);return[cx+X*R,cy+Y*R,py*Math.sin(b)+Z*Math.cos(b)]};
x.fillStyle='#dbe6ff';stars.forEach(([sx,sy,o,z])=>{x.globalAlpha=.45+.3*Math.sin(t*14+o);x.fillRect(sx*W,sy*H,z,z)});
x.globalAlpha=(m||!home)?.5:1;
const g=x.createRadialGradient(cx-R*.4,cy-R*.2,R*.6,cx,cy,R*1.18);g.addColorStop(0,'#05060c');g.addColorStop(.72,'#0b1533');g.addColorStop(.85,'#3b7bff');g.addColorStop(1,'#3b7bff00');x.fillStyle=g;x.beginPath();x.arc(cx,cy,R*1.18,0,7);x.fill();
dots.forEach(d=>{const[px,py,z]=P(d);if(z>0){x.fillStyle=`rgba(170,200,255,${.15+z*.6})`;x.fillRect(px,py,2,2)}});
hubs.forEach((h,i)=>{const n=hubs[(i+3)%hubs.length],A=P(h),B=P(n);if(A[2]<0||B[2]<0)return;x.fillStyle='#ffb199';[A,B].forEach(p=>{x.beginPath();x.arc(p[0],p[1],3+Math.sin(t*60+i),0,7);x.fill()})});
x.globalAlpha=1;if(!still)requestAnimationFrame(draw)}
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
turn([-(e.clientY-held.y)/gr,(e.clientX-held.x)/gr,0]);held.x=e.clientX;held.y=e.clientY;held.trail.push([e.timeStamp,e.clientX,e.clientY]);while(held.trail.length>2&&e.timeStamp-held.trail[0][0]>100)held.trail.shift()});
const drop=e=>{if(!held||e.pointerId!==held.id)return;const[t0,x0,y0]=held.trail[0],k=16.7/Math.max(e.timeStamp-t0,16)/gr,vx=-(held.y-y0)*k,vy=(held.x-x0)*k,speed=Math.hypot(vx,vy);
// a swipe sets the new direction and speed for a moment; a still hold just carries on
if(speed>.004){const m=Math.min(.12,speed)/speed;w=[vx*m,vy*m,0];coast=performance.now()+1200}
held=null;document.body.style.userSelect='';document.body.style.cursor=''};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
q('.pill,.btn,.win,.info,.stats div,.block').forEach(el=>{const btn=el.matches('.pill,.btn');
el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;el.style.setProperty('--x',X+'px');el.style.setProperty('--y',Y+'px');if(btn)el.style.transform=`translate(${(X-r.width/2)*.2}px,${(Y-r.height/2)*.35}px)`});
el.addEventListener('pointerleave',()=>el.style.transform='');
if(btn)el.addEventListener('pointerdown',e=>{const r=el.getBoundingClientRect(),s=document.createElement('i');s.className='rip';s.style.left=e.clientX-r.left+'px';s.style.top=e.clientY-r.top+'px';el.append(s);setTimeout(()=>s.remove(),600)})});
if(type){const w=['IT support','Network administration','Virtualization','Gate automation'];let i=0,n=0,d=1;(function go(){n+=d;type.textContent=w[i].slice(0,n)+'▌';let ms=d>0?80:35;if(n===w[i].length){d=-1;ms=1500}else if(!n){d=1;i=(i+1)%w.length}setTimeout(go,ms)})()}
const word=document.getElementById('word');if(word){const list=['Support.','Solutions.','Security.','Automation.'];let i=0,n=list[0].length,d=-1;(function go(){n+=d;word.textContent=list[i].slice(0,n)+'▌';let ms=d>0?110:55;if(n===list[i].length){d=-1;ms=1800}else if(!n){d=1;i=(i+1)%list.length;ms=250}setTimeout(go,ms)})()}
const m=document.querySelector('.mail');if(m)m.addEventListener('pointerenter',()=>{const r=m.getBoundingClientRect();for(let i=0;i<18;i++){const p=document.createElement('i');p.className='bit';p.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;background:${i%2?'#3b7bff':'#fff'}`;document.body.append(p);p.animate([{opacity:1},{transform:`translate(${Math.random()*160-80}px,${-Math.random()*130}px)`,opacity:0}],700).onfinish=()=>p.remove()}})})();
