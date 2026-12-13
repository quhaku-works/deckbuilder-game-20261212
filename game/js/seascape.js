import {seededRandom} from './rng.js'

export function beacon(lamp,level,attack,wall){
 const rng=seededRandom(73)
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const swell='M-10 600 Q100 485 300 570 T690 590 T1040 545 T1310 590'
 return `<svg class="scene" viewBox="0 0 1280 800" aria-hidden="true">
 <defs>
 <linearGradient id="night" x2="0" y2="1"><stop stop-color="#090e30"/><stop offset=".52" stop-color="#323674"/><stop offset=".85" stop-color="#aa5983"/><stop offset="1" stop-color="#ff996f"/></linearGradient>
 <linearGradient id="deep" x2="0" y2="1"><stop stop-color="#0baaaa"/><stop offset=".29" stop-color="#066385"/><stop offset=".7" stop-color="#082951"/><stop offset="1" stop-color="#030d28"/></linearGradient>
 <linearGradient id="ray"><stop stop-color="#fffed1"/><stop offset=".32" stop-color="#ffcf60" stop-opacity=".9"/><stop offset="1" stop-color="#ff9027" stop-opacity="0"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#fff9ad"/><stop offset="1" stop-color="#ffa627" stop-opacity="0"/></radialGradient>
 <linearGradient id="glass" x2="0" y2="1"><stop stop-color="#fffde1"/><stop offset=".55" stop-color="#ffdf4d"/><stop offset="1" stop-color="#ff780d"/></linearGradient>
 </defs>
 <path fill="url(#night)" d="M0 0H1280V${level}H0Z"/>
 ${repeat(152,i=>`<path transform="translate(${rng()*1280} ${rng()*260}) scale(${.2+rng()*(i%9?.36:1.35)})" fill="#fff4cb" d="M0 -6L1 -1L5 0L1 1L0 6L-1 1L-5 0L-1 -1Z"/>`)}
 <path fill="#fff1bc" d="M1000 69a32 32 0 1 0 39 43q-48 8-39-43"/>
 <g transform="translate(0 ${level})">
 ${repeat(16,()=>`<path transform="translate(${rng()*1500-250} ${-35-rng()*135})" fill="#ec91b3" opacity=".28" d="M0 0l110 -6q15 -14 44 -12q44 -31 78 3l92 6Z"/>`)}
 <path fill="#422e62" d="M0 0V-135L85 -62L234 -35L312 -76L422 -7L560 -44L780 0L1060 -52L1110 -38L1230 -128L1280 -122V0Z"/>
 <path fill="#151d46" d="M0 0V-90L120 -27L191 -52L320 -10L369 -36L500 0H1010L1160 -48L1205 -32L1280 -91V0Z"/>
 <path fill="url(#deep)" d="M0 0H1280V520H0Z"/>
 ${repeat(18,()=>`<path transform="translate(${rng()*1350} 0)" fill="#7efffb" opacity=".07" d="M0 0h${rng()*112}L-120 430Z"/>`)}
 ${repeat(112,()=>`<path transform="translate(${rng()*1280} ${rng()*82})" fill="#a6fff5" opacity="${rng()*.6}" d="M0 0l${rng()*102} -2L18 3Z"/>`)}
 </g>
 <path fill="url(#ray)" d="M158 101L1190 177V665L158 165Z"/>
 <path fill="url(#ray)" d="M158 101L1190 177V192ZM158 160L1190 627V665ZM158 128L1190 321V414Z"/>
 <circle cx="144" cy="137" r="173" fill="url(#glow)"/>
 <g stroke="#0a1029" stroke-width="8" stroke-linejoin="round">
 <path fill="#ec5543" d="M95 180H190L233 409H51Z"/>
 <path fill="#fff4cd" stroke="none" d="M88 239L193 218L201 257L80 281ZM73 316L208 286L216 328L65 361Z"/>
 <path fill="#141537" stroke="none" opacity=".73" d="M94 186H143L120 410H50Z"/>
 <path fill="#091129" d="M0 305L29 333L62 316L112 353L170 339L202 319L231 356L267 366L304 422L200 478L126 459L72 573L0 629Z"/>
 <path stroke="none" fill="#314572" d="M61 321L108 356L48 345L24 399ZM200 326L229 361L265 370L292 414L226 395L177 421L201 383L132 363Z"/>
 <path fill="#18203b" d="M52 170H234L198 197H87ZM74 94H213V169H74Z"/>
 <path fill="none" stroke-width="5" d="M143 44V8M44 171V141H72M214 141H241V171M54 142V168M231 142V168"/>
 <path fill="#c94542" d="M52 96L128 47L143 25L158 47L232 96Z"/>
 <path fill="#ff9952" stroke="none" d="M150 50L164 90H212Z"/>
 <path fill="#471c3c" stroke="none" d="M135 48L113 90H71Z"/>
 <path fill="#ffcf65" stroke-width="4" d="M135 273q8 -12 16 0v25h-16Z"/>
 </g>
 ${repeat(3,i=>`<rect x="${80+i*45}" y="104" width="37" height="57" rx="6" fill="${lamp>i?'url(#glass)':'#172442'}" stroke="${lamp>i?'#fff9b4':'#577193'}" stroke-width="3" style="${lamp>i?'filter:drop-shadow(0 0 12px orange)':''}"/>`)}
 ${wall?`<path d="M246 41Q516 212 265 505Q441 236 246 41" fill="#58ffe0" opacity=".65" stroke="#baffff" stroke-width="7" style="filter:drop-shadow(0 0 15px cyan)"/>`:''}
 ${attack?`<g fill="#ff6159" stroke="#591538" stroke-width="3"><path d="M702 57Q453 0 257 108" fill="none" stroke-width="6" stroke="#ff6861" stroke-dasharray="15 10"/><path d="M240 119L267 82L263 103L285 113Z"/></g>`:''}
 <path d="${swell}V810H-10Z" fill="#063755" opacity=".66"/>
 <path d="${swell}" fill="none" stroke="#54ede2" stroke-width="5"/>
 <path d="${swell}" transform="translate(0 14)" fill="none" stroke="#39afc9" stroke-width="3"/>
 ${repeat(80,()=>`<circle cx="${rng()*1280}" cy="${498+rng()*306}" r="${rng()*6}" fill="none" stroke="#76ede5" stroke-width="2" opacity=".35"/>`)}
 ${repeat(26,i=>`<path transform="translate(${i%2?rng()*220:1280-rng()*260} 810) scale(${.38+rng()})" fill="${i%3?'#041631':'#07506a'}" d="M0 0Q-36 -66 -8 -115Q4 -139 -20 -187Q33 -149 12 -100Q-6 -56 30 0"/>`)}
 </svg>
 <svg class="surface" style="top:${level-30}px" viewBox="0 0 1280 114" aria-hidden="true">
 <path fill="#0bbdcc" opacity=".36" d="M0 30H1280V114H0Z"/>
 <path stroke="#98fff2" stroke-width="5" fill="#34ddd9" d="M0 30${repeat(16,()=>'q20 -8 40 0t40 0')}"/>
 ${repeat(58,()=>`<ellipse cx="${rng()*1280}" cy="${32+rng()*18}" rx="${rng()*27}" ry="2" fill="#eaffff" opacity=".7"/>`)}
 </svg>`
}

