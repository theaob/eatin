// One SVG glyph per achievement, drawn on a 512 viewBox centred at 256,256.
// M = mint, P = pink, G = gold, D = deep hole colour.
const M = '#3cffdc', P = '#ff4fd8', G = '#ffcc33', W = '#f4f1ff', D = '#05030f';
const glow = c => `filter="url(#glow)" stroke="${c}"`;
const hole = (cx, cy, rx, ry, c = M) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${D}" stroke="${c}" stroke-width="12" filter="url(#glow)"/>`;
const star = (cx, cy, r, c, w = 0.38) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * w : r;
    d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1);
  }
  return `<path d="${d}Z" fill="${c}" filter="url(#glow)"/>`;
};
const spark = (cx, cy, r, c) =>
  `<path d="M${cx} ${cy - r} Q${cx} ${cy} ${cx + r} ${cy} Q${cx} ${cy} ${cx} ${cy + r} Q${cx} ${cy} ${cx - r} ${cy} Q${cx} ${cy} ${cx} ${cy - r}Z" fill="${c}" filter="url(#glow)"/>`;
const ring = (rx, ry, c1, c2, w = 26) =>
  `<ellipse cx="256" cy="256" rx="${rx}" ry="${ry}" fill="none" stroke="url(#rg)" stroke-width="${w}" filter="url(#glow)"/>`;

