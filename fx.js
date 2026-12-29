(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,c=document.getElementById('bg'),x=c.getContext('2d'),home=document.body.dataset.page==='index';
let W,H,t=0,mx=0,my=0;const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};size();
const dots=Array.from({length:1100},(_,i)=>{const y=1-2*(i+.5)/1100,r=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r]});
const hubs=[20,140,300,450,610,770,900,1040].map(i=>dots[i]);
function draw(){t+=.0025;x.clearRect(0,0,W,H);const m=W<800,R=m?W*.6:Math.min(W*.34,H*.62),cx=m?W*.85:home?W*.76:W*1.02,cy=H*.46,a=t+mx*1.2,b=.35+my*.5;
const P=([px,py,pz])=>{const X=px*Math.cos(a)+pz*Math.sin(a),Z=pz*Math.cos(a)-px*Math.sin(a),Y=py*Math.cos(b)-Z*Math.sin(b);return[cx+X*R,cy+Y*R,py*Math.sin(b)+Z*Math.cos(b)]};
x.globalAlpha=(m||!home)?.5:1;
const g=x.createRadialGradient(cx-R*.4,cy-R*.2,R*.6,cx,cy,R*1.18);g.addColorStop(0,'#05060c');g.addColorStop(.72,'#0b1533');g.addColorStop(.85,'#3b7bff');g.addColorStop(1,'#3b7bff00');x.fillStyle=g;x.beginPath();x.arc(cx,cy,R*1.18,0,7);x.fill();
dots.forEach(d=>{const[px,py,z]=P(d);if(z>0){x.fillStyle=`rgba(170,200,255,${.15+z*.6})`;x.fillRect(px,py,2,2)}});
hubs.forEach((h,i)=>{const n=hubs[(i+3)%hubs.length],A=P(h),B=P(n);if(A[2]<0||B[2]<0)return;const l=Math.hypot(h[0]+n[0],h[1]+n[1],h[2]+n[2])||1,M=P([0,1,2].map(k=>(h[k]+n[k])/l*1.45));
x.strokeStyle='#ff5a3c';x.lineWidth=1.3;x.setLineDash([10,8]);x.lineDashOffset=-t*3000;x.beginPath();x.moveTo(A[0],A[1]);x.quadraticCurveTo(M[0],M[1],B[0],B[1]);x.stroke();x.setLineDash([]);
x.fillStyle='#ffb199';[A,B].forEach(p=>{x.beginPath();x.arc(p[0],p[1],3+Math.sin(t*60+i),0,7);x.fill()})});
x.globalAlpha=1;if(!still)requestAnimationFrame(draw)}
draw();addEventListener('resize',()=>{size();if(still)draw()});
const q=s=>document.querySelectorAll(s);
const info={net:['Networks','Cisco (basic)','Packet Tracer','Wireshark','Wi-Fi','OutdoorRouter'],sec:['Security','Security cameras','myQ cameras','LiftMaster myQ Video Keypad'],sys:['Systems','Ubuntu','Ubuntu Server','Windows','Windows Server','Active Directory','Proxmox cluster','VMware','VirtualBox','Remote Desktop'],hw:['Hardware','3 gaming PCs','ASUS boards','Intel i9','Ryzen 9','RTX 3080 Ti','RTX 3070','EVGA 3080 Ti'],host:['Web & data','Cloudflare Pages','Cloudflare R2','GitHub','SQL Server','CSV import'],gate:['Gates','LiftMaster','Ghost Controls']};
const nodes=q('.map [data-k]'),lines=q('.map .flow'),panel=document.getElementById('detail'),map=document.querySelector('.map');
if(map){const wrap=map.parentElement;wrap.classList.add('mapbox');let open=-1;
const close=()=>{open=-1;panel.classList.remove('show');nodes.forEach((o,j)=>{o.setAttribute('aria-pressed',false);lines[j].classList.remove('on')})};
const pick=i=>{if(open===i)return;open=i;const n=nodes[i],[title,...items]=info[n.dataset.k];nodes.forEach((o,j)=>{o.setAttribute('aria-pressed',i===j);lines[j].classList.toggle('on',i===j)});
panel.innerHTML='<h3>'+title+'</h3><ul class="tags">'+items.map(s=>'<li>'+s+'</li>').join('')+'</ul>';
// put the box beside its bubble, or under / over it when the screen is narrow
const b=n.getBoundingClientRect(),o=wrap.getBoundingClientRect(),pw=panel.offsetWidth,ph=panel.offsetHeight,vw=document.documentElement.clientWidth,left=b.left+b.width/2<o.left+o.width/2;
let x=left?b.left-pw-14:b.right+14,y=b.top+b.height/2-ph/2,side=left?'l':'r';
if(x<8||x+pw>vw-8){x=Math.max(8,Math.min(b.left+b.width/2-pw/2,vw-pw-8));const up=b.top>o.top+o.height/2;y=up?b.top-ph-14:b.bottom+14;side=up?'u':'d'}
panel.style.left=x-o.left-wrap.clientLeft+'px';panel.style.top=y-o.top-wrap.clientTop+'px';panel.dataset.side=side;panel.classList.add('show')};
nodes.forEach((n,i)=>{n.onclick=n.onpointerenter=n.onfocus=()=>pick(i);n.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i)}}});
wrap.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')close()});
addEventListener('pointerdown',e=>{if(!wrap.contains(e.target))close()});addEventListener('keydown',e=>{if(e.key==='Escape')close()});
// bubbles lean toward a nearby pointer
if(!still){const home=[[180,50],[68,150],[292,150],[68,300],[292,300],[180,390]],depth=[1,.7,.85,.9,.75,.95],hub=[map.querySelector('.hub'),map.querySelector('.me')];
let tx=0,ty=0,cx=0,cy=0;
addEventListener('pointermove',e=>{const r=map.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,near=Math.abs(dx)<r.width/2+150&&Math.abs(dy)<r.height/2+150;
tx=near?Math.max(-1,Math.min(1,dx/(r.width/2))):0;ty=near?Math.max(-1,Math.min(1,dy/(r.height/2))):0});
(function move(){cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;const hx=cx*8,hy=cy*8;
nodes.forEach((n,i)=>{const X=cx*18*depth[i],Y=cy*18*depth[i];n.setAttribute('transform',`translate(${X} ${Y})`);lines[i].setAttribute('d',`M${180+hx} ${220+hy}L${home[i][0]+X} ${home[i][1]+Y}`)});
hub.forEach(h=>h.setAttribute('transform',`translate(${hx} ${hy})`));
map.style.transform=`perspective(700px) rotateY(${cx*9}deg) rotateX(${-cy*9}deg)`;requestAnimationFrame(move)})()}}
q('[data-c]').forEach(b=>b.addEventListener('click',()=>{const i=document.getElementById('cmd');i.value=b.dataset.c;i.onkeydown({key:'Enter',target:i})}));
const type=document.getElementById('type');if(type)type.textContent='IT support';
if(still)return;
addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5});
q('.pill,.btn,.win,.info,.stats div,.block').forEach(el=>{const btn=el.matches('.pill,.btn');
el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;el.style.setProperty('--x',X+'px');el.style.setProperty('--y',Y+'px');if(btn)el.style.transform=`translate(${(X-r.width/2)*.2}px,${(Y-r.height/2)*.35}px)`});
el.addEventListener('pointerleave',()=>el.style.transform='');
if(btn)el.addEventListener('pointerdown',e=>{const r=el.getBoundingClientRect(),s=document.createElement('i');s.className='rip';s.style.left=e.clientX-r.left+'px';s.style.top=e.clientY-r.top+'px';el.append(s);setTimeout(()=>s.remove(),600)})});
if(type){const w=['IT support','Network administration','Virtualization','Gate automation'];let i=0,n=0,d=1;(function go(){n+=d;type.textContent=w[i].slice(0,n)+'▌';let ms=d>0?80:35;if(n===w[i].length){d=-1;ms=1500}else if(!n){d=1;i=(i+1)%w.length}setTimeout(go,ms)})()}
const m=document.querySelector('.mail');if(m)m.addEventListener('pointerenter',()=>{const r=m.getBoundingClientRect();for(let i=0;i<18;i++){const p=document.createElement('i');p.className='bit';p.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;background:${i%2?'#3b7bff':'#fff'}`;document.body.append(p);p.animate([{opacity:1},{transform:`translate(${Math.random()*160-80}px,${-Math.random()*130}px)`,opacity:0}],700).onfinish=()=>p.remove()}})})();
