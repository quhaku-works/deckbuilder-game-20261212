import {FOE_LIBRARY_24 as foes} from './data-foes.js'
import {shuffle} from './rng.js'
import {heal} from './run-state.js'

export function startBattle(run,ids){
 const has=id=>run.items.includes(id)
 const b={has,rng:run.rng,turn:1,chart:shuffle(run.deck,run.rng),hand:[],drift:[],target:0,
  enemies:ids.map(id=>spawn(run,id)),tide:has(10)?4:2,direction:1,mark:has(9)?10:0,
  shell:(has(0)?8:0)+(has(4)?3:0),lamp:has(3)?4:3,copy:0,wet:0}
 drawCards(b,has(6)?6:5)
 return b
}
function spawn(run,id){
 const spec=foes[id],max=spec.hp+run.floor*2
 return {...spec,max,hp:max,wet:run.items.includes(1)?2:0,shell:0,power:0,index:0,
  bonus:Math.floor((run.floor-1)/7),moves:spec.pattern.slice(0,3)}
}
export function forecast(enemy){
 let power=enemy.power
 return enemy.moves.map(move=>{
  const n=+move.slice(1)
  if(move[0]==='H')return 'HIT '+(n+power+enemy.bonus)
  if(move[0]==='P')power+=n
  return {P:'SWELL +'+n,S:'SHELL +'+n,R:'HEAL '+n,C:'CALL',W:'WET '+n}[move[0]]
 })
}
export function drawCards(b,count){
 while(count-- && b.hand.length<9){
  if(!b.chart.length)b.chart=shuffle(b.drift.splice(0),b.rng)
  if(!b.chart.length)break
  b.hand.push(b.chart.pop())
 }
}
export const highBonus=b=>b.tide>=3?4+(b.has(5)?2:0):0
export function playCard(run,b,i){
 const card=b.hand[i]
 if(!card||card.cost>b.lamp||!b.enemies.length)return
 b.lamp-=card.cost
 b.hand.splice(i,1)
 const repeat=1+b.copy
 b.copy=0
 const hits=[]
 for(let k=0;k<repeat;k++)
 for(const [kind,n] of Object.entries(card.effects)){
  const target=b.enemies[b.target]
  switch(kind){
   case 'hit':case 'splash':case 'drain':
    for(let j=0;j<(card.effects.times||1);j++)
    for(const foe of kind==='splash'?b.enemies:[target]){
     if(foe.hp<=0)continue
     const base=n+highBonus(b)+b.mark+(b.has(2)?2:0)
     b.mark=0
     const damage=Math.floor(base*(foe.wet?1.5:1))
     const loss=Math.min(foe.hp,Math.max(0,damage-foe.shell))
     foe.hp-=loss
     foe.shell=Math.max(0,foe.shell-damage)
     if(kind==='drain')heal(run,loss)
     hits.push({base,damage,wet:foe.wet,foe,loss})
    }
    break
   case 'shell':b.shell+=n+(b.has(11)?3:0);break
   case 'wet':target.wet+=n+(b.tide<2?1:0);break
   case 'heal':heal(run,n);break
   case 'draw':drawCards(b,n);break
   case 'up':b.tide=Math.min(4,b.tide+n);break
   case 'down':b.tide=Math.max(0,b.tide-n);break
   case 'lamp':case 'copy':case 'mark':b[kind]+=n
  }
 }
 if(!card.effects.burn)b.drift.push(card)
 const selected=b.enemies[b.target]
 b.enemies=b.enemies.filter(e=>e.hp>0)
 b.target=Math.max(0,b.enemies.indexOf(selected))
 return {card,hits}
}
export function incoming(b){
 let wet=b.wet
 return b.enemies.reduce((sum,e)=>{
  const now=forecast(e)[0]
  if(now.startsWith('WET'))wet=true
  return sum+(now.startsWith('HIT')?Math.floor(+now.slice(4)*(wet?1.5:1)):0)
 },0)
}
export function endTurn(run,b){
 for(const e of [...b.enemies]){
  const move=e.moves.shift(),n=+move.slice(1)
  e.wet=Math.max(0,e.wet-1)
  switch(move[0]){
   case 'H':{
    const hit=Math.floor((n+e.power+e.bonus)*(b.wet?1.5:1))
    run.hp=Math.max(0,run.hp-Math.max(0,hit-b.shell))
    b.shell=Math.max(0,b.shell-hit)
    if(!run.hp)return
    break
   }
   case 'P':e.power+=n;break
   case 'W':b.wet+=n+1;break
   case 'S':e.shell+=n;break
   case 'R':e.hp=Math.min(e.max,e.hp+n);break
   case 'C':if(b.enemies.length<2)b.enemies.push(spawn(run,4));else b.enemies[1].power+=2
  }
  if(e.phase&&!e.changed&&e.hp<=e.max/2){
   e.pattern=e.phase;e.index=0;e.changed=true;e.moves=e.phase.slice(0,3)
  }else e.moves.push(e.pattern[(++e.index+2)%e.pattern.length])
 }
 b.turn++
 b.wet=Math.max(0,b.wet-1)
 b.shell=b.has(4)?3:0
 b.lamp=3
 if(b.has(8))heal(run,2)
 if(b.tide===4)b.direction=-1
 if(!b.tide)b.direction=1
 b.tide+=b.direction
 b.drift.push(...b.hand.splice(0))
 drawCards(b,5)
}
