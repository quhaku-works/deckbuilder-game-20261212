export function abyssalCreature({id,hue,changed}){
 const count=4+id%4
 const family=id%6
 const long=22+(id*17)%47
 const arms=Array.from({length:count},(_,i)=>{
  const x=26+i*23,y=36+(i*43+id*17)%112
  const curve=`M222 186 C${x+92} 255 ${x-21} ${y+40} ${x} ${y} q15 -34 46 -6 q-32 -6 -23 24`
  return `<g fill="none" stroke-linecap="round"><path d="${curve}" stroke="#0a1026" stroke-width="32"/><path d="${curve}" stroke="var(--mid)" stroke-width="24"/>
  <path d="${curve}" transform="translate(-5 -5)" stroke="var(--light)" stroke-width="5"/>
  <path d="${curve}" transform="translate(6 5)" stroke="#ff9176" stroke-dasharray="1 12" stroke-width="7"/></g>`
 }).join('')
 const horns=Array.from({length:5+id%5},(_,i)=>`<path transform="rotate(${-80+i*160/(4+id%5)} 220 135)" d="M201 82L${205+i%2*30} ${10+(i*long)%36}L242 76Z" fill="var(--mid)" stroke="#10122d" stroke-width="6"/>`).join('')
 const side=`<path fill="var(--light)" d="M119 151L81 76L151 105L169 147Z" stroke="#14102e" stroke-width="7"/>
 <path d="M121 124Q148 113 207 150Q153 203 121 124" fill="#0c0824"/>
 <path d="M135 134L193 151Q153 181 135 134" fill="#fff49e" style="filter:drop-shadow(0 0 6px #ff7d00)"/>
 <path d="M156 139L169 143L164 161Z" fill="#750e39"/>
 <path d="M120 111L168 121L209 146L180 116L157 105Z" fill="var(--light)"/>
 <path d="M139 168L176 181L129 178Z" fill="var(--mid)"/>`
 const mirror=part=>part+`<g transform="translate(440 0) scale(-1 1)">${part}</g>`
 const appendages=[
  arms,
  `<path fill="var(--mid)" stroke="#09182a" stroke-width="8" d="M174 209L80 152L12 32L75 57L98 29L169 135Z"/>
   <path fill="var(--light)" d="M30 55L132 168L84 93L123 121L98 49L147 144L148 187Z"/>
   <path fill="var(--dark)" d="M137 201L38 180L68 165L32 121Z"/>`,
  `<path fill="var(--mid)" stroke="#101429" stroke-width="8" d="M150 138Q58 142 63 213Q-7 179 24 98L6 51L67 80L101 135L80 48L131 86L181 136Z"/>
   <path fill="var(--light)" d="M19 68L65 92L86 138L47 105L30 159L34 97ZM95 67L146 126L109 114Z"/>`,
  `<path fill="none" stroke="var(--dark)" stroke-width="38" d="M155 211Q8 235 55 90Q80 11 151 67"/>
   <path fill="none" stroke="var(--light)" stroke-dasharray="7 12" stroke-width="24" d="M155 211Q8 235 55 90Q80 11 151 67"/>
   <path fill="var(--mid)" d="M152 163L19 121L74 173L13 191L149 212Z"/>`,
  `<path fill="var(--mid)" stroke="#090d26" stroke-width="7" d="M190 188Q145 32 8 76L52 98L21 118L74 134L51 166L110 172L78 201Z"/>
   <path fill="var(--light)" d="M30 79L148 133L97 93L139 113L163 158L45 119L101 124Z"/>
   <path fill="none" stroke="#ffce67" stroke-width="9" d="M180 88Q88 -32 68 39"/><circle cx="68" cy="39" r="17" fill="#fff5a2"/>`,
  `<path fill="var(--dark)" stroke="var(--mid)" stroke-width="7" d="M207 200L89 185L14 210L76 150L11 104L114 124L49 22L155 86L162 9L205 86Z"/>
   <path fill="var(--light)" d="M71 47L134 115L111 98L131 163L35 117L115 132ZM41 191L91 159L101 172Z"/>`
 ][family]
 return `<svg class="beast" viewBox="-12 -6 464 252" style="--mid:hsl(${hue} 56% 43%);--light:hsl(${hue} 100% 78%);--dark:hsl(${hue} 70% 17%)">
 ${mirror(appendages)}<g transform="translate(220 200) scale(${1-id%3*.085} ${1-id%4*.045}) translate(-220 -200)">
 ${horns}
 <path fill="var(--mid)" stroke="#090d25" stroke-width="8" d="M118 145Q121 ${long} 220 39Q319 ${long} 322 145L299 196L220 233L141 196Z"/>
 <path fill="var(--dark)" d="M117 141Q146 67 216 65L190 92L221 80L266 99L247 72Q305 83 322 141L305 192L220 231L135 192Z"/>
 ${mirror(side)}
 <path d="M220 72L238 100L220 131L202 100Z" fill="${changed?'#ff5454':'#ffb752'}"/><path fill="#fffacc" d="M220 80L225 101L220 119L215 100Z"/>
 <path d="M159 174Q220 202 281 174Q220 258 159 174Z" fill="#070d22"/>
 ${Array.from({length:9},(_,i)=>`<path d="M${167+i*12} ${178+Math.sin(i*.39)*10}l6 ${i%2?12:21} 6 -${i%2?12:21}Z" fill="#fff2cf"/>`).join('')}
 </g><path fill="#43dcd2" d="M4 186L104 221L73 190L159 226L133 206L238 236L312 206L299 224L424 177L376 218L440 211L358 244H84Z"/>
 <path fill="#ddffff" d="M29 209L134 233L96 211L192 239L76 230ZM252 241L375 207L338 226L415 218L358 234Z"/>
 </svg>`
}
