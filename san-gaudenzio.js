const languageLinks = [...document.querySelectorAll('[data-language]')];
const squareLinks = document.querySelectorAll('[data-square]');
const pageUrl = new URL(location.href);
const squareYear = pageUrl.searchParams.get('anno') ?? '';
const squareFragment = /^-?\d{1,5}$/.test(squareYear) ? '#' + squareYear : '';
const languageKey = 'cervesina-language';
const languages = ['it', 'en'];

function storedLanguage() {
  try { return localStorage.getItem(languageKey); }
  catch { return null; }
}

function syncLanguageLinks() {
  const search = new URLSearchParams(location.search);
  for (const link of languageLinks) {
    search.set('lang', link.dataset.language);
    link.href = '?' + search + location.hash;
  }
}

function applyLanguage(language) {
  document.documentElement.lang = language;
  document.title = language === 'en'
    ? 'San Gaudenzio · Cervesina Atlas'
    : 'San Gaudenzio · Atlante di Cervesina';
  document.querySelector('meta[name="description"]').content = language === 'en'
    ? 'San Gaudenzio and Cervesina through the centuries. The hamlet, parish, castle and Staffora landscape.'
    : 'San Gaudenzio e Cervesina attraverso i secoli. Il borgo, la pieve, il castello e il paesaggio della Staffora.';
  for (const link of languageLinks) {
    if (link.dataset.language === language) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  for (const link of squareLinks) link.href = 'index.html?lang=' + language + squareFragment;
  syncLanguageLinks();
}

const requestedLanguage = pageUrl.searchParams.get('lang');
const savedLanguage = storedLanguage();
const browserLanguage = navigator.language.toLowerCase().startsWith('en') ? 'en' : 'it';
applyLanguage(languages.includes(requestedLanguage) ? requestedLanguage
  : languages.includes(savedLanguage) ? savedLanguage : browserLanguage);

for (const link of languageLinks) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const language = link.dataset.language;
    try { localStorage.setItem(languageKey, language); } catch {}
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    history.replaceState(null, '', url);
    applyLanguage(language);
  });
}
window.addEventListener('hashchange', syncLanguageLinks);

