import {icon} from './icons.js'
import {FLOTSAM_LIBRARY_12 as items} from './data-flotsam.js'
import {CARD_LIBRARY_96} from './data-cards.js'
import {FOE_LIBRARY_24} from './data-foes.js'
import {muted} from './audio.js'

export const pitch="You are the keeper of a drowned lighthouse; your lamp is your energy, the tide is your weapon, and every foe's next three moves are forecast like weather."
export const ticker=`<footer>✦　 ${CARD_LIBRARY_96.length} CARDS　 -　 ${FOE_LIBRARY_24.length} FOES　 -　 ${items.length} FLOTSAM　 -　 15 FLOORS　 -　 DAILY SEED　 ✦</footer>`
export const itemIcon=id=>`<span class="item" style="color:hsl(${id*43+34} 96% 72%)" title="${items[id].name} • ${items[id].text}">${icon(['ELITE','wet','hit','lamp','shell','up','draw','heal','tower','mark','copy','TREASURE'][id])}</span>`
export const flotsam=run=>`<div class="items">FLOTSAM ${run.items.map(itemIcon).join('')||'—'}</div>`
export function header(run,b){
 return `<header><strong>${icon('tower')} TIDEKEEPER</strong><span>FLOOR ${run.floor}/15</span><span class="health">HP ${run.hp}/70<i style="width:${100*run.hp/70}%"></i></span>
 ${b?`<span class="guard">${icon('shell')} SHELL ${b.shell}</span>`:`<button data-do="deck">DECK ${run.deck.length}</button>`}
 ${b?`<button data-do="deck">${icon('draw')}</button>`:flotsam(run)}
 <button data-do="help">?</button><button data-do="mute" title="Sound (M)">${icon(muted?'mute':'sound')}</button></header>`
}
export function describe(card){
 const e=card.effects
 return Object.entries(e).map(([k,n])=>({hit:'HIT '+n+(e.times?' × '+e.times:''),shell:'Gain '+n+' SHELL',wet:'Apply WET for '+n+' turns',splash:'HIT all foes for '+n,drain:'HIT '+n+' and heal HP lost by foe',draw:'Draw '+n,lamp:'Gain '+n+' LAMP',up:'Raise TIDE by '+n,down:'Lower TIDE by '+n,mark:'Next hit +'+n,copy:'Repeat next card '+n+'×',burn:'Burn for this battle',heal:'Heal '+n+' HP'})[k]).filter(Boolean).join(' • ')
}
export function cardFace(card,action='',mode='',disabled=false){
 const e=card.effects,key=Object.keys(e)[0],kind=Object.keys(e).find(k=>['hit','splash','shell','drain'].includes(k))||key
 const tag=action?'button':'div'
 return `<${tag} class="card ${mode} ${card.rarity} ${kind}" ${action?'data-do="'+action+'"':''} ${disabled?'disabled':''} title="${describe(card)}">
 <b>${card.cost}</b><div class="art">${icon(kind)}</div>
 <div class="name" style="--letters:${card.name.length}">${card.name}</div><div class="value">${kind.toUpperCase()} <em>${e[kind]}${e.times?'×'+e.times:''}</em></div>
 ${mode==='large'?`<p>${describe(card)}</p><small>${card.rarity}</small>`:''}</${tag}>`
}
