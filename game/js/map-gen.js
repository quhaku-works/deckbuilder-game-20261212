export function generateMap(rng){
 const floors=Array.from({length:15},(_,i)=>{
  const size=i===14?1:2+Math.floor(rng()*3)
  return Array.from({length:size},(_,j)=>{
   const roll=rng()
   const type=i===14?'BOSS':i===13&&!j?'REST':!j||!i?'BATTLE':roll<.28?'EVENT':roll<.53?'REST':roll<.72?'TREASURE':'ELITE'
   return {type,next:[]}
  })
 })
 floors.slice(0,-1).forEach((row,i)=>row.forEach((room,j)=>{
  const next=floors[i+1]
  room.next=next.flatMap((_,k)=>Math.abs((j+.5)/row.length-(k+.5)/next.length)<=.51?[k]:[])
 }))
 return floors
}
