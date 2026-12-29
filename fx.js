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
