import {auditions} from './auditions-data.js';

const player = new Audio();
player.preload = 'none';
let control;
let track;
let counter;
let meter;
let symbol;
let nameLabel;
let playingId;
const time = seconds => Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');

function sync() {
  if (!control || !track) return;
  const playing = !player.paused && !player.ended;
  const duration = player.getAttribute('src')===track.path && Number.isFinite(player.duration) ? player.duration : track.duration;
  const current = player.currentTime || 0;
  meter.style.width = Math.min(100,100*current/duration)+'%';
  counter.textContent = time(playing || current>0 && !player.ended ? current : duration);
  symbol.textContent = playing ? 'Ⅱ' : '▶';
  nameLabel.textContent = (playing?'Pause':'Listen')+' · '+track.title;
  control.setAttribute('aria-label', (playing ? 'Pause ' : 'Listen to ')+track.title);
  control.setAttribute('aria-pressed',String(playing));
}
for(const event of ['playing','pause','ended','timeupdate','loadedmetadata']) player.addEventListener(event,sync);

export function stopAudition() {
  player.pause();
  if (player.currentTime) player.currentTime=0;
}
export function makeAudition(id) {
  if (playingId!==id) {
    stopAudition();
    player.removeAttribute('src');
    playingId=id;
  }
  track=auditions[id];
  control=null;
  if (!track) return null;
  control=document.createElement('button');
  control.type='button';
  control.className='audition';
  symbol=document.createElement('span');
  symbol.className='audition-symbol';
  symbol.setAttribute('aria-hidden','true');
  nameLabel=document.createElement('span');
  nameLabel.className='audition-name';
  counter=document.createElement('small');
  counter.className='audition-time';
  counter.setAttribute('aria-hidden','true');
  meter=document.createElement('i');
  meter.className='audition-meter';
  control.append(symbol,nameLabel,counter,meter);
  control.addEventListener('click',async()=>{
    if(!player.paused) {player.pause();return;}
    if(!player.hasAttribute('src')) player.src=track.path;
    if(player.ended) player.currentTime=0;
    try {await player.play();}
    catch(e) {if(e.name!=='AbortError') nameLabel.textContent='Could not play · Try again';}
  });
  sync();
  return control;
}
document.addEventListener('visibilitychange',()=>{if(document.hidden) player.pause();});
