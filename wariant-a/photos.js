/* ===== MIEJSCA NA ZDJĘCIA =====
   Podmiana: wpisz ścieżkę pliku w "src" (np. '../photos/proc.jpg') — zdjęcie wstawi się samo.
   Dopóki src jest puste, widać elegancki placeholder z numerem. */
const PHOTOS={
 1:{src:'../photos/1.jpg',alt:'Właściciel małej firmy przy laptopie',label:'Zdjęcie 1 · codzienne',ratio:'5/4'},
 2:{src:'../photos/2.jpg',alt:'Prawniczka — portret w biurze',label:'Zdjęcie 2 · korporacyjne',ratio:'3/4'},
 3:{src:'../photos/3.jpg',alt:'Właścicielka pracowni przy pracy',label:'Zdjęcie 3 · codzienne',ratio:'3/4'},
 4:{src:'../photos/4.jpg',alt:'Doradca podczas spotkania',label:'Zdjęcie 4 · korporacyjne',ratio:'3/4'},
 5:{src:'../photos/5.jpg',alt:'Para seniorów z dokumentami przy stole',label:'Zdjęcie 5 · codzienne',ratio:'3/4'}

,6:{src:'../photos/6.jpg',alt:'Dwóch przedsiębiorców przy kawie',label:'Zdjęcie 6 · codzienne',ratio:'4/3'}};
function photo(n,extra=''){
 const p=PHOTOS[n];
 if(p.src)return `<div class="photo ${extra}"><img src="${p.src}" width="1200" height="900" alt="${p.alt} (zdjęcie poglądowe wygenerowane przez AI)"><span class="ai-badge">AI</span></div>`;
 return `<div class="photo ph ${extra}" role="img" aria-label="Miejsce na zdjęcie ${n}"><svg viewBox="0 0 120 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="60" cy="56" r="24" fill="#D9C6B3"/><path d="M12 150c2-34 22-52 48-52s46 18 48 52z" fill="#D9C6B3"/></svg><span class="n">${n}</span><span class="l">${p.label}</span></div>`;
}
