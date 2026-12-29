const box=document.getElementById('feed'),f=document.createElement('iframe');
f.src='https://w.soundcloud.com/player/?color=%232f6dff&url='+encodeURIComponent(ME.soundcloudUrl);f.title='My SoundCloud tracks';f.height=600;f.allow='autoplay';
// volume slider, talks to the player through SoundCloud's widget API
const row=document.createElement('label');row.className='vol';row.innerHTML='Volume <input type="range" min="0" max="100" value="50"><output>50%</output>';
box.append(f,row);
const range=row.querySelector('input'),out=row.querySelector('output');let player;
const setVol=()=>{out.textContent=range.value+'%';if(player)player.setVolume(Number(range.value))};
range.oninput=setVol;
const api=document.createElement('script');api.src='https://w.soundcloud.com/player/api.js';
api.onload=()=>{player=SC.Widget(f);player.bind(SC.Widget.Events.READY,setVol);player.bind(SC.Widget.Events.PLAY,setVol)};
document.body.append(api);