module.exports = {
  first_round: { accent: M, svg: hole(256, 300, 130, 48) + spark(256, 190, 62, P) + spark(350, 150, 26, M) },
  winner: { accent: G, svg: `<path d="M136 330 L120 180 L196 240 L256 150 L316 240 L392 180 L376 330 Z" fill="${G}" filter="url(#glow)"/><rect x="136" y="345" width="240" height="30" rx="10" fill="${G}"/>` + `<circle cx="256" cy="275" r="20" fill="${P}"/>` },
  last_hole_standing: { accent: P, svg: `<path d="M176 140 H336 V200 Q336 290 256 300 Q176 290 176 200 Z" fill="none" stroke-width="18" ${glow(P)}/><path d="M176 165 H130 Q130 240 190 245 M336 165 H382 Q382 240 322 245" fill="none" stroke-width="14" ${glow(P)}/><rect x="238" y="300" width="36" height="40" fill="${P}"/><rect x="190" y="340" width="132" height="28" rx="8" fill="${P}"/>` + hole(256, 215, 44, 16, M) },
  spotless: { accent: M, svg: spark(220, 250, 110, M) + spark(345, 170, 50, P) + spark(340, 340, 36, W) },
  black_hole: { accent: M, svg: ring(170, 62, M, P) + `<circle cx="256" cy="256" r="78" fill="${D}" stroke="${M}" stroke-width="6" filter="url(#glow)"/><path d="M86 256 A170 62 0 0 0 426 256" fill="none" stroke="url(#rg)" stroke-width="26" filter="url(#glow)"/>` },
  supermassive: { accent: P, svg: `<rect x="244" y="60" width="24" height="392" rx="12" fill="${P}" opacity="0.85" filter="url(#glow)"/>` + ring(190, 70, M, P, 30) + `<circle cx="256" cy="256" r="96" fill="${D}" stroke="${P}" stroke-width="8" filter="url(#glow)"/><path d="M66 256 A190 70 0 0 0 446 256" fill="none" stroke="url(#rg)" stroke-width="30" filter="url(#glow)"/>` },
  high_score: { accent: G, svg: star(256, 262, 150, G) + star(256, 262, 60, '#fff2b8') },
  combo_master: { accent: P, svg: `<path d="M290 96 L160 286 H246 L214 416 L356 210 H268 Z" fill="${P}" filter="url(#glow)"/>` + spark(150, 160, 30, M) + spark(370, 360, 26, M) },
  sightseer: { accent: M, svg: `<path d="M226 400 L240 190 H272 L286 400 Z" fill="${W}"/><rect x="226" y="250" width="60" height="26" fill="${P}"/><rect x="222" y="330" width="68" height="26" fill="${P}"/><rect x="222" y="150" width="68" height="44" rx="6" fill="${G}" filter="url(#glow)"/><path d="M222 140 L256 108 L290 140 Z" fill="${P}"/><path d="M290 165 L410 120 V210 Z M222 165 L102 120 V210 Z" fill="${G}" opacity="0.35"/>` + hole(256, 410, 120, 30) },
  golden_snack: { accent: G, svg: `<path d="M256 120 L376 180 L256 240 L136 180 Z" fill="#ffe27a" filter="url(#glow)"/><path d="M136 180 L256 240 V380 L136 320 Z" fill="${G}"/><path d="M376 180 L256 240 V380 L376 320 Z" fill="#d89a12"/>` + spark(380, 120, 36, W) },
  rival_eater: { accent: P, svg: hole(230, 300, 150, 60, M) + `<ellipse cx="330" cy="200" rx="62" ry="24" fill="${D}" stroke="${P}" stroke-width="10" filter="url(#glow)" transform="rotate(-24 330 200)"/><path d="M300 240 L262 285" stroke="${P}" stroke-width="10" stroke-dasharray="14 12" fill="none"/>` },
  world_tour: { accent: M, svg: `<circle cx="256" cy="256" r="140" fill="none" stroke-width="16" ${glow(M)}/><ellipse cx="256" cy="256" rx="62" ry="140" fill="none" stroke-width="10" ${glow(M)}/><path d="M116 256 H396 M136 190 H376 M136 322 H376" stroke-width="10" ${glow(M)}/><circle cx="340" cy="160" r="22" fill="${P}" filter="url(#glow)"/>` },
  new_look: { accent: P, svg: `<path d="M256 96 Q366 240 366 300 A110 110 0 0 1 146 300 Q146 240 256 96 Z" fill="${P}" filter="url(#glow)"/><path d="M200 300 A56 56 0 0 0 240 352" stroke="${W}" stroke-width="16" fill="none" stroke-linecap="round"/>` },
  solid_gold: { accent: G, svg: `<ellipse cx="256" cy="256" rx="170" ry="70" fill="none" stroke="${G}" stroke-width="30" filter="url(#glow)"/><circle cx="256" cy="256" r="80" fill="${D}" stroke="${G}" stroke-width="8" filter="url(#glow)"/><path d="M86 256 A170 70 0 0 0 426 256" fill="none" stroke="#ffe27a" stroke-width="30" filter="url(#glow)"/>` + spark(380, 150, 30, W) },
  collector: { accent: M, svg: `<path d="M256 170 Q190 130 116 146 V360 Q190 344 256 384 Q322 344 396 360 V146 Q322 130 256 170 Z" fill="none" stroke-width="16" stroke-linejoin="round" ${glow(M)}/><path d="M256 170 V384" stroke-width="12" ${glow(M)}/>` + star(186, 255, 34, P) + star(326, 255, 34, G) },
  regular: { accent: M, svg: `<circle cx="256" cy="276" r="132" fill="none" stroke-width="18" ${glow(M)}/><rect x="232" y="104" width="48" height="36" rx="8" fill="${M}"/><path d="M256 276 V186 M256 276 L318 316" stroke="${P}" stroke-width="18" stroke-linecap="round" fill="none" filter="url(#glow)"/><circle cx="256" cy="276" r="14" fill="${W}"/>` },
  bottomless: { accent: P, svg: `<path d="M226 96 H286 V230 H344 L256 324 L168 230 H226 Z" fill="${P}" filter="url(#glow)"/>` + hole(256, 380, 150, 50) },
  challenger: { accent: M, svg: `<circle cx="256" cy="256" r="146" fill="none" stroke-width="16" ${glow(M)}/><circle cx="256" cy="256" r="92" fill="none" stroke-width="12" ${glow(P)}/><path d="M188 260 L238 310 L332 206" stroke="${W}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" fill="none" filter="url(#glow)"/>` },
  on_a_roll: { accent: P, svg: `<path d="M256 90 Q310 170 300 210 Q340 180 344 140 Q400 230 380 300 A124 124 0 0 1 132 300 Q120 230 180 170 Q190 220 214 230 Q200 160 256 90 Z" fill="${P}" filter="url(#glow)"/><path d="M256 230 Q300 290 290 330 A40 40 0 0 1 222 330 Q214 290 256 230 Z" fill="#ffd0f4"/>` },
  devoted: { accent: P, svg: `<path d="M256 400 L120 260 A76 76 0 0 1 256 160 A76 76 0 0 1 392 260 Z" fill="${P}" filter="url(#glow)"/>` + spark(360, 140, 34, M) + spark(150, 380, 24, M) },
  weekly_winner: { accent: G, svg: `<path d="M196 90 L236 230 H276 L316 90 H276 L256 170 L236 90 Z" fill="${P}"/><circle cx="256" cy="320" r="100" fill="${G}" filter="url(#glow)"/><circle cx="256" cy="320" r="70" fill="none" stroke="#d89a12" stroke-width="10"/>` + star(256, 320, 44, '#fff2b8') }
};
