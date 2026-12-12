import assert from 'node:assert/strict'
import {CARD_LIBRARY_96 as cards} from '../game/js/data-cards.js'
import {FOE_LIBRARY_24 as foes} from '../game/js/data-foes.js'
import {FLOTSAM_LIBRARY_12 as items} from '../game/js/data-flotsam.js'
import {seededRandom,shuffle} from '../game/js/rng.js'
import {generateMap} from '../game/js/map-gen.js'
import {newRun,addReward} from '../game/js/run-state.js'
import {startBattle,playCard,endTurn,drawCards,forecast,incoming} from '../game/js/combat.js'
assert.deepEqual([cards.length,foes.length,items.length],[96,24,12])
for(const list of [cards,foes,items])assert.equal(new Set(list.map(x=>x.name)).size,list.length)
console.log('PASS libraries and unique names')
assert.deepEqual(shuffle(cards,seededRandom(7)),shuffle(cards,seededRandom(7)))
console.log('PASS seeded shuffle')
for(let seed=0;seed<100;seed++){
 const map=generateMap(seededRandom(seed))
 assert.equal(map.length,15)
 assert.deepEqual(map[14].map(r=>r.type),['BOSS'])
 for(let i=0;i<14;i++){
  assert.ok(map[i].length>=2&&map[i].length<=4)
  assert.ok(map[i].every(r=>r.next.length))
  assert.deepEqual(new Set(map[i].flatMap(r=>r.next)),new Set(map[i+1].keys()))
 }
}
console.log('PASS 100 connected maps')
const run=newRun(7)
assert.equal(run.deck.length,12)
addReward(run,cards[0])
assert.equal(run.deck.length,13)
console.log('PASS card reward')
run.deck=cards.slice(0,24)
run.floor=7
run.hp=54
const b=startBattle(run,[0])
b.shell=9
b.hand=run.deck.slice(0,5)
b.chart=run.deck.slice(5,19)
b.drift=run.deck.slice(19)
const foe=b.enemies[0]
foe.wet=2
assert.deepEqual(forecast(foe),['HIT 12','SHELL +8','SWELL +3'])
assert.deepEqual([foe.hp,b.lamp],[40,3])
assert.equal(playCard(run,b,0).hits[0].damage,18)
assert.deepEqual([foe.hp,b.lamp,b.hand.length,b.chart.length,b.drift.length],[22,2,4,14,6])
console.log('PASS BREAKER 12 x WET 1.5 = 18, lamp and piles')
endTurn(run,b)
assert.deepEqual([run.hp,b.hand.length,b.lamp,forecast(foe)[0]],[51,5,3,'SHELL +8'])
console.log('PASS HIT through SHELL, forecast and refill')
b.drift.push(...b.chart.splice(0))
drawCards(b,1)
assert.deepEqual([b.hand.length,b.drift.length,b.chart.length],[6,0,18])
console.log('PASS reshuffle')
for(const card of cards){
 const fight=startBattle(run,[23,2])
 fight.hand=[card]
 playCard(run,fight,0)
 assert.ok(fight.enemies.every(e=>Number.isFinite(e.hp)))
}
console.log('PASS all 96 cards playable')
const pair=startBattle(run,[2,0])
assert.equal(incoming(pair),18)
const before=run.hp
endTurn(run,pair)
assert.equal(before-run.hp,18)
console.log('PASS first foe applies WET before second foe hits')
const combo=startBattle(run,[23])
combo.tide=1
combo.hand=[cards[2],cards[46],cards[68],cards[0]]
for(let step=0;step<3;step++)playCard(run,combo,0)
assert.equal(combo.enemies[0].wet,3)
assert.equal(combo.tide,3)
assert.deepEqual(playCard(run,combo,0).hits.map(h=>h.loss),[24,24])
assert.deepEqual(combo.drift.map(c=>c.id),[2,46,0])
assert.ok(run.deck.includes(cards[0]))
console.log('PASS low tide WET, high tide HIT, copy and burn')
combo.enemies[0].hp=55
endTurn(run,combo)
assert.deepEqual(forecast(combo.enemies[0]),['SWELL +4','HIT 21','HIT 17'])
console.log('PASS second boss phase and projected SWELL')
