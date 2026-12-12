import {header,pitch,ticker} from './ui.js'
import {icon} from './icons.js'
export function reachable(run,j){
 const i=run.floor-1
 return !i||run.map[i-1][run.path[i-1]].next.includes(j)
}
export function renderMap(run){
 const start=Math.min(6,run.floor-1)
 const x=(i,j)=>640+(j-(run.map[i].length-1)/2)*239
 const y=i=>242+(start+8-i)*57
 let paths='',rooms=''
 run.map.slice(start,start+9).forEach((row,k)=>{
  const i=start+k
  rooms+=`<span class="level" style="top:${y(i)-14}px">${i+1}</span>`
  row.forEach(({type,next},j)=>{
   const active=i===run.floor-1&&reachable(run,j)
   if(k<8)for(const n of next)paths+=`<path d="M${x(i,j)} ${y(i)}L${x(i+1,n)} ${y(i+1)}" stroke="${active?'#ffcf72':'#668b9d'}"/>`
   rooms+=`<button class="room ${type} ${active?'ready':''}" style="left:${x(i,j)}px;top:${y(i)}px" ${active?'data-do="room:'+j+'"':'disabled'}>${icon(type)} ${type}</button>`
  })
 })
 return header(run)+`<div class="map"><p>${pitch}</p><div class="legend">${['BATTLE','ELITE','TREASURE','REST','EVENT','BOSS'].map(type=>`<span class="${type}">${icon(type)} ${type}</span>`).join('')}</div>
 <svg viewBox="0 0 1280 800" stroke-width="3" stroke-dasharray="6 4">${paths}</svg>${rooms}</div>`+ticker
}
