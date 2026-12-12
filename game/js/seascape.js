import {seededRandom} from './rng.js'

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
