import {cardFace,flotsam,itemIcon,describe as cardFaceText} from './ui.js'
export function renderReward(run,choices,items){
 return `<div class="layer"><h1>CHOOSE 1</h1>
 <div>${items?'FLOTSAM':'DECK '+run.deck.length+' → '+(run.deck.length+1)}</div>
 <div class="row">${choices.map((c,i)=>items?`<button class="choice" data-do="take:${i}">${itemIcon(c.id)}<br>${c.name}<p>${c.text}</p></button>`:cardFace(c,'take:'+i,'large')).join('')}</div>
 ${flotsam(run)}<button data-do="skip">SKIP</button></div>`
}
export function renderRoom(run,type,card){
 const rest=type==='REST'
 return `<div class="layer"><h1>${rest?'REST':'THE BELL DIVER'}</h1>
 <p>HP ${run.hp}/70　 ·　 DECK ${run.deck.length}</p>
 ${rest?'':'<p>A diver surfaces with a brass bell full of memories. Which will you keep?</p>'}
 <div class="row">${rest?`<button class="choice" data-do="heal">MEND<p>Heal 30% of max HP</p></button>
 <button class="choice" data-do="upgrade">UPGRADE<p>Improve a card</p></button>`:`
 <button class="choice" data-do="gift">SALVAGE<p>Gain ${card.name}<br>${card.cost} LAMP • ${cardFaceText(card)}</p></button>
 <button class="choice" data-do="trade" ${run.items.length===12?'disabled':''}>BARGAIN<p>Lose 6 HP to choose FLOTSAM</p></button>
 <button class="choice" data-do="remove" ${run.deck.length<2?'disabled':''}>FORGET<p>Remove a card</p></button>`}</div></div>`
}
