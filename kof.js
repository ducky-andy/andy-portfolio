(()=>{const $=id=>document.getElementById(id);
// maps behind the page, in a new random order on every refresh
const maps=Array.from({length:16},(_,i)=>i+1);
for(let i=maps.length-1;i>0;i--){const r=Math.floor(Math.random()*(i+1));[maps[i],maps[r]]=[maps[r],maps[i]]}
// two of them fill the screen. maps 9, 10 and 11 have a dark ceiling band that gets trimmed
maps.slice(0,2).forEach(m=>{const d=document.createElement('div'),i=new Image();d.className=[9,10,11].includes(m)?'map trim':'map';i.alt='';i.src=`https://pub-bbb2914862e94adcacaaaa40463cb448.r2.dev/kof-media/stage${m}.gif`;d.append(i);$('stages').append(d)});
// sounds: kof-media/sfx/<fighter>/, files named like p15_00000.wav. [prefix, how many]
const sfx={iori:['p15',38],ryo:['p0f',22],kula:['p24',57]},last={},voice=new Audio();
// random pick that never repeats the last sound or plays the next number in line
function play(f){const [pre,total]=sfx[f],p=last[f];let n;
do n=Math.floor(Math.random()*total);while(n===p||n===p+1);
last[f]=n;voice.src=`https://pub-bbb2914862e94adcacaaaa40463cb448.r2.dev/kof-media/sfx/${f}/${pre}_${String(n).padStart(5,'0')}.wav`;voice.play().catch(()=>{})}
// click a picture: sprite replaces it and a sound plays. click again: picture returns
document.querySelectorAll('.face').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);if(on)play(b.dataset.f)});
// add more names here for more clips
const clips=['clip1','clip2','clip3','clip4','clip5','clip6','clip7','clip8'];let k=0;
function show(){const n=clips[k],box=$('screen');$('count').textContent=`Clip ${k+1} of ${clips.length}`;
const v=document.createElement('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.poster=`https://pub-bbb2914862e94adcacaaaa40463cb448.r2.dev/kof-media/${n}.jpg`;v.onplay=()=>{if(!$('music').textContent.includes('off'))$('music').click()};
v.onerror=()=>{const g=new Image();g.alt=n;g.onload=()=>v.replaceWith(g);g.onerror=()=>v.replaceWith(`Clip ${clips.indexOf(n)+1} goes here`);g.src=`https://pub-bbb2914862e94adcacaaaa40463cb448.r2.dev/kof-media/${n}.gif`};
v.src=`https://pub-bbb2914862e94adcacaaaa40463cb448.r2.dev/kof-media/${n}.mp4`;box.replaceChildren(v)}
document.querySelectorAll('.arrow').forEach(b=>b.onclick=()=>{k=(k+Number(b.dataset.d)+clips.length)%clips.length;show()});show();
const song=new Audio('https://pub-bbb2914862e94adcacaaaa40463cb448.r2.dev/kof-media/music.mp3'),mb=$('music');song.loop=true;song.volume=.5;
$('vol').oninput=e=>song.volume=e.target.value/100;
$('volbtn').onclick=e=>{const p=$('panel');p.hidden=!p.hidden;e.target.setAttribute('aria-expanded',!p.hidden)};
mb.onclick=()=>{if(song.paused)song.play().then(()=>mb.textContent='♪ Music: on').catch(()=>mb.textContent='Music did not play');else{song.pause();mb.textContent='♪ Music: off'}}
// start the music when the page opens. if the browser blocks it, start on the first click or key press
const events=['click','keydown'];
const stopWaiting=()=>events.forEach(e=>removeEventListener(e,first,true));
const start=()=>song.play().then(()=>{mb.textContent='♪ Music: on';stopWaiting()});
// the music button and the videos handle themselves
function first(e){if(e.target.closest&&e.target.closest('#music,#screen'))return stopWaiting();start().catch(()=>{})}
start().catch(()=>events.forEach(e=>addEventListener(e,first,true)));
})();
