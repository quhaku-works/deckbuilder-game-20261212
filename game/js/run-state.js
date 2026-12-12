import {CARD_LIBRARY_96 as cards} from './data-cards.js'
import {seededRandom} from './rng.js'
import {generateMap} from './map-gen.js'

export function newRun(seed){
 const rng=seededRandom(seed)
 return {seed,rng,map:generateMap(rng),floor:1,path:[],hp:70,items:[],wins:0,
 deck:[0,0,0,1,1,1,2,2,3,4,5,6].map(i=>cards[i])}
}
export const dailySeed=()=>Number(new Date().toISOString().slice(0,10).replaceAll('-',''))
export function addReward(run,card){run.deck.push(card)}
export function heal(run,n){run.hp=Math.min(70,run.hp+n)}
