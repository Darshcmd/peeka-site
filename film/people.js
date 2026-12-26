/* The people in the videos: ink lines over flat print colours, printed slightly out of register.
   person(id, style) returns an svg; pose(svg, {...}) moves it. All made up. */
const INK='#1b1820';
const FACE='M146 128C140 176 148 214 170 238C186 254 206 260 222 257C246 252 260 230 264 202C268 178 270 150 264 122C250 80 160 76 146 128Z';
const PEOPLE={
 // low bun, centre parting, blazer
 ines:{skin:'#eab48e',hair:'#33304a',top:'#2f7f86',
  back:'M118 116C92 104 66 122 68 152C70 182 100 192 126 176Z',backL:'M84 132q18 -10 34 4M80 154q18 -8 36 2',
  hair_:'M268 142C274 94 246 56 198 56C142 56 112 96 118 150C120 178 130 196 144 204C146 178 154 158 168 146C198 138 220 118 230 96C238 118 250 134 268 142Z',
  lines:'M136 160C140 122 168 92 214 82M152 146C166 118 190 102 222 94M246 84q14 18 16 42',
  body:'M40 470C42 372 92 326 160 312L200 352L244 310C314 322 362 370 366 470Z',
  bodyL:'M160 312L188 400L200 470M244 310L222 400L200 470M160 312L134 342L160 362L148 380L190 440M244 310L272 340L248 362L260 380L214 440',
  inner:'M160 312L200 440L244 310L200 350Z',innerC:'#f6efdc',ear:'M146 232v14',extra:'<circle cx="146" cy="224" r="7" fill="#f3e3a8" stroke="#1b1820" stroke-width="5"/>'},
 // messy short hair, hoodie: this is "you"
 you:{skin:'#c98d66',hair:'#2b2430',top:'#8f9be6',
  hair_:'M140 164C126 150 120 128 130 112C120 92 138 68 160 72C168 46 204 42 218 56C240 44 268 58 268 82C284 92 284 118 268 134C262 122 254 114 244 110C232 122 212 126 196 118C184 130 168 130 160 126C156 140 152 152 152 172Z',
  lines:'M150 104q10 -16 26 -14M190 84q12 -16 30 -10M236 82q14 0 18 14M172 114q12 -4 18 -14M218 108q12 -4 16 -14',
  body:'M36 470C40 378 88 336 150 322C176 348 226 348 252 320C318 334 364 378 368 470Z',
  bodyL:'M150 322C130 330 122 350 136 364C170 388 232 388 266 362C280 348 270 328 252 320M176 380l-4 52M228 380l4 52M92 400q-8 34 -6 70M316 400q8 34 6 70'},
 // long waves and a fringe
 maya:{skin:'#f0c4a2',hair:'#c2603c',top:'#f3e3a8',
  back:'M150 74C96 92 100 160 92 208C84 252 60 280 78 324C98 356 150 350 168 326L252 322C286 346 330 330 326 296C322 262 292 250 292 206C292 150 284 84 226 66Z',backL:'M116 190C112 240 88 270 104 316M136 214C136 262 112 288 128 330M282 226C284 262 306 280 302 316',
  hair_:'M272 156C282 98 250 54 198 54C140 54 108 100 122 170C128 178 138 178 144 170C146 154 152 144 160 136C186 146 236 146 258 130C262 140 266 150 272 156Z',
  lines:'M150 130C152 104 172 82 204 76M178 134C178 112 192 94 218 88M212 136C214 118 224 106 240 102M242 132q2 -14 10 -20',
  body:'M44 470C46 380 94 338 156 322C180 342 224 342 248 320C312 334 358 380 362 470Z',bodyL:'M156 322C178 350 226 350 248 320M96 404q-8 32 -6 66M310 404q8 32 6 66M70 420q134 34 268 0M66 446q136 34 276 0'},
 // beanie and beard
 sam:{skin:'#9a6848',hair:'#241d24',top:'#d9604c',
  beard:'M146 178C150 226 160 252 188 264C214 274 246 262 256 234C262 216 266 196 266 182C256 204 246 216 234 215C222 208 206 209 196 216C176 215 158 206 146 178Z',beardL:'M170 230l6 12M190 246l4 10M214 250l2 10M238 240l-2 10',
  hair_:'M130 138C122 84 152 44 204 44C254 44 282 82 276 134C230 118 176 120 130 138Z',hatC:'#e9b44c',
  hat:'M124 118C172 98 236 96 282 112L282 146C234 130 172 132 124 152Z',lines:'M160 84q8 -16 22 -24M196 72v-16M232 80q-2 -14 -12 -22M144 116v24M168 108v24M194 105v24M220 104v24M246 107v24M268 110v26',
  body:'M36 470C40 376 90 334 152 320C178 344 226 344 250 318C318 332 366 376 370 470Z',bodyL:'M152 320C150 344 172 362 200 362C230 362 252 344 250 318M92 402q-8 34 -6 68M316 402q8 34 6 68'},
 // round curls and glasses
 alex:{skin:'#f3cfb0',hair:'#e0a13c',top:'#5f8f63',
  back:'M150 60C108 52 84 86 98 114C70 130 78 172 106 180C104 208 136 220 152 204L270 200C296 208 318 186 306 162C330 142 322 104 296 100C300 66 262 42 236 56C214 34 170 36 150 60Z',
  hair_:'M146 166C128 160 122 136 134 122C126 98 150 78 172 88C184 68 216 66 228 82C250 72 276 90 270 112C284 124 280 146 266 150C262 134 252 124 240 128C228 138 208 136 200 126C188 138 168 138 160 130C154 140 150 152 146 166Z',
  lines:'M112 128q12 -14 26 -6M116 160q8 -10 20 -8M160 78q12 -14 28 -6M220 66q14 -10 28 4M282 122q14 -4 20 10M280 168q10 4 16 -6M150 110q8 -12 20 -8M194 98q10 -10 22 -4M236 104q10 -6 18 4',
  glasses:1,body:'M42 470C46 382 94 338 156 322L200 366L246 320C312 334 358 380 362 470Z',bodyL:'M156 322L200 366L246 320M156 322L142 360L182 392L200 366L222 392L262 356L246 320M200 366V470',extra2:'<circle cx="200" cy="410" r="4" fill="#1b1820"/><circle cx="200" cy="442" r="4" fill="#1b1820"/>'}
};
function person(id,style='',more=''){const p=PEOPLE[id],L=(d,w=6)=>d?`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}"/>`:'',F=(d,c)=>d?`<path d="${d}" fill="${c}"/>`:'';
 const NECK='M164 226C166 270 164 296 152 322C178 352 226 352 250 320C240 300 238 276 240 246Z',off='transform="translate(6 5)"';
 return `<svg class="abs who ${id}" style="${style}" viewBox="0 0 400 470"><g stroke-linecap="round" stroke-linejoin="round">
 <g class="hb"><g ${off}>${F(p.back,p.hair)}</g>${L(p.back)}${L(p.backL,4)}</g>
 <g class="bd"><g ${off}>${F(NECK,p.skin)}</g><path d="M172 262q30 22 66 2l2 26q-34 18 -70 -4Z" fill="#8a3a2c" opacity=".28"/>${L('M164 240C166 280 162 304 152 322M240 252C238 284 242 304 250 320')}
  <g ${off}>${F(p.body,p.top)}${F(p.inner,p.innerC)}</g>${L(p.body)}${L(p.bodyL,5)}${p.extra2||''}</g>
 <g class="hd"><g ${off}>${F(FACE,p.skin)}${F('M150 176C134 166 124 180 130 198C134 212 146 216 154 210Z',p.skin)}</g>
  <path d="M150 176C134 166 124 180 130 198C134 212 146 216 154 210" fill="none" stroke="${INK}" stroke-width="6"/>${L(FACE)}
  <g stroke="#c8433f" stroke-width="4" opacity=".55"><path d="M170 212l8 -9M182 214l8 -9M246 210l7 -8M256 208l6 -7"/></g>
  <g class="ft"><g class="ey"><ellipse cx="196" cy="178" rx="6.500" ry="9.500" fill="${INK}"/><ellipse cx="244" cy="176" rx="6" ry="9.500" fill="${INK}"/></g>
   <g class="br">${L('M180 154q14 -11 28 -4',7)}${L('M234 150q12 -8 22 0',7)}</g>${L('M224 176q14 22 6 29q-6 4 -13 1',5)}</g>
  <g ${off}>${F(p.beard,p.hair)}</g>${L(p.beard,5)}${L(p.beardL,4)}
  <g class="mo"><path class="mc" d="M206 226q14 9 28 -1" fill="none" stroke="${p.beard?'#f6efdc':INK}" stroke-width="6"/><g class="mp" style="display:none"><path d="M204 224q17 -7 34 -1q-3 24 -18 24q-14 0 -16 -23Z" fill="#7d2430" stroke="${INK}" stroke-width="5"/><path d="M211 225q10 -3 20 0l-2 5h-16Z" fill="#fff"/></g></g>
  ${p.glasses?`<g fill="#ffffff33" stroke="${INK}" stroke-width="6"><circle cx="194" cy="179" r="21"/><circle cx="246" cy="177" r="19"/><path d="M215 176q6 -5 12 0M173 176L142 170" fill="none"/></g>`:''}
  <g ${off}>${F(p.hair_,p.hatC||p.hair)}${F(p.hat,'#f6efdc')}</g>${L(p.hair_)}${L(p.hat)}
  <path d="${p.lines||''}" fill="none" stroke="${p.hatC||id=='maya'||id=='alex'?INK:'#8d86a8'}" stroke-width="4"/>${p.extra||''}</g>
 ${more}</g></svg>`}
