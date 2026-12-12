export function seededRandom(seed){
 let state=Number(seed)>>>0
 return ()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296)
}
export function shuffle(list,rng){
 const out=list.slice()
 for(let i=out.length-1;i>0;i--){
  const j=Math.floor(rng()*(i+1))
  ;[out[i],out[j]]=[out[j],out[i]]
 }
 return out
}
