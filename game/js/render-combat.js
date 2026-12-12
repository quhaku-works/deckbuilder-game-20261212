import {header,ticker,cardFace} from './ui.js'
import {icon} from './icons.js'
import {abyssalCreature} from './creatures.js'
import {forecast,highBonus,incoming} from './combat.js'

export function renderCombat(run,b,played,frozen){
 const short=incoming(b)-b.shell
 const hit=played?.hits[0]
 const direction=b.tide===4||b.tide>0&&b.direction<0?'FALLING':'RISING'
 const pile=(label,list)=>`<button class="pile ${label}" data-do="${label}"><div>${icon('tower')}</div>${label} ${list.length}</button>`
 return header(run,b)+`
 <section class="battle ${frozen?'paused':''} ${hit?.damage>=18?'quake':''}">
 <div class="lamp">${icon('lamp')} LAMP ${b.lamp}/3</div>
 <div class="status">${b.wet?'WET x1.5 ':''}${b.mark?'MARK +'+b.mark+' ':''}${b.copy?'COPY ×'+b.copy:''}</div>
 <div class="tide">TIDE<div class="meter"><div style="height:${10+20*b.tide}%"></div><span>${b.tide===4||b.tide&&b.direction<0?'↓':'↑'}</span></div>
 ${b.tide===2?'STEADY':direction}<small>${highBonus(b)?'+'+highBonus(b)+' DMG':b.tide<2?'WET +1':''}</small></div>
 <div class="enemies ${b.enemies.length===2?'pair':''}">
 ${b.enemies.map((e,i)=>`<button class="enemy ${b.target===i?'selected':''}" data-do="target:${i}">
 <div class="enemyTitle">${e.name}${e.changed?' II':''} ${e.shell?' • SHELL '+e.shell:''}${e.wet?`<span title="${e.wet} turns">${icon('wet')} WET x1.5</span>`:''}</div>
 ${abyssalCreature(e)}
 ${played?.hits.some(h=>h.foe===e)?`<div class="damage">-${played.hits.filter(h=>h.foe===e).reduce((s,h)=>s+h.loss,0)}</div>`:''}
 <div class="bar"><i style="width:${100*e.hp/e.max}%"></i><b>${e.hp}/${e.max}</b></div>
 <div class="forecast"><label>FORECAST</label><div>${forecast(e).map((m,j)=>j?' → '+m:'<strong>NOW '+m+'</strong>').join('')}</div></div>
 </button>`).join('')}
 <div class="incoming">${incoming(b)?'HIT '+incoming(b)+' INCOMING - SHELL '+b.shell+(short>0?' SHORT BY '+short:' COVERS IT'):'NO HIT INCOMING'}</div></div>
 ${played?`<div class="flight">${cardFace(played.card)}</div>`:''}
 ${hit?`<div class="equation">${played.card.name} ${hit.base}${hit.wet?' x WET 1.5':''} = ${hit.damage}</div>`:''}
 </section>
 <div class="tray">${pile('CHART',b.chart)}
 <div class="hand" style="--w:${Math.min(192,880/b.hand.length-12)}px">${b.hand.map((c,i)=>cardFace(c,'play:'+i,'',c.cost>b.lamp)).join('')}</div>
 <div class="right">${pile('DRIFT',b.drift)}<button class="gold" data-do="end">END TURN</button></div>
 </div>`+ticker
}