// An original illustrated atlas plate over real OpenStreetMap geography.
const canvas = document.getElementById('map-drawing');
const map = canvas?.getContext('2d');
if (map) {
  const geo = atlasMapData;
  const W = geo.width, H = geo.height;
  canvas.width = W * 2; canvas.height = H * 2;
  map.scale(2, 2);
  let seed = 1262;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const ink = '#37483a', soft = '#7b8565', earth = '#947955', water = '#78978b';
  const line = (d, color=ink, width=1) => {
    map.strokeStyle=color; map.lineWidth=width; map.stroke(new Path2D(d));
  };
  const shape = (d, fill, stroke=ink, width=1) => {
    const p = new Path2D(d); map.fillStyle=fill; map.fill(p);
    if(stroke) { map.strokeStyle=stroke; map.lineWidth=width; map.stroke(p); }
  };
  const ellipse = (x,y,rx,ry,fill) => {
    map.beginPath(); map.ellipse(x,y,rx,ry,0,0,Math.PI*2); map.fillStyle=fill; map.fill();
  };
  map.lineCap = 'round'; map.lineJoin = 'round';
  const paper=map.createRadialGradient(W/2,H/2,80,W/2,H/2,Math.max(W,H)*.8);
  paper.addColorStop(0,'#f3ead2'); paper.addColorStop(.7,'#e8dcc0'); paper.addColorStop(1,'#c9b48d');
  map.fillStyle=paper; map.fillRect(0,0,W,H);
  for(let i=0;i<18000;i++){
    map.fillStyle=rand()<.52?'rgba(75,63,38,.037)':'rgba(255,255,235,.10)';
    map.fillRect(rand()*W,rand()*H, .5+rand()*2.2,.35+rand()*1.3);
  }
  // Every road, creek, building and field boundary follows the extracted OSM geometry.
  map.save();
  map.beginPath(); map.rect(17,17,W-34,H-34); map.clip();
  for(const d of geo.fields){
    const p=new Path2D(d);
    map.fillStyle=rand()<.5?'rgba(130,131,84,.10)':'rgba(167,142,88,.12)';map.fill(p);
    map.strokeStyle='rgba(113,111,72,.25)'; map.lineWidth=.65;map.stroke(p);
    // Delicate engraving follows real parcel outlines.
    map.save();map.clip(p);
    const slope=rand()*.65-.32;
    for(let i=-240;i<H+240;i+=11)line('M0 '+i+' L'+W+' '+(i+slope*W),'rgba(107,107,73,.12)',.65);
    map.restore();
  }
  for(const d of geo.grass)shape(d,'rgba(120,134,91,.15)','rgba(97,114,77,.26)',.6);
  for(const d of geo.woods)shape(d,'#abb18a','#7f916b',.7);
  for(const d of geo.staffora)line(d,'#678d7b',9);
  for(const d of geo.water)shape(d,'#91ac98','#5b8172',1.25);
  for(const d of geo.staffora)line(d,'#c4d2b1',1.4);
  for(const d of geo.tracks){map.setLineDash([2,4]);line(d,'rgba(115,94,58,.65)',1);map.setLineDash([]);}
  for(const d of geo.lanes){line(d,'#c0aa80',3);line(d,'#f1e2bd',1.7);}
  for(const d of geo.roads){line(d,'#9b7956',5.3);line(d,'#e6ce9f',3.3);}
  for(const d of geo.bridges){line(d,'#37483a',6);line(d,'#e7d2ab',3.5);}
  for(const d of geo.buildings)shape(d,'#b99b77','#745e47',.55);
  for(const d of geo.landmarks)shape(d,'#ab815c','#3d4938',1.7);
  function tree(x,y,s,kind) {
    map.save();map.translate(x,y);map.scale(s,s);
    ellipse(2,1,11,3,'rgba(51,62,47,.12)');
    line('M0 2 L0 -18',ink,1.3);
    if(kind===0){
      shape('M0 -34 C-5 -32 -8 -25 -7 -21 C-16 -23 -17 -11 -9 -9 C-8 -3 0 -7 2 -10 C11 -4 17 -16 10 -20 C12 -27 4 -29 0 -34Z','#a0aa78',ink,.8);
      line('M0 0 L0 -26 M0 -12 L-8 -17 M0 -17 L7 -22',ink,.7);
    }else{
      shape('M0 -35 Q-8 -28 -6 -16 Q-12 -10 -7 -6 Q0 -3 7 -9 Q11 -16 6 -20 Q6 -31 0 -35Z','#9aa578',ink,.8);
      line('M0 0 L0 -31 M0 -12 L-5 -17 M0 -19 L5 -24',ink,.75);
    }
    map.restore();
  }
  for(const [x,y] of geo.trees.sort((a,b)=>a[1]-b[1]))tree(x,y,.23+rand()*.26,rand()<.7?0:1);
  map.restore();
  // Exact location pins, with illustrative symbols slightly offset to preserve the mapped footprints.
  for(const [x,y] of [geo.square,geo.castle]) {
    ellipse(x,y,7,7,'#eee3c7');ellipse(x,y,4.2,4.2,'#37483a');
  }
  line('M'+geo.square.join(' ')+' l-48 -57',ink,1);
  line('M'+geo.castle.join(' ')+' l-50 -54',ink,1);
  // Village and chapel vignette.
  function house(x,y,s) {
    map.save();map.translate(x,y);map.scale(s,s);
    shape('M-13 0 L-13 -13 L0 -23 L13 -13 L13 0 Z','#e0cba3',ink,1.1);
    shape('M-16 -12 L0 -27 L16 -12 L11 -10 L0 -21 L-11 -10 Z','#96795d',ink,1.0);
    shape('M-3 0 V-9 Q0 -13 3 -9 V0 Z',ink,null);
    line('M-10 -5 h3 M7 -5 h3',ink,.9);map.restore();
  }
  map.save(); map.translate(geo.square[0]-48,geo.square[1]-60); map.scale(.75,.75);
  ellipse(0,5,55,10,'rgba(68,74,45,.13)');
  house(-36,1,.85);house(32,3,1);house(46,8,.63);
  shape('M-22 5 V-23 L-5 -39 L12 -23 V5 Z','#ddcda8',ink,1.5);
  shape('M-26 -21 L-5 -44 L16 -21 L10 -20 L-5 -36 L-20 -20 Z','#9c7d5f',ink,1.25);
  shape('M12 5 V-47 H25 V5 Z','#d9c6a0',ink,1.2);
  shape('M10 -48 L18 -64 L27 -48 Z','#63745b',ink,1.1);
  line('M18 -64 V-71 M15 -68 H21',ink,1);
  shape('M-9 5 V-11 Q-5 -16 -1 -11 V5 Z',ink,null);
  shape('M15 -38 V-43 Q18 -46 21 -43 V-38 Z',ink,null);
  line('M-16 -16 H-12 M4 -16 H8 M16 -14 H21',ink,1);
  map.restore();
  // Castle vignette: emblematic low fortified courtyard with crenellated towers, not a measured elevation.
  map.save();map.translate(geo.castle[0]-50,geo.castle[1]-57); map.scale(.84,.84);
  ellipse(0,9,65,11,'rgba(68,74,45,.13)');
  shape('M-44 4 V-37 L5 -48 L43 -31 V4 Z','#cbb38a',ink,1.5);
  shape('M-44 -37 L5 -54 L46 -34 L36 -28 L5 -45 L-36 -30 Z','#96765b',ink,1);
  shape('M-29 4 V-23 H28 V4 Z','#d3ba90',ink,1.4);
  for(const x of [-43,28]) {
    shape('M'+x+' 7 v-51 h-3 v-10 h7 v6 h7 v-6 h7 v6 h7 v-6 h7 v10 h-3 v51 Z','#d7c19a',ink,1.5);
    line('M'+x+' -42 h26 M'+x+' -39 h26',earth,.8);
    shape('M'+(x+10)+' -29 v-7 q3 -4 6 0 v7 Z',ink,null);
    for(let i=0;i<4;i++)line('M'+(x+3+(i%2)*8)+' '+(-11+i*5)+' h7',earth,.6);
  }
  shape('M-9 4 V-10 Q0 -24 9 -10 V4 Z',ink,null);
  line('M-21 -12 h5 M18 -12 h5 M-24 -20 H24',earth,.9);
  map.restore();
  // Compass engraving and restrained double ruled border.
  map.save(); map.translate(584,76); map.scale(.78,.78);
  map.strokeStyle=earth; map.lineWidth=.8; map.beginPath();map.arc(0,0,24,0,Math.PI*2);map.stroke();
  map.beginPath();map.arc(0,0,29,0,Math.PI*2);map.stroke();
  for(let i=0;i<4;i++){
    map.save();map.rotate(i*Math.PI/2);
    shape('M0 -38 L5 -5 L0 0 Z',ink,ink,.5);
    shape('M0 -38 L-5 -5 L0 0 Z','#ecdcbc',ink,.5);map.restore();
  }
  map.font='bold 15px Georgia';map.fillStyle=ink;map.textAlign='center';map.fillText('N',0,-44);map.restore();
  // Scale at the centre latitude, with equal physical scales on both axes.
  const sb=geo.scale500m;
  map.fillStyle='#efe4c8';map.fillRect(25,H-60,sb+32,36);
  line('M34 '+(H-38)+' H'+(34+sb),ink,2);
  for(const x of [34,34+sb/2,34+sb])line('M'+x+' '+(H-43)+' v10',ink,1.2);
  map.font='13px Georgia';map.fillStyle=ink;map.textAlign='left';map.fillText('0',30,H-47);map.textAlign='right';map.fillText('500 m',36+sb,H-47);
  map.strokeStyle=earth;map.lineWidth=1.6;map.strokeRect(12,12,W-24,H-24);
  map.lineWidth=.65;map.strokeRect(17,17,W-34,H-34);
  for(const [x,y,a] of [[22,22,0],[W-22,22,Math.PI/2],[W-22,H-22,Math.PI],[22,H-22,Math.PI*1.5]]){
    map.save();map.translate(x,y);map.rotate(a);
    line('M0 31 Q0 3 28 0 M3 20 Q12 16 15 3 M8 13 Q21 11 22 3',ink,.9);
    shape('M8 13 Q6 3 15 3 Q18 11 8 13Z','#81936f',ink,.55);
    shape('M14 8 Q22 -1 28 5 Q23 13 14 8Z','#81936f',ink,.55);
    map.restore();
  }
}
