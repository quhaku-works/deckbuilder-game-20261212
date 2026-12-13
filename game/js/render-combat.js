import {describe} from './ui.js'
import {icon} from './icons.js'
import {muted} from './audio.js'
import {abyssalCreature} from './creatures.js'
import {forecast,highBonus} from './combat.js'
import {beacon} from './seascape.js'

function face(card,attrs=''){
 const e=card.effects
 const kind=Object.keys(e)[0]
 const tag=attrs?'button':'div'
 const value=e[kind]+(e.times?'×'+e.times:'')
 return `<${tag} class="card crest ${kind}" ${attrs} title="${describe(card)}">
 <b>${card.cost}</b><div class="sigil">${icon(kind)}<strong style="--digits:${value.length}">${value}</strong></div>
 <span style="--letters:${card.name.length}">${card.name}</span></${tag}>`
}

function pile(label,list){
 const top=list.at(-1)
 return `<button class="pile ${label}" data-do="${label}">
 <div>${label==='DRIFT'&&top?icon(Object.keys(top.effects)[0]):icon('tower')}</div>${label} ${list.length}</button>`
}

function enemy(e,i,b,played,frozen){
 const move=forecast(e)[0]
 const wet=b.wet||b.enemies.slice(0,i).some(other=>other.moves[0][0]==='W')
 const intent=move.startsWith('HIT')?icon('hit')+Math.floor(+move.slice(4)*(wet?1.5:1)):move
 const hits=played?.hits.filter(h=>h.foe===e)
 return `<button class="enemy ${b.target===i?'selected':''}" data-do="target:${i}" title="${e.name} • ${move}">
 <div class="intent ${move.startsWith('HIT')?'attack':''}">${intent}</div>
 ${abyssalCreature(e)}
 <div class="afflict">${e.wet?`<span title="WET for ${e.wet} turns">${icon('wet')}x1.5</span>`:''}
 ${e.shell?`<span>${icon('shell')}${e.shell}</span>`:''}</div>
 <div class="bar"><i style="width:${100*e.hp/e.max}%"></i><b>${e.hp}/${e.max}</b></div>
 ${frozen?'':`<div class="foeName">${e.name}${e.changed?' II':''}</div>`}
 ${hits?.length?`<div class="damage">-${hits.reduce((s,h)=>s+h.loss,0)}</div>`:''}
 </button>`
}

export function renderCombat(run,b,played,frozen){
 const hit=played?.hits[0]
 const pair=b.enemies.length>1
 const boss=b.enemies.some(e=>e.phase)
 const level=360+(2-b.tide)*28
 const arrow=b.tide===4||b.tide>0&&b.direction<0?'↓':'↑'
 const hand=b.hand.map((c,i)=>{
  const x=i-(b.hand.length-1)/2
  const angle=b.hand.length<=3?x*10:x*2
  const lift=b.hand.length===3?[-14,6,b.tide===0?2:-28][i]:Math.sin(x*1.6)*15
  return face(c,`data-do="play:${i}" style="--angle:${angle}deg;--lift:${lift}px" ${c.cost>b.lamp?'disabled':''}`)
 }).join('')
 return `<section class="battle ${frozen?'paused':''} ${hit?.damage>=18?'quake':''}" style="--level:${level}px">
 ${beacon(b.lamp,level,b.enemies.some(e=>e.moves[0][0]==='H'),b.shell)}
 <div class="lamp">LAMP ${b.lamp}/3</div>
 <div class="floor">${boss?'<strong>BOSS</strong> ':''}FLOOR ${run.floor}/15</div>
 <div class="playerStatus">HP ${run.hp}/70${b.shell>0?`<div class="wall">${icon('shell')} SHELL ${b.shell}</div>`:''}</div>
 <div class="enemies ${pair?'pair':''}">${b.enemies.map((e,i)=>enemy(e,i,b,played,frozen)).join('')}</div>
 ${played?`<div class="flight">${face(played.card)}</div>`:''}
 ${hit?`<div class="equation">${hit.wet?'WET ':''}${hit.base}${hit.wet?'x1.5':''} = ${hit.damage}</div>`:''}
 <div class="surfHand" style="--w:${Math.min(196,1010/Math.max(1,b.hand.length)-10)}px">${hand}</div>
 <aside class="dock">${pile('CHART',b.chart)}${pile('DRIFT',b.drift)}
 <button class="gold" data-do="end" aria-label="End turn" title="End turn (E)">${frozen?'➜':'END TURN'}</button></aside>
 ${frozen&&boss?'<div class="ebb">LOW TIDE</div>':''}
 ${frozen?'':`<div class="keeper">
 <div>TIDE ${arrow} ${b.tide}/4 ${highBonus(b)?'+'+highBonus(b)+' DMG':b.tide<2?'WET +1':''}</div>
 <div>${b.wet?'WET x1.5 ':''}${b.mark?'MARK +'+b.mark+' ':''}${b.copy?'COPY ×'+b.copy:''}</div>
 <button data-do="deck" title="Deck">${icon('draw')}</button>
 <button data-do="help">?</button>
 <button data-do="mute" title="Sound (M)">${icon(muted?'mute':'sound')}</button></div>`}
 </section>`
}
