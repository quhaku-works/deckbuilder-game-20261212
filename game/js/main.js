import {newRun,dailySeed,addReward,heal} from './run-state.js'
import {CARD_LIBRARY_96 as cards,upgradeCard} from './data-cards.js'
import {FLOTSAM_LIBRARY_12 as items} from './data-flotsam.js'
import {shuffle} from './rng.js'
import {startBattle,playCard,endTurn} from './combat.js'
import {renderCombat} from './render-combat.js'
import {renderMap,reachable} from './render-map.js'
import {renderReward,renderRoom} from './render-reward.js'
import {renderEnd,scoreRun} from './render-end.js'
import {drownedLighthouse} from './seascape.js'
import {cardFace,flotsam,pitch} from './ui.js'
import {icon} from './icons.js'
import {blip,toggleMute,muted} from './audio.js'

const stage=document.querySelector('#stage'),screen=document.querySelector('#screen'),overlay=document.querySelector('#overlay')
const params=new URLSearchParams(location.search)
let run,battle,view,room,choices,played,frozen,timer,fresh,best=0
try{best=Number(localStorage.tidekeeperBest)||0}catch{}
function fit(){stage.style.setProperty('--scale',Math.min(innerWidth/1280,innerHeight/800))}
window.onresize=fit
fit()
document.querySelector('#ocean').innerHTML=drownedLighthouse()

