import assert from 'node:assert/strict'

const stage={style:{setProperty(){}}},screen={querySelectorAll:()=>[]},overlay={innerHTML:''}
globalThis.document={querySelector:id=>({'#stage':stage,'#screen':screen,'#overlay':overlay,'#ocean':{}})[id]}
Object.assign(globalThis,{window:globalThis,innerWidth:1280,innerHeight:800,localStorage:{}})
async function launch(shot,seed=7){
 globalThis.location={search:'?shot='+shot+'&seed='+seed}
 await import('../game/js/main.js?'+shot+seed)
}
const visible=()=>screen.innerHTML.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()
function click(action){
 assert.ok((screen.innerHTML+overlay.innerHTML).includes('data-do="'+action+'"'),action)
 stage.onclick({target:{closest:()=>({dataset:{do:action}})}})
}
await launch('cover')
console.log(visible())
for(const expected of ['BREAKER 12 x WET 1.5 = 18','LAMP 2/3','22/40','WET x1.5','-18','SHELL 9 SHORT BY 3','CHART 14','DRIFT 6','NOW HIT 12 → SHELL +8 → SWELL +3','HP 54/70','TIDE ↑ STEADY'])assert.ok(visible().includes(expected),expected)
assert.equal(screen.innerHTML.match(/data-do="play:/g).length,4)
click('end')
assert.ok(visible().includes('HP 51/70'))
await launch('map')
for(const type of ['BOSS','BATTLE','ELITE','TREASURE','REST','EVENT','FLOOR 7/15'])assert.ok(visible().includes(type))
await launch('reward')
assert.ok(visible().includes('DECK 18 → 19'))
click('take:1')
assert.ok(visible().includes('DECK 19'))
await launch('victory')
assert.ok(visible().includes('NEW BEST'))
assert.equal(screen.innerHTML.match(/class="card mini/g).length,24)
console.log('PASS four staged screen states')
let won=false
for(let seed=1;seed<=12&&!won;seed++){
 await launch('',seed)
 click('help');click('close');click('start')
 for(let steps=0;steps<600;steps++){
  if(screen.innerHTML.includes('RESTART'))break
  const buttons=[...screen.innerHTML.matchAll(/<button([^>]*)>/g)].map(m=>m[1]).filter(s=>!s.includes('disabled'))
  const options=['room .*TREASURE','room .*REST','room .*EVENT','room .*BATTLE','room ','card .*wet','card .*splash','card .*hit','card .*shell','play:','end"','heal"','gift"','take:2','take:1','take:0','skip"']
  const button=options.map(pattern=>buttons.find(s=>new RegExp(pattern).test(s))).find(Boolean)
  assert.ok(button,visible())
  click(button.match(/data-do="([^"]+)"/)[1])
 }
 console.log('Seed',seed,visible().slice(0,75))
 assert.ok(screen.innerHTML.includes('RESTART'))
 won=visible().includes('VICTORY')
 click('daily')
 assert.ok(visible().includes('FLOOR 1/15'))
}
assert.ok(won)
console.log('PASS full run and daily restart')