export function drownedLighthouse(){
 const rng=seededRandom(962)
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 return `<svg class="scene" viewBox="0 0 1280 800" aria-hidden="true">
 <defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#091632"/><stop offset=".48" stop-color="#285582"/><stop offset=".81" stop-color="#e77c70"/><stop offset="1" stop-color="#ffcf80"/></linearGradient>
 <linearGradient id="water" x2="0" y2="1"><stop stop-color="#209caa"/><stop offset=".32" stop-color="#0a3856"/><stop offset="1" stop-color="#051323"/></linearGradient>
 <radialGradient id="aura"><stop stop-color="#fff4af"/><stop offset=".27" stop-color="#ffad31" stop-opacity=".8"/><stop offset="1" stop-color="#ff7634" stop-opacity="0"/></radialGradient>
 <linearGradient id="beam"><stop stop-color="#fffdb0"/><stop offset="1" stop-color="#ffd565" stop-opacity="0"/></linearGradient>
 </defs>
 <path fill="url(#sky)" d="M0 0H1280V365H0Z"/>
 ${repeat(160,()=>`<circle cx="${rng()*1280}" cy="${rng()*282}" r="${rng()*1.6}" fill="#fff6c6"/>`)}
 <circle cx="190" cy="267" r="121" fill="url(#aura)"/><circle cx="190" cy="267" r="88" fill="#ffda90"/>
 ${repeat(27,i=>`<path transform="translate(${rng()*1500-210} ${165+rng()*180}) scale(${.3+rng()})" fill="${i%2?'#483869':'#ef8681'}" opacity=".5" d="M0 0L94 -5Q116 -19 151 -12Q178 -40 219 -15L243 -12L238 -9L320 0Z"/>`)}
 <path fill="#3b395c" d="M0 268L91 348L261 335L292 312L327 331L381 286L391 294L442 256L600 355L680 298L774 359L1110 308L1220 319L1280 238V367H0Z"/>
 <path fill="#162745" d="M0 295L93 366L330 360L430 301L511 355L600 315L679 368L1230 319L1280 300V377H0Z"/>
 <path fill="url(#water)" d="M0 359H1280V800H0Z"/>
 ${repeat(270,i=>`<path d="M${rng()*1280} ${361+rng()*149}l${10+rng()*98} -2 -24 4Z" opacity="${rng()*.8}" fill="${i%4?'#80ffe6':'#ffbd66'}"/>`)}
 <g fill="#09182e">
 <path d="M0 320L36 335L61 309L107 313L147 288L202 341L242 351L259 377L319 399H0Z"/>
 <path fill="#22405b" d="M26 352L64 310L110 315L75 319L58 357L61 334ZM151 292L202 341L242 352L260 378L218 353L187 351Z"/>
 <path d="M86 323L105 176H156L178 333Z" stroke="#09182e" stroke-width="6" fill="#b35549"/>
 <path fill="#ffe3a4" d="M103 201L157 186L162 215L99 237ZM95 267L167 244L171 274L90 303Z"/>
 <path fill="#0c1833" opacity=".76" d="M105 178H138L126 318L84 330Z"/>
 <path d="M85 171H176L155 191H105ZM99 133L130 108L162 133Z"/>
 <path d="M130 118V91M87 173V154H174V173M93 161H172" stroke="#09182e" stroke-width="3" fill="none"/>
 <path d="M130 147L614 26V234Z" fill="url(#beam)" opacity=".75"/>
 <circle cx="130" cy="147" r="68" fill="url(#aura)"/>
 <path d="M108 134H153V166H108Z" fill="#fffec2" stroke="#241933" stroke-width="4"/>
 <path d="M119 135V165M142 135V165" stroke="#a3512a" stroke-width="3"/>
 <path fill="#ffcd61" d="M122 212H130V228H122ZM115 260H124V278H115ZM41 320H52V335H41Z"/>
 <path d="M12 313L56 276L93 311H65V304H37V322Z"/>
 ${repeat(7,i=>`<path transform="translate(${200+rng()*205} ${164+rng()*93}) scale(${.4+rng()})" d="M-17 -6Q-7 -7 0 0Q7 -10 18 -10Q6 -6 1 5Z"/>`)}
 </g>
 ${repeat(5,i=>`<g transform="translate(${-100-i*43} ${390+i*39})" fill="${['#12819b','#085575','#063451','#07253d','#06172c'][i]}">${repeat(9,j=>`<path transform="translate(${j*210} ${rng()*24})" d="M0 0Q65 18 126 -19Q165 -40 200 -21Q164 -25 166 -7Q170 10 236 1V110H0Z" stroke="#62e5dc" stroke-width="3"/>`)}</g>`)}
 </svg>`
}