function show(next=view){
 view=next
 const screens={
  title:()=>`<div class="layer title">${icon('tower')}<h1>TIDEKEEPER</h1><p>${pitch}</p>
   <div class="row"><button class="gold" data-do="start">START RUN</button><button data-do="daily">DAILY SEED</button><button data-do="help">HOW TO PLAY</button></div>BEST ${best}</div>`,
  map:()=>renderMap(run),
  combat:()=>renderCombat(run,battle,played,frozen),
  room:()=>renderRoom(run,room,choices[0]),
  reward:()=>renderReward(run,choices,false),
  items:()=>renderReward(run,choices,true),
  victory:()=>renderEnd(run,true,best,fresh),
  defeat:()=>renderEnd(run,false,best,fresh)
 }
 screen.innerHTML=screens[next]()
}
function enterRoom(index){
 if(!reachable(run,index))return
 room=run.map[run.floor-1][index].type
 run.path.push(index)
 if(room==='TREASURE')return offerItems()
 if(['EVENT','REST'].includes(room)){
  choices=shuffle(cards,run.rng)
  return show('room')
 }
 const id=Math.floor(run.rng()*20)
 const ids=room==='BOSS'?[23]:room==='ELITE'?[20+id%3]:run.floor>3&&run.rng()<.24?[id,(id+5)%20]:[id]
 battle=startBattle(run,ids)
 played=null
 show('combat')
}
function advance(){
 run.floor++
 show('map')
}
function offerItems(){
 choices=shuffle(items.filter(c=>!run.items.includes(c.id)),run.rng).slice(0,3)
 if(!choices.length)return advance()
 show('items')
}
function finish(won,preview=false){
 const score=scoreRun(run,won)
 fresh=preview||score>best
 if(fresh){
  best=score
  if(!preview)try{localStorage.tidekeeperBest=best}catch{}
 }
 show(won?'victory':'defeat')
}
function winBattle(){
 run.wins++
 if(run.items.includes(7))heal(run,6)
 if(room==='BOSS')return finish(true)
 choices=[0,32,64].map(start=>shuffle(cards.slice(start,start+32),run.rng)[0])
 show('reward')
}
function respond(action,i){
 if(action==='mute'){
  toggleMute()
  const sound=screen.querySelector('[data-do="mute"]')
  if(sound)sound.innerHTML=icon(muted?'mute':'sound')
  return
 }
 blip(action==='play'?240:480)
 if(action==='close'){overlay.innerHTML='';return}
 if(action==='help'){
  overlay.innerHTML=`<h2>HOW TO PLAY</h2>
  <p>Climb 15 floors. Pick a gold room. Choose a foe, then click cards or press 1–5. Hover to inspect effects. E or Space ends your turn. M toggles sound.</p>
  <p>Spend 3 LAMP per turn. SHELL absorbs incoming hits until your next turn. Each foe performs its NOW move. SWELL adds damage to later hits. CALL brings a companion or gives it +2 damage.</p>
  <p>WET multiplies hits by 1.5, rounded down. High TIDE adds 4 before WET. Low TIDE adds one WET turn. The arrow shows the next shift.</p>
  <p>Five cards arrive each turn. At nine cards your hand is full. DRIFT refills an empty CHART. Burn lasts one battle. Select the deck to inspect FLOTSAM.</p>
  <button data-do="close">CLOSE</button>`
  return
 }
 if(['deck','upgrade','remove','CHART','DRIFT'].includes(action)){
  const list=action==='CHART'?battle.chart:action==='DRIFT'?battle.drift:run.deck
  const pick=['upgrade','remove'].includes(action)
  overlay.innerHTML=`<h2>${action.toUpperCase()} ${list.length}</h2>${flotsam(run)}
  <div class="grid">${list.map((card,j)=>cardFace(card,pick?action+'Card:'+j:'','mini')).join('')}</div><button data-do="close">CLOSE</button>`
  return
 }
 if(action==='start'||action==='daily'){
  run=newRun(action==='daily'?dailySeed():Number(params.get('seed')??Date.now()))
  return show('map')
 }
 if(action==='room')return enterRoom(i)
 if(view==='combat'){
  if(action==='play'){
   const result=playCard(run,battle,i)
   if(!result)return
   clearTimeout(timer)
   frozen=false
   played=result
   if(!battle.enemies.length)return winBattle()
   const previous=[...screen.querySelectorAll('.bar i')].map(el=>el.style.width)
   show()
   screen.querySelectorAll('.bar i').forEach((el,j)=>el.animate([{width:previous[j]},{width:el.style.width}],300))
   timer=setTimeout(()=>{played=null;if(view==='combat')show()},740)
   return
  }
  if(action==='target')battle.target=i
  if(action==='end'){
   endTurn(run,battle)
   if(!run.hp)return finish(false)
  }
  played=null;frozen=false
  return show()
 }
 if(view==='reward'||view==='items'){
  if(action==='take'){
   if(view==='items')run.items.push(choices[i].id)
   else addReward(run,choices[i])
  }
  if(view==='reward'&&room==='ELITE')return offerItems()
  return advance()
 }
 if(view==='room'){
  if(action==='heal')heal(run,21)
  if(action==='trade'){
   run.hp=Math.max(0,run.hp-6)
   return run.hp?offerItems():finish(false)
  }
  if(action==='gift')addReward(run,choices[0])
  if(action==='upgradeCard')run.deck[i]=upgradeCard(run.deck[i])
  if(action==='removeCard')run.deck.splice(i,1)
  overlay.innerHTML=''
  advance()
 }
}
stage.onclick=event=>{
 const button=event.target.closest('[data-do]')
 if(!button||button.disabled)return
 const [action,i]=button.dataset.do.split(':')
 respond(action,Number(i))
}
window.onkeydown=e=>{
 const key=e.key.toLowerCase()
 if(key==='m')return respond('mute')
 if(overlay.innerHTML)return key==='escape'&&respond('close')
 if(view!=='combat'||e.repeat)return
 if(key==='e'||key===' '){e.preventDefault();respond('end')}
 if(/^[1-5]$/.test(key))respond('play',Number(key)-1)
}
function stageShot(shot){
 if(!['cover','boss','map','reward','victory'].includes(shot))return show('title')
 run=newRun(Number(params.get('seed')??7))
 run.floor=7;run.hp=54;run.wins=5;run.path=[0,0,0,0,0,0];run.items=[0,1,7]
 run.deck.push(...[33,42,36,61,72,80].map(i=>cards[i]))
 room='BATTLE'
 if(shot==='map')return show('map')
 run.path.push(0)
 if(shot==='reward'){choices=[cards[19],cards[39],cards[69]];return show('reward')}
 run.deck.push(...[43,55,64,79,20,14].map(i=>cards[i]))
 if(shot==='victory'){
  run.floor=15;run.wins=11;run.items.push(4,8,9)
  return finish(true,true)
 }
 const boss=shot==='boss'
 run.items=[7]
 run.deck.splice(18,6,...[39,27,15,36,17].map(id=>cards[id]))
 if(boss){
  room='BOSS'
  run.floor=15
  run.deck.push(cards[36])
 }
 battle=startBattle(run,[boss?23:0])
 if(boss){
  battle.tide=0
  const foe=battle.enemies[0]
  Object.assign(foe,{changed:true,hp:68,pattern:foe.phase,index:1,power:4,moves:foe.phase.slice(1,4)})
 }
 const rest=run.deck.slice()
 const hand=boss?[36,36,1,6,27]:[2,0,39,27,15]
 battle.hand=hand.map(id=>rest.splice(rest.indexOf(cards[id]),1)[0])
 battle.chart=rest.splice(0,14)
 battle.drift=rest
 playCard(run,battle,0)
 played=playCard(run,battle,0)
 if(boss)played=null
 frozen=true
 show('combat')
}
stageShot(params.get('shot'))
