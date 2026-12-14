// Original collage in the spirit of the person's reference: pink gingham, a lace
// trim, denim below, lace stars, buttons, a clover and a butterfly. Pure vector,
// drawn faint (22%) so the chat still reads on white.
const star = (cx: number, cy: number, r: number) => {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2
    const rr = i % 2 === 0 ? r : r * 0.5
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`)
  }
  return `M${pts.join('L')}Z`
}

const laceStar = (cx: number, cy: number, r: number) =>
  `<path d="${star(cx, cy, r)}" fill="#f6c4d4" stroke="#ffffff" stroke-width="5" stroke-dasharray="2 7" stroke-linecap="round"/>` +
  `<path d="${star(cx, cy, r * 0.78)}" fill="none" stroke="#ffffff" stroke-width="3"/>` +
  `<path d="${star(cx, cy, r * 0.5)}" fill="#c9b6e4" stroke="#ffffff" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/>` +
  `<path d="${star(cx, cy, r * 0.2)}" fill="#f29bb8"/>`

const lace = (() => {
  let s = ''
  for (let x = 0; x <= 1600; x += 40) s += `<circle cx="${x + 20}" cy="300" r="20"/>`
  let d = ''
  for (let x = 0; x <= 1600; x += 40) d += `<circle cx="${x + 20}" cy="304" r="3" fill="#e9eef6"/>`
  return `<g fill="#ffffff">${s}</g>${d}<rect x="0" y="284" width="1600" height="6" fill="#ffffff"/>`
})()

export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
<defs>
<pattern id="gingham" width="80" height="80" patternUnits="userSpaceOnUse">
<rect width="80" height="80" fill="#fff6ec"/>
<rect width="40" height="80" fill="#f7c6d3" opacity="0.55"/>
<rect width="80" height="40" fill="#f7c6d3" opacity="0.55"/>
</pattern>
<pattern id="denim" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
<rect width="14" height="14" fill="#5878ad"/>
<rect width="14" height="5" fill="#6d8cbf"/>
</pattern>
</defs>
<style>
.fly { animation: bob 7s ease-in-out infinite alternate; transform-origin: 1330px 610px; }
@keyframes bob { from { transform: translateY(0) rotate(-3deg); } to { transform: translateY(-14px) rotate(3deg); } }
</style>
<rect width="1600" height="900" fill="#ffffff"/>
<g opacity="0.22">
<rect width="1600" height="300" fill="url(#gingham)"/>
<rect y="300" width="1600" height="600" fill="url(#denim)"/>
${lace}
<!-- ticket -->
<g transform="rotate(-2 120 160)">
<rect x="60" y="50" width="110" height="250" rx="6" fill="#d9a3a8"/>
<rect x="72" y="62" width="86" height="226" rx="4" fill="none" stroke="#7a4b52" stroke-width="2"/>
</g>
<!-- clover -->
<g fill="#8fcf98" stroke="#5e9e68" stroke-width="3">
<circle cx="390" cy="250" r="24"/><circle cx="420" cy="230" r="24"/><circle cx="420" cy="270" r="24"/><circle cx="450" cy="250" r="24"/>
<circle cx="470" cy="245" r="22"/><circle cx="498" cy="228" r="22"/><circle cx="498" cy="264" r="22"/><circle cx="524" cy="246" r="22"/>
</g>
<!-- disc -->
<circle cx="1080" cy="110" r="80" fill="#d8d4e4" stroke="#ffffff" stroke-width="6"/>
<circle cx="1080" cy="110" r="22" fill="#c6a9e6"/><circle cx="1080" cy="110" r="8" fill="#ffffff"/>
<!-- heart and star buttons -->
<path d="M1260 330c-40-30-80-60-80-100a40 40 0 0 1 80-10a40 40 0 0 1 80 10c0 40-40 70-80 100Z" fill="#f2a7c0" stroke="#e48aa9" stroke-width="4"/>
<circle cx="1245" cy="250" r="7" fill="#ffffff"/><circle cx="1275" cy="250" r="7" fill="#ffffff"/><circle cx="1245" cy="278" r="7" fill="#ffffff"/><circle cx="1275" cy="278" r="7" fill="#ffffff"/>
<path d="${star(1480, 250, 110)}" fill="#f8c6d4" stroke="#eeadc2" stroke-width="4" stroke-linejoin="round"/>
<circle cx="1462" cy="240" r="8" fill="#ffffff"/><circle cx="1498" cy="240" r="8" fill="#ffffff"/><circle cx="1462" cy="272" r="8" fill="#ffffff"/><circle cx="1498" cy="272" r="8" fill="#ffffff"/>
<!-- lace stars -->
${laceStar(130, 740, 230)}
${laceStar(320, 470, 90)}
${laceStar(620, 760, 150)}
${laceStar(830, 540, 60)}
<!-- butterfly -->
<g class="fly">
<path d="M1330 610C1270 520 1220 470 1200 500C1180 560 1260 610 1330 610Z" fill="#f4b3c9" stroke="#b48ad6" stroke-width="5"/>
<path d="M1330 610C1390 520 1450 480 1470 520C1480 580 1400 620 1330 610Z" fill="#f6c6d8" stroke="#b48ad6" stroke-width="5"/>
<path d="M1330 615C1280 640 1250 700 1290 710C1320 700 1330 660 1330 615Z" fill="#f2a1bd" stroke="#b48ad6" stroke-width="5"/>
<path d="M1330 615C1380 640 1410 700 1370 710C1340 700 1330 660 1330 615Z" fill="#f2a1bd" stroke="#b48ad6" stroke-width="5"/>
<rect x="1325" y="580" width="10" height="60" rx="5" fill="#7d5fa6"/>
</g>
</g>
</svg>`
