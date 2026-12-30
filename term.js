(()=>{
// secret command: pixelate the screen, play the sound, switch pages when it ends
const snd=new Audio('challenger.mp3');snd.preload='auto';snd.volume=.35;let cover=null,frame=0,timer=0;
function challenger(){if(cover)return;
// start downloading the KOF page's files while the animation plays
['kof.css','kof.js'].forEach(f=>{const l=document.createElement('link');l.rel='prefetch';l.href=f;document.head.append(l)});
['logo.png','portrait-iori.png','portrait-ryo.png','portrait-kula.png'].forEach(f=>{new Image().src='https://pub-bbb2914862e94adcacaaaa40463cb448.r2.dev/kof-media/'+f});
const c=cover=document.createElement('canvas'),x=c.getContext('2d'),size=24,W=c.width=Math.ceil(innerWidth/size),H=c.height=Math.ceil(innerHeight/size);
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:100;image-rendering:pixelated';c.setAttribute('aria-hidden','true');document.body.append(c);document.activeElement.blur();
const cells=Array.from({length:W*H},(_,i)=>i).sort(()=>Math.random()-.5),still=matchMedia('(prefers-reduced-motion:reduce)').matches,colors=['#050506','#050506','#050506','#0b1533','#3b7bff','#ff5a3c'];
let n=0,start=0;const step=now=>{start=start||now;const q=still?1:Math.min((now-start)/1200,1);
for(const end=Math.floor(q*cells.length);n<end;n++){x.fillStyle=colors[Math.floor(Math.random()*colors.length)];x.fillRect(cells[n]%W,Math.floor(cells[n]/W),1,1)}
if(q<1)frame=requestAnimationFrame(step);else{c.style.transition='filter 1s';c.style.filter='brightness(0)'}};frame=requestAnimationFrame(step);
let gone=false;const go=()=>{if(!gone){gone=true;location.href='kof.html'}};
// if the sound can't play, still move on
const fail=()=>{timer=setTimeout(go,1500)};
snd.onended=go;
// switch pages half a second before the sound ends
snd.onplaying=()=>{clearTimeout(timer);if(Number.isFinite(snd.duration))timer=setTimeout(go,Math.max(0,snd.duration-snd.currentTime-.5)*1000)};snd.onerror=fail;snd.currentTime=0;snd.play().catch(fail)}
// coming back with the browser's Back button: clear the cover
addEventListener('pageshow',()=>{if(cover){cancelAnimationFrame(frame);clearTimeout(timer);snd.pause();cover.remove();cover=null}});
const cmds={help:'Commands:\n  help\n  skills\n  projects\n  school\n  contact\n  soundcloud\n  instagram\n  youtube\n  invoice\n  kof 2002\n  clear',projects:'Proxmox cluster, Active Directory access, SQL data work, 3 gaming PCs, gates and cameras, website hosting, cartridge battery replacement, controller joystick replacement, console modding',skills:'Cisco (basic), Packet Tracer, Wireshark, Ubuntu, Ubuntu Server, Windows, Windows Server, Active Directory, Remote Desktop, Proxmox, VMware, VirtualBox, SQL Server, Cloudflare Pages and R2, GitHub, soldering, console repair and modding',school:'2027, TSTC, Waco, TX',contact:'andysolis000@gmail.com'};
const out=document.getElementById('out');out.textContent='';
document.getElementById('cmd').onkeydown=e=>{if(e.key!=='Enter')return;const v=e.target.value.trim().toLowerCase().replace(/\s+/g,' ');e.target.value='';const links={instagram:'https://www.instagram.com/duckyandy.sns/',youtube:'https://www.youtube.com/@duckyandy'};
if(Object.hasOwn(links,v)){out.append('> '+v+'\n');const a=document.createElement('a');a.href=links[v];a.target='_blank';a.rel='noopener';a.textContent=links[v];out.append(a,'\n');out.scrollTop=out.scrollHeight;window.open(links[v],'_blank','noopener');return}
if(v==='invoice'){location.href='invoice.html';return}if(v==='soundcloud'){location.href='soundcloud.html';return}if(v==='kof 2002'||v==='kof2002'){out.append('> '+v+'\nHere comes a new challenger!\n');out.scrollTop=out.scrollHeight;challenger();return}if(v==='clear')out.textContent='';else out.append('> '+v+'\n'+(Object.hasOwn(cmds,v)?cmds[v]:'Unknown command. Try help.')+'\n');out.scrollTop=out.scrollHeight}})();
