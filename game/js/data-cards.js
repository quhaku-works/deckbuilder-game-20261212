export const CARD_LIBRARY_96 = [
 ['Breaker',1,{hit:12}],['Carapace',1,{shell:10}],['Sea Mist',0,{wet:2}],['Riptail',1,{hit:7,times:2}],['Sounding',1,{draw:3}],
 ['Wake',0,{hit:5}],['Skiff',0,{shell:4}],['Dunefall',1,{down:2,hit:11}],['Highwater',1,{up:2,shell:8}],
 ['Whitecap',1,{splash:8}],['Inkline',0,{mark:6}],['Gulp',1,{drain:6}],['Cove',2,{shell:19}],
 ['Rill',0,{draw:1,up:1}],['Seal Oil',0,{lamp:1,burn:true}],['Capsize',2,{hit:25}],['Trawl',1,{hit:9,draw:1}],
 ['Crust',1,{shell:7,mark:4}],['Reef',1,{wet:2,shell:6}],['Longshore',2,{splash:17}],['Sinker',2,{hit:8,times:3}],
 ['Salt Lace',0,{wet:1,draw:1}],['Spindrift',1,{wet:2,hit:7}],['Kelpline',1,{shell:8,draw:1}],['Gale',3,{hit:39}],
 ['Bailer',0,{down:1,shell:5}],['Breach',2,{mark:10,hit:15}],['Whelk',1,{shell:12,down:1}],['Frostwake',1,{hit:8,shell:4}],
 ['Rain Net',2,{wet:3,draw:2,shell:9}],['Outflow',0,{splash:4}],['Sandglass',1,{draw:2,down:2}],
 ['Sunken Bell',2,{splash:20,up:1}],['Blue Hour',0,{wet:2,mark:4}],['Mirror Bay',1,{copy:1}],['Sea Silk',0,{shell:6,draw:1}],
 ['Coral Fan',1,{shell:13}],['Thundercap',2,{hit:16,times:2}],['Lampfish',0,{lamp:1,draw:1,burn:true}],['Fogbank',1,{wet:3,shell:11}],
 ['Moonmilk',1,{heal:9,burn:true}],['Salt Teeth',1,{drain:9}],['Oar Dance',1,{hit:5,times:3}],['Pearl Dust',0,{mark:10}],
 ['Star Pool',1,{up:3,draw:2}],['Gannet',2,{hit:27,draw:1}],['Bell Buoy',0,{up:2,shell:5}],['Storm Eye',2,{shell:21,draw:2}],
 ['Glacier',3,{shell:34,hit:17}],['Loam',1,{down:3,shell:14}],['Tern',1,{hit:12,draw:2}],['Keel Song',0,{down:2,draw:2}],
 ['Glass Eel',1,{wet:2,drain:7}],['Shorebird',2,{shell:14,splash:10}],['Cinder',0,{hit:16,burn:true}],['Slipway',1,{mark:14,draw:1}],
 ['Squall',1,{splash:12}],['Ghost Crab',2,{shell:15,hit:14}],['Surge',2,{up:3,hit:23}],['Minnows',0,{hit:3,times:2}],
 ['Salt Bloom',1,{lamp:2,burn:true}],['Black Sand',1,{wet:3,mark:10}],['Pearl Rain',2,{splash:14,heal:5,burn:true}],['Backwash',0,{draw:3,burn:true}],
 ['King Tide',3,{up:4,splash:44}],['Dawn Choir',0,{lamp:2,draw:2,burn:true}],['Sea Crown',2,{shell:28,wet:3}],['Star Whale',3,{drain:31,burn:true}],
 ['Echo Cave',0,{copy:1,burn:true}],['Foam Choir',1,{hit:5,times:5}],['Deep Choir',2,{wet:3,hit:21}],['Glimmer',0,{heal:10,burn:true}],
 ['Night Surf',2,{splash:26,draw:1}],['Sundiver',1,{up:4,hit:18}],['Tidepool',1,{down:4,wet:4,draw:3}],['Red Moon',3,{hit:20,times:3}],
 ['Fathom',0,{mark:18,draw:1}],['Iron Kelp',1,{shell:17,draw:1}],['Foghorn',1,{wet:4,splash:14}],['Sea Vault',0,{shell:14,burn:true}],
 ['Ice Shelf',2,{shell:30}],['Halflight',1,{lamp:3,draw:1,burn:true}],['Drumfish',2,{hit:10,times:4}],['Whalefall',3,{hit:64}],
 ['Oyster Bed',2,{shell:25,heal:12,burn:true}],['Silver Shoal',1,{splash:18}],['Ghost Light',1,{copy:2,burn:true}],['Cloudburst',0,{wet:3,hit:8}],
 ['Dusk Pearl',2,{drain:17,draw:1}],['Sea Gate',2,{shell:20,hit:21}],['Stormglass',1,{draw:4,shell:9}],['Rock Choir',0,{up:4,draw:2}],
 ['Cold Snap',1,{down:4,hit:22}],['Twin Suns',2,{lamp:3,copy:1,burn:true}],['Solar Wake',1,{heal:15,hit:16,burn:true}],['Abyss',3,{wet:4,splash:38}]
].map(([name,cost,effects],id)=>({name:name.toUpperCase(),cost,effects,id,rarity:['COMMON','UNCOMMON','RARE'][id>>5]}))

export function upgradeCard(card){
 const effects={...card.effects}
 for(const key in effects) if(!['burn','times'].includes(key)) effects[key]+=effects[key]>=5?4:1
 return {...card,name:card.name+'+',effects}
}
