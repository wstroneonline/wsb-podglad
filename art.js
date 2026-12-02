/* Ilustracje (SVG) — okno aplikacji w jasnej palecie z miedzią. Miejsca na zdjęcia: każdą grafikę można podmienić na <img>. */
const INK='#141B2B',GOLD='#C8743C',COPPER_D='#8E4A1F',SAND='#F3E6DA',SAND2='#E6CFBA',CREAM='#FBF9F6',PAPER='#FFFFFF',SAGE='#5C7F4B',MUTED='#7A8294',RING='rgba(20,27,43,.10)';
const FF='Manrope,system-ui,sans-serif';
let _svgN=0;function svg(w,h,inner,bg){const k="sh"+(++_svgN);inner=String(inner).split("url(#sh)").join("url(#"+k+")");return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><filter id="${k}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#141B2B" flood-opacity=".16"/></filter></defs><rect width="${w}" height="${h}" fill="${bg||SAND}"/>${inner}</svg>`}
const T=(x,y,s,txt,o={})=>`<text x="${x}" y="${y}" font-family="${FF}" font-size="${s}" font-weight="${o.w||600}" fill="${o.f||INK}" text-anchor="${o.a||'start'}" opacity="${o.o||1}">${txt}</text>`;
/* tło: duże, blade symbole zamiast liczb */
const bgGlyphs=g=>`<g font-family="${FF}" font-weight="700" fill="${GOLD}" opacity=".10">${g.map(([x,y,s,t])=>`<text x="${x}" y="${y}" font-size="${s}">${t}</text>`).join('')}</g>`;

/* karta swobodna (bez okna): biała, z miękkim cieniem */
const card=(x,y,w,h,f)=>`<g filter="url(#sh)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${f||PAPER}"/></g><rect x="${x+.5}" y="${y+.5}" width="${w-1}" height="${h-1}" rx="17.5" fill="none" stroke="${RING}"/>`;
const row=(x,y,w,label,st,txt)=>{const c=st==='ok'?SAGE:st==='mid'?COPPER_D:MUTED;
 const ic=st==='ok'?`<circle cx="${x+9}" cy="${y}" r="9" fill="#E4ECDB" stroke="${SAGE}" stroke-opacity=".5"/><path d="M${x+5} ${y+.5}l3 3 5-6" fill="none" stroke="${SAGE}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`
 :st==='mid'?`<circle cx="${x+9}" cy="${y}" r="9" fill="#F8E4D4" stroke="${GOLD}" stroke-width="1.6"/><path d="M${x+9} ${y-4}v4l3 2" fill="none" stroke="${COPPER_D}" stroke-width="1.5" stroke-linecap="round"/>`
 :`<circle cx="${x+9}" cy="${y}" r="9" fill="none" stroke="${INK}" stroke-opacity=".28" stroke-width="1.5"/>`;
 return `${ic}${T(x+26,y+4,11.5,label,{w:600})}${T(x+w,y+4,10.5,txt,{a:'end',f:c,w:600})}`};
const pill=(x,y,txt,k)=>{const w=txt.length*6.3+16,b=k==='copper'?'#F8E4D4':k==='gray'?'#ECE6E0':'#E4ECDB',c=k==='copper'?COPPER_D:k==='gray'?MUTED:SAGE;return `<rect x="${x}" y="${y}" width="${w}" height="18" rx="9" fill="${b}"/>${T(x+w/2,y+12.5,10,txt,{a:'middle',f:c,w:700})}`};
const toast=(t1,t2,x,y)=>`<g transform="translate(${x} ${y})"><g filter="url(#sh)"><rect width="214" height="54" rx="16" fill="${INK}"/></g><rect x="12" y="11" width="32" height="32" rx="10" fill="${GOLD}" fill-opacity=".22"/><path d="M22 27l5 5 9-10" fill="none" stroke="#F3C3A0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>${T(54,25,12.5,t1,{f:'#FBF9F6',w:700})}${T(54,40,10,t2,{f:'#FBF9F6',o:.65,w:500})}</g>`;
const head=(x,y,over,title,sub)=>`${T(x,y,10.5,over,{f:MUTED,w:600})}${T(x,y+21,15.5,title,{w:800})}${sub?T(x,y+38,10.5,sub,{f:COPPER_D,w:600}):''}`;
const node=(x,y,w,h,over,t,mode)=>{const on=mode==='cu',dk=mode==='ink';return `<g filter="url(#sh)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${dk?INK:on?'#F8E4D4':PAPER}"/></g><rect x="${x+.5}" y="${y+.5}" width="${w-1}" height="${h-1}" rx="15.5" fill="none" stroke="${on?GOLD:RING}" stroke-opacity="${on?.6:1}"/>${over?T(x+w/2,y+h/2-6,10,over,{a:'middle',f:on?COPPER_D:MUTED,w:600}):''}${T(x+w/2,y+h/2+(over?12:5),over?14:12,t,{a:'middle',f:dk?CREAM:on?COPPER_D:INK,w:800})}`};
const BG=g=>bgGlyphs(g);