/* tilt and nod in degrees/px, look -1..1, lid 0 shut..1 open, brow px, mouth 0 closed..1 open */
function actor(s,{tilt=0,nod=0,lx=0,ly=0,lid=1,brow=0,mouth=0,rise=0}={}){const q=c=>s.querySelector(c);
 q('.hd').setAttribute('transform',`translate(${lx*2} ${nod+rise+22}) rotate(${tilt} 200 290)`);q('.hb').setAttribute('transform',`translate(${-lx} ${nod*.8+rise+22}) rotate(${tilt*.8} 200 290)`);q('.bd').setAttribute('transform',`translate(0 ${rise})`);
 q('.ft').setAttribute('transform',`translate(${lx*5} ${ly*5})`);q('.ey').setAttribute('transform',`translate(${lx*3} ${ly*3+177*(1-Math.max(.1,lid))}) scale(1 ${Math.max(.1,lid)})`);q('.br').setAttribute('transform',`translate(0 ${-brow})`);
 const o=mouth>.12;q('.mc').style.display=o?'none':'';q('.mp').style.display=o?'':'none';q('.mp').setAttribute('transform',`translate(${220*(.12-.12*mouth)} ${224*(1-(.35+.65*mouth))}) scale(${.88+.12*mouth} ${.35+.65*mouth})`)}

