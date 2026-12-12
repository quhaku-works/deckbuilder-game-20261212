import {cardFace,flotsam} from './ui.js'
export const scoreRun=(run,won)=>run.floor*100+run.wins*150+run.items.length*80+run.hp*10+(won?1500:0)
export function renderEnd(run,won,best,fresh){
 const score=scoreRun(run,won)
 const grade=score>=4400?'S':score>=3200?'A':score>=1800?'B':'C'
 return `<div class="layer"><h1>${won?'VICTORY':'DEFEAT'}　 ·　 ${grade}</h1>
 <div class="row">FLOOR ${run.floor}/15　 SCORE ${score}　 <span class="TREASURE">${fresh?'NEW BEST':'BEST'} ${best}</span></div>
 <div class="row">FINAL DECK ${run.deck.length}　 ${flotsam(run)}</div>
 <div class="grid">${run.deck.map(c=>cardFace(c,'','mini')).join('')}</div>
 <div class="row"><button class="gold" data-do="start">RESTART</button><button data-do="daily">DAILY SEED</button></div></div>`
}