const ART={
registration:()=>svg(500,400,`${BG([[10,130,130,'§'],[300,380,140,'KRS'],[380,115,70,'VAT']])}
${card(96,62,290,226)}
${head(116,88,'Rejestracja','Przykładowa Sp. z o.o.','Etap 2 z 4 · opiekun: Twój doradca')}
${row(116,162,250,'Umowa spółki','ok','gotowe')}
${row(116,194,250,'Wpis do KRS','mid','w trakcie')}
${row(116,226,250,'CRBR i VAT','wait','oczekuje')}
${row(116,258,250,'Rachunek firmowy','wait','oczekuje')}
${pill(330,40,'online · S24','copper')}
${toast('Spółka zarejestrowana','KRS · VAT · CRBR',262,282)}`),

conversion:()=>svg(500,400,`${BG([[10,130,130,'JDG'],[300,382,150,'→'],[380,115,70,'Sp.']])}
${node(56,100,150,96,'Obecnie','JDG')}
${node(294,100,150,96,'Cel','Sp. z o.o.','cu')}
<path d="M214 148h54" stroke="${GOLD}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 7"/><path d="M262 138l16 10-16 10" fill="none" stroke="${GOLD}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
${pill(176,68,'ciągłość działalności','sage')}
${card(86,222,328,100)}
${row(110,254,284,'Analiza opłacalności','ok','gotowe')}
${row(110,290,284,'Uchwała o przekształceniu','mid','do podpisu')}`),

accounting:()=>svg(500,400,`${BG([[10,130,130,'zł'],[330,382,130,'%'],[390,115,60,'JPK']])}
${card(60,64,256,204)}
${head(80,88,'Księgowość','Przychody')}
${[0,1,2,3,4,5].map(i=>{const h=[44,66,38,82,52,98][i],x=82+i*36;return `<rect x="${x}" y="${244-h}" width="24" height="${h}" rx="7" fill="${i===5?GOLD:SAND2}"/>${T(x+12,260,9,['sty','lut','mar','kwi','maj','cze'][i],{a:'middle',f:MUTED,w:500})}`}).join('')}
${card(290,100,152,170)}
${T(308,124,10.5,'Najbliższy termin',{f:MUTED})}${T(308,148,15,'JPK_V7',{w:800})}${T(308,166,10.5,'do 25. dnia miesiąca',{f:COPPER_D})}
${pill(308,184,'Do wysyłki','copper')}${pill(308,210,'Zaksięgowane','sage')}${pill(308,236,'Zaksięgowane','sage')}
${toast('Rozliczenie gotowe','dokumenty zaksięgowane',140,284)}`),

foundation:()=>svg(500,400,`${BG([[10,130,130,'§'],[330,382,130,'♦'],[380,115,70,'2023']])}
<path d="M250 98v26M250 124H110M250 124h140M110 124v100M390 124v100M250 124v22M250 190v34" stroke="${GOLD}" stroke-width="2" stroke-linecap="round" fill="none"/>
${node(206,62,88,36,'','Fundator','ink')}
${node(190,146,120,46,'','Fundacja','cu')}
${node(62,224,96,42,'','Dzieci')}${node(202,224,96,42,'','Małżonek')}${node(342,224,96,42,'','Wnuki')}
${pill(58,158,'Statut gotowy','sage')}${pill(340,158,'Rejestr: w trakcie','copper')}
${toast('Statut zatwierdzony','fundacja rodzinna',143,284)}`),

restructuring:()=>svg(500,400,`${BG([[10,130,130,'§'],[330,382,130,'%'],[380,115,70,'KRZ']])}
${card(60,62,380,172)}
${head(82,88,'Restrukturyzacja','Plan odzyskania płynności')}
${pill(330,78,'Rozmowy poufne','gray')}
<path d="M82 206H418" stroke="${RING}"/>
<path d="M82 200C122 204 140 178 172 184S228 172 258 152S320 136 350 122S394 106 418 100V206H82Z" fill="${GOLD}" opacity=".12"/>
<path d="M82 200C122 204 140 178 172 184S228 172 258 152S320 136 350 122S394 106 418 100" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>
<circle cx="418" cy="100" r="6" fill="${PAPER}" stroke="${GOLD}" stroke-width="3"/>
${[[60,'Diagnoza','ok','gotowe'],[190,'Postępowanie','mid','w trakcie'],[320,'Układ','wait','oczekuje']].map(([x,l,st,t])=>`${card(x,254,120,48)}${row(x+12,278,96,'','%s','')}`.replace('%s',st)+T(x+38,274,10.5,l,{w:700})+T(x+38,288,9.5,t,{f:st==='ok'?SAGE:st==='mid'?COPPER_D:MUTED,w:600})).join('')}`)
};
ART.uiReg=ART.registration;ART.uiJdg=ART.conversion;ART.uiAcc=ART.accounting;
ART.byService={ 'zakladanie-spolek':'registration','przeksztalcenia-jdg':'conversion','ksiegowosc':'accounting','fundacje-rodzinne':'foundation','restrukturyzacja':'restructuring'};

const _i=(d,extra='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}${extra}</svg>`;
const ICON={
 arrow:_i('<path d="M4 12h16M14 6l6 6-6 6"/>'),
 arrowR:_i('<path d="M4 12h16M14 6l6 6-6 6"/>'),
 check:_i('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
 clock:_i('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
 trend:_i('<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>'),
 shield:_i('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
 doc:_i('<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/>'),
 monitor:_i('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
 user:_i('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),
 lock:_i('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
 sign:_i('<path d="M3 16c3-7 5-7 6-3s3 3 4-1 3-3 4 0 2 2 4 0M3 21h18"/>'),
 diamond:_i('<path d="M12 3l9 9-9 9-9-9z"/>'),
 plus:_i('<path d="M12 5v14M5 12h14"/>'),
 close:_i('<path d="M6 6l12 12M18 6L6 18"/>'),
 chat:_i('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>')
};
const CYCLE=['doc','shield','trend','user'];