/* rooms, 1220x594, and the mug */
const ink=(d,w=6,f='none')=>`<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${w}"/>`;
const plant=(x,y,k=1,c='#5f8f63')=>`<g transform="translate(${x} ${y}) scale(${k})"><g transform="translate(6 5)"><path d="M0 0C-60 -40 -70 -110 -50 -150C-14 -120 -4 -60 0 0ZM0 0C-20 -80 0 -160 30 -190C54 -140 40 -60 0 0ZM0 0C30 -50 70 -90 110 -90C100 -40 50 -6 0 0Z" fill="${c}"/><path d="M-46 0H50L36 84H-32Z" fill="#d9604c"/></g>${ink('M0 0C-60 -40 -70 -110 -50 -150C-14 -120 -4 -60 0 0ZM0 0C-20 -80 0 -160 30 -190C54 -140 40 -60 0 0ZM0 0C30 -50 70 -90 110 -90C100 -40 50 -6 0 0ZM0 0C-14 -50 -30 -100 -48 -140M0 0C8 -70 20 -130 28 -176M0 0C40 -30 70 -60 100 -84',4)}${ink('M-46 0H50L36 84H-32Z',5)}</g>`;
const books=(x,y)=>`<g transform="translate(${x} ${y})"><g transform="translate(5 4)"><path d="M0 -96H30V0H0Z" fill="#2f7f86"/><path d="M30 -112H54V0H30Z" fill="#f6efdc"/><path d="M54 -84H92V0H54Z" fill="#d9604c"/><path d="M104 -4L130 -92L158 -84L134 2Z" fill="#8f9be6"/></g>${ink('M0 -96H30V0H0ZM30 -112H54V0H30ZM54 -84H92V0H54ZM104 -4L130 -92L158 -84L134 0ZM6 -78H24M60 -66H86M60 -56H86M36 -92H48',5)}${ink('M-34 3H214M-10 3V26M190 3V26',7)}</g>`;
const ROOM={
 ines:`<rect width="1220" height="594" fill="#e79a7c"/><g transform="translate(6 5)"><path d="M110 210H370V520H110Z" fill="#f6efdc"/><path d="M126 226H354V504H126Z" fill="#7fb0ad"/><path d="M126 420C190 390 240 440 354 404V504H126Z" fill="#2f7f86"/><circle cx="292" cy="300" r="34" fill="#f3e3a8"/></g>${ink('M110 210H370V520H110ZM126 226H354V504H126ZM240 226V504M126 366H354')}${ink('M96 526H384',8)}${ink('M150 440q14 -8 28 0M270 452q14 -8 28 0M190 476q14 -8 28 0',4)}${plant(806,520,1.05)}`,
 you:`<rect width="1220" height="594" fill="#f0cf86"/>${books(110,330)}<g transform="translate(6 5)"><path d="M930 210H1100V350H930Z" fill="#7fb0ad"/><path d="M930 306C980 270 1010 330 1100 290V350H930Z" fill="#5f8f63"/></g>${ink('M930 210H1100V350H930ZM930 306C980 270 1010 330 1100 290M1015 176L990 210M1015 176L1042 210',5)}${plant(318,512,.85)}`,
 maya:`<rect width="1220" height="594" fill="#7fb0ad"/>${books(620,300)}`,sam:`<rect width="1220" height="594" fill="#aab5f2"/>${plant(330,470,1.3)}`,
 alex:`<rect width="1220" height="594" fill="#e79a7c"/><g transform="translate(6 5)"><circle cx="820" cy="210" r="86" fill="#f3e3a8"/></g>${ink('M734 210a86 86 0 1 0 172 0a86 86 0 1 0 -172 0M820 210V150M820 210L862 236')}`,me:`<rect width="1220" height="594" fill="#f0cf86"/>`};
const room=(k,vb='0 0 1220 594')=>`<svg class="abs" style="inset:0;width:100%;height:100%" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" stroke-linecap="round" stroke-linejoin="round">${ROOM[k]}</svg>`;
const MUG=`<g class="arm" style="display:none"><path class="a1" fill="none" stroke="${INK}" stroke-width="86"/><path class="a2" fill="none" stroke="#8f9be6" stroke-width="74"/><g class="cup"><g transform="translate(5 4)"><path d="M-34 -42H34L28 34Q0 46 -28 34Z" fill="#f6efdc"/></g>${ink('M-34 -42H34L28 34Q0 46 -28 34ZM-34 -42q34 12 68 0')}<path d="M-12 -12q12 -16 24 0q-4 14 -12 18q-8 -4 -12 -18" fill="#d9604c"/><path d="M34 -24C64 -30 74 -6 66 18C58 38 30 38 20 28C10 24 12 12 24 12C12 8 14 -6 28 -4C18 -12 24 -24 34 -24Z" fill="#c98d66" stroke="${INK}" stroke-width="6"/>${ink('M28 -4H48M24 12H46',4)}</g></g>`;
