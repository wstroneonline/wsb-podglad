/* ===== DANE ===== */
const ARROW='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 8h12M9 3l5 5-5 5"/></svg>';
const SERVICES=[
{slug:'zakladanie-spolek',label:'Zakładanie spółek z o.o.',subtitle:'Umowa szyta na miarę i rejestracja',h1:'Spółka z o.o. gotowa do działania.',h1i:'Od pierwszego dnia.',lead:'Struktura udziałów, umowa szyta na miarę i rejestracja prowadzona w całości za Ciebie — online przez S24 lub u notariusza.',cta:'Zapytaj o wycenę',detail:'checklist',detailTitle:'Co obejmuje usługa',
 benefits:[['Struktura dopasowana','Projektujemy udziały i umowę spółki pod Twoje cele biznesowe.'],['Rejestracja online','S24 lub forma notarialna — wybieramy najefektywniejszą drogę.'],['Pełna dokumentacja','Wszystkie uchwały i dokumenty korporacyjne gotowe do podpisu.'],['Wdrożenie księgowości','Od pierwszego dnia spółka jest gotowa na księgowość i VAT.']],
 faq:[['Ile trwa założenie spółki z o.o.?','Rejestracja przez system S24 trwa zazwyczaj 1–3 dni robocze od złożenia wniosku. Forma notarialna i pełny proces z rejestracją VAT oraz otwarciem rachunku zajmuje około 1–2 tygodni. Harmonogram ustalamy po konsultacji.'],['Czy muszę być fizycznie obecny?','W przypadku rejestracji S24 wszystko załatwiamy zdalnie — wystarczy podpis elektroniczny. Przy formie notarialnej wymagana jest jednorazowa wizyta u notariusza.'],['Jaki podatek płaci spółka z o.o.?','Standardowa stawka CIT wynosi 19%. Mali podatnicy mogą korzystać z preferencyjnej stawki 9%. Alternatywą jest estoński CIT, w którym zysk zatrzymany w spółce nie jest opodatkowany — podatek powstaje dopiero przy wypłacie zysku.']]},
{slug:'przeksztalcenia-jdg',label:'Przekształcenia JDG w spółki',subtitle:'Bez przerwy w działalności',h1:'Z JDG w spółkę —',h1i:'bez przerwy w działalności.',lead:'Spółka wstępuje w Twoje prawa i obowiązki — co do zasady zachowujesz umowy i historię firmy. Najpierw sprawdzamy, czy to się opłaca.',cta:'Zapytaj o przekształcenie',detail:'comparison',detailTitle:'JDG vs Sp. z o.o.',
 benefits:[['Ochrona majątku','Odpowiedzialność ograniczona do majątku spółki, nie całego majątku osobistego.'],['Ciągłość działalności','Spółka wstępuje w prawa i obowiązki JDG — umowy z klientami zachowane.'],['Optymalizacja podatkowa','Dostęp do CIT 9%/19%, estońskiego CIT i innych struktur.'],['Gotowość na inwestora','Struktura spółki ułatwia wprowadzenie wspólnika lub inwestora.']],
 faq:[['Czy przy przekształceniu JDG tracę umowy z klientami?','Nie. Zgodnie z przepisami, spółka przekształcana wstępuje w ogół praw i obowiązków przekształcanej JDG. Oznacza to, że umowy z kontrahentami, NIP i historia działalności są zachowane. O przekształceniu informujemy kontrahentów, ale nie jest to weta w umowach.'],['Czy przekształcenie jest kosztowne?','Koszty obejmują sporządzenie planu przekształcenia, umowy spółki, wkładu niepieniężnego oraz opłaty sądowe. Po analizie przedstawiamy wycenę z góry.'],['Jak długo trwa przekształcenie?','Proces trwa zazwyczaj 2–4 tygodnie, w zależności od złożoności struktury i formy umowy spółki. Harmonogram ustalamy po analizie.']]},
{slug:'ksiegowosc',label:'Księgowość',subtitle:'Dla JDG i spółek',h1:'Księgowość, której',h1i:'możesz ufać.',lead:'KPiR, ryczałt, pełne księgi, sprawozdania i raporty zarządcze. VAT, JPK, KSeF, kadry i płace oraz estoński CIT — wszystko w jednym miejscu.',cta:'Poproś o ofertę',detail:'tabs',detailTitle:'Zakres usług',
 benefits:[['Terminowość gwarantowana','JPK, VAT, KSeF i deklaracje składane zawsze na czas.'],['Optymalizacja podatkowa','Coroczny przegląd formy opodatkowania i rekomendacje.'],['Raporty zarządcze','Czytelne raporty przychodów, kosztów i wskaźników.'],['Stały opiekun','Jedna osoba kontaktowa, która zna Twoją firmę.']],
 faq:[['Czy obsługujecie zarówno JDG, jak i spółki?','Tak. Prowadzimy księgowość dla JDG (KPiR, ryczałt) oraz spółek z o.o. (pełne księgi rachunkowe, sprawozdania finansowe). Wybór formy zależy od struktury Twojej działalności.'],['Co z KSeF?','Jesteśmy gotowi na wdrożenie KSeF (Krajowy System e-Faktur). Obsługujemy e-faktury i przygotowujemy naszych klientów do pełnej cyfryzacji obiegu dokumentów.'],['Czy mogę przejść od innego biura rachunkowego?','Oczywiście. Organizujemy przejęcie księgowości bez przerw — pobieramy dokumentację, weryfikujemy stan kont i przejmujemy obowiązki sprawozdawcze. Szczegóły ustalamy podczas konsultacji.']]},
{slug:'fundacje-rodzinne',label:'Fundacje rodzinne',subtitle:'Sukcesja na pokolenia',h1:'Majątek rodziny. Jedna wola.',h1i:'Wiele pokoleń.',lead:'Sukcesja bez rozdrabniania majątku, z zasadami zapisanymi w statucie. Fundacja rodzinna daje kontrolę i ochronę — na pokolenia.',cta:'Porozmawiajmy o sukcesji',detail:'pillars',detailTitle:'Trzy filary fundacji rodzinnej',
 benefits:[['Ochrona majątku','Majątek w fundacji jest chroniony i nie ulega rozdrobnieniu.'],['Zasady w statucie','To Ty decydujesz, kto i na jakich warunkach korzysta z majątku.'],['Sukcesja bez konfliktów','Wola założyciela zapisana w statucie minimalizuje spory rodzinne.'],['Korzyści podatkowe','Fundacja rodzinna oferuje preferencyjne opodatkowanie CIT.']],
 faq:[['Czym jest fundacja rodzinna?','Fundacja rodzinna to instytucja prawna funkcjonująca w Polsce od 2023 r., która pozwala na gromadzenie, zarządzanie i przekazywanie majątku kolejnym pokoleniom. Fundację zakłada się aktem notarialnym, a rejestr prowadzi Sąd Okręgowy w Piotrkowie Trybunalskim.'],['Jakie majątek można wniesić do fundacji?','Do fundacji rodzinnej można wnieść m.in. środki pieniężne, nieruchomości, udziały w spółkach oraz inne prawa majątkowe. Wkład jest wyłączony z majątku osobistego fundatora i zarządzany zgodnie ze statutem.'],['Czy fundacja rodzinna płaci CIT?','Tak, ale na preferencyjnych zasadach. Dochody fundacji z działalności gospodarczej podlegają CIT 25%, natomiast wypłaty na rzecz beneficjentów mogą korzystać z niższych stawek — w zależności od stopnia pokrewieństwa, nawet 0% dla najbliższej rodziny.']]},
{slug:'restrukturyzacja',label:'Restrukturyzacja',subtitle:'Poufnie i skutecznie',h1:'Stabilność wtedy, gdy jest',h1i:'najbardziej potrzebna.',lead:'Poufna diagnoza, dobór postępowania i rozmowy z wierzycielami. Pomagamy odzyskać płynność i chronić firmę przed upadłością.',cta:'Umów poufną rozmowę',detail:'accordion',detailTitle:'Cztery postępowania restrukturyzacyjne',
 benefits:[['Poufność','Postępowanie restrukturyzacyjne może być prowadzone w trybie niejawnym.'],['Dobór postępowania','Wybieramy najwłaściwszą formę: A, B, C lub D — dopasowaną do sytuacji.'],['Rozmowy z wierzycielami','Negocjujemy układ z wierzycielami i chronimy firmę przed egzekucją.'],['Diagnoza','Analiza płynności, zobowiązań i perspektyw — zanim podejmiesz decyzję.']],
 faq:[['Kiedy warto rozważyć restrukturyzację?','Restrukturyzację warto rozważyć, gdy firma traci płynność finansową, zalega z płatnościami wobec wierzycieli lub widzi ryzyko niewypłacalności w najbliższych miesiącach. Im wcześniej podejmiesz działania, tym szerszy wachlarz dostępnych rozwiązań.'],['Czy restrukturyzacja jest jawna?','Postępowania restrukturyzacyjne mogą być prowadzone w trybie niejawnym — otwarcie postępowania nie musi być ogłaszane publicznie. Poufność to kluczowa zaleta tego mechanizmu.'],['Czy restrukturyzacja to upadłość?','Nie. Restrukturyzacja ma na celu naprawę firmy i zawarcie układu z wierzycielami, podczas gdy upadłość likwiduje majątek. Restrukturyzacja jest narzędziem ochronnym, dostępnym gdy firma jest jeszcze wypłacalna lub znajduje się na granicy niewypłacalności.']]}
];
const COMPARISON=[['Odpowiedzialność','Całym majątkiem osobistym','Ograniczona do majątku spółki*'],['Opodatkowanie','Skala / liniowy / ryczałt','CIT 9% / 19% lub estoński CIT'],['Sukcesja','Zarząd sukcesyjny (ograniczony)','Udziały dziedziczne, fundacja rodzinna'],['Wspólnik / inwestor','Trudne bez przekształcenia','Naturalne — nowe udziały lub podwyższenie kapitału']];
const PROCEDURES=[['A','Zatwierdzenie układu','Uproszczone postępowanie dla firm, które mogą przedstawić wierzycielom gotowy układ i uzyskać jego zatwierdzenie bez pełnego postępowania. Najszybsza forma — przy odpowiednim przygotowaniu trwa kilku tygodni.'],['B','Przyspieszone postępowanie układowe','Postępowanie z dłuższym ochronnym okresem, w którym firma jest chroniona przed egzekucją komorniczą i Krajowym Rejestrze Długowym. Układ jest przygotowywany z nadzorem nadzorcy sądowego.'],['C','Postępowanie układowe','Pełne postępowanie układowe z ochroną przed wierzycielami i możliwością restrukturyzacji zobowiązań. Stosowane przy większej liczbie wierzycieli i bardziej złożonej strukturze zadłużenia.'],['D','Postępowanie sanacyjne','Najszersze postępowanie, obejmujące głęboką restrukturyzację firmy — likwidację nierentownych działów, sprzedaż aktywów i reorganizację. Dostępne gdy inne formy mogą być niewystarczające.']];
const ACCOUNTING={jdg:[['KPiR / ryczałt','Pełna księgowość w formie KPiR lub ryczałtu'],['VAT, JPK i KSeF','Deklaracje i pliki JPK na czas'],['ZUS i składka zdrowotna','Rozliczenia comiesięczne'],['PIT roczny','Zeznanie roczne i analiza formy opodatkowania'],['Kadry i płace','Obsługa pracowników (opcjonalnie)'],['Doradztwo podatkowe','Rekomendacje i optymalizacja']],sp:[['Księgi rachunkowe','Pełna księgowość spółki z o.o.'],['VAT, JPK i KSeF','Deklaracje i pliki na czas'],['CIT i sprawozdanie finansowe','Roczne sprawozdanie do KRS'],['Estoński CIT','Wdrożenie i obsługa'],['Kadry i płace','ZUS, PFR, lista płac'],['Raporty zarządcze','Czytelne wskaźniki dla zarządu']]};
const CHECKLIST=['Konsultacja i projekt struktury udziałów','Umowa S24 lub notarialna','Wniosek do KRS','Zgłoszenie do CRBR','Rejestracja VAT i VAT-UE','Pomoc w otwarciu rachunku bankowego','Uchwały i dokumenty korporacyjne','Wdrożenie księgowości'];
const TRUST=['Tajemnica zawodowa — pełna poufność','Podpis elektroniczny — bez wizyt w urzędach','Wycena po analizie, przed startem prac','Jeden opiekun — od startu do końca'];
/* Nowy proces — sformułowany ogólnie, pasuje do wszystkich usług */
const PROCESS=[
 ['Bezpłatna rozmowa wstępna','15 minut, wyłącznie online. Krótkie rozeznanie: czego dotyczy sprawa i czy możemy pomóc.'],
 ['Analiza i wycena','Analizujemy Twoją sytuację, proponujemy rozwiązanie i przedstawiamy wycenę przed rozpoczęciem prac.'],
 ['Realizacja','Przygotowujemy dokumenty, składamy wnioski i prowadzimy sprawę we właściwych urzędach i sądach.'],
 ['Stała opieka','Gdy sprawa tego wymaga, zostajemy przy Tobie: księgowość, bieżące sprawy firmy i zmiany w przepisach.']];
const AUDPH=[3,2,5,4],AUDPOS=['50% 28%','50% 24%','50% 30%','50% 28%'];
const AUDIENCE=[
 ['Zakładam firmę','Zakładasz spółkę i chcesz zrobić to dobrze od pierwszego dnia.',['Struktura udziałów i umowa spółki','Rejestracja VAT i KRS','Wdrożenie księgowości'],'registration','Zakładanie spółek z o.o.'],
 ['Przekształcam JDG','Twoja JDG urosła i potrzebuje lepszej ochrony.',['Analiza opłacalności przekształcenia','Zachowanie ciągłości działalności','Optymalizacja podatkowa'],'conversion','Przekształcenia JDG w spółki'],
 ['Planuję sukcesję','Chcesz, by firma i majątek przetrwały pokolenia.',['Projekt fundacji rodzinnej','Statut i zasady dla beneficjentów','Korzyści podatkowe sukcesji'],'foundation','Fundacje rodzinne'],
 ['Firma w kryzysie','Płynność słabnie i potrzebujesz planu.',['Poufna diagnoza sytuacji','Dobór postępowania restrukturyzacyjnego','Rozmowy z wierzycielami'],'restructuring','Restrukturyzacja']];
const WHY=[
 ['Oszczędzasz czas','My przygotowujemy dokumenty i kontaktujemy się z urzędami — Ty skupiasz się na biznesie.'],
 ['Optymalizujesz podatki','Dobieramy formę opodatkowania i strukturę, która jest legalna i efektywna.'],
 ['Chronisz majątek','Spółka, fundacja rodzinna i planowanie sukcesji — wszystko po to, by chronić to, co zbudowałeś.'],
 ['Wiesz, na czym stoisz','Wycena po analizie, przed rozpoczęciem prac. Bez niespodzianek na etapie realizacji.'],
 ['Działasz cyfrowo','Podpis elektroniczny i zdalna obsługa — bez wizyt w urzędach.'],
 ['Masz jednego opiekuna','Od startu do końca jedna osoba zna Twoją sprawę i jest Twoim kontaktem.']];
const FAQ=[
 ['Ile trwa założenie spółki z o.o.?','Rejestracja przez system S24 trwa zazwyczaj 1–3 dni robocze od złożenia wniosku. Forma notarialna i pełny proces z rejestracją VAT oraz otwarciem rachunku zajmuje około 1–2 tygodni. Harmonogram ustalamy po konsultacji.'],
 ['Czy przy przekształceniu JDG tracę umowy z klientami?','Nie. Zgodnie z przepisami, spółka przekształcana wstępuje w ogół praw i obowiązków przekształcanej JDG. Oznacza to, że umowy z kontrahentami, NIP i historia działalności są zachowane. O przekształceniu informujemy kontrahentów, ale nie jest to weta w umowach.'],
 ['Jaki podatek płaci spółka z o.o.?','Standardowa stawka CIT wynosi 19%. Mali podatnicy mogą korzystać z preferencyjnej stawki 9%. Alternatywą jest estoński CIT, w którym zysk zatrzymany w spółce nie jest opodatkowany — podatek powstaje dopiero przy wypłacie zysku.'],
 ['Czym jest fundacja rodzinna?','Fundacja rodzinna to instytucja prawna funkcjonująca w Polsce od 2023 r., która pozwala na gromadzenie, zarządzanie i przekazywanie majątku kolejnym pokoleniom. Fundację zakłada się aktem notarialnym, a rejestr prowadzi Sąd Okręgowy w Piotrkowie Trybunalskim.'],
 ['Kiedy warto rozważyć restrukturyzację?','Restrukturyzację warto rozważyć, gdy firma traci płynność finansową, zalega z płatnościami wobec wierzycieli lub widzi ryzyko niewypłacalności w najbliższych miesiącach. Im wcześniej podejmiesz działania, tym szerszy wachlarz dostępnych rozwiązań.'],
 ['Czy wszystko mogę załatwić zdalnie?','Większość spraw — w tym założenie spółki przez S24, księgowość i przygotowanie dokumentów — obsługujemy zdalnie z podpisem elektronicznym. Wyjątkiem jest akt notarialny (umowa spółki w formie notarialnej, fundacja rodzinna), który wymaga jednorazowej wizyty u notariusza.']];
const bySlug=s=>SERVICES.find(x=>x.slug===s);
const pad=i=>String(i+1).padStart(2,'0');

/* ===== WIDOKI ===== */
const btn=(label,cls,attrs='')=>`<button class="btn ${cls}" ${attrs}>${label}<span class="bi">${ICON.arrow}</span></button>`;
const alink=(label,href,cls='btn-white')=>`<a class="btn ${cls}" href="${href}">${label}<span class="bi">${ICON.arrow}</span></a>`;
const ck=()=>`<span class="ck">${ICON.check}</span>`;
const eyebrow=t=>`<div class="eyebrow"><i></i>${t}</div>`;
const secHead=(t,h,lead)=>`<div class="sec-head">${eyebrow(t)}<h2>${h}</h2>${lead?`<p class="lead">${lead}</p>`:''}</div>`;
const accHtml=(items,keyed)=>`<div class="faq">${items.map((f,i)=>`<div class="acc${i===0?' open':''}"><button class="acc-h" aria-expanded="${i===0}"><span>${keyed?`<span class="acc-key">${f[3]}</span>`:''}${f[0]}</span><i></i></button><div class="acc-b"><div><p>${f[1]}</p></div></div></div>`).join('')}</div>`;
const faqHtml=items=>accHtml(items,false);
const faqBlock=(items,h)=>`<div class="faq-wrap"><div class="faq-head">${eyebrow('FAQ')}<h2>${h}</h2><p class="lead">Nie widzisz swojego pytania? Odpowiadamy w ciągu jednego dnia roboczego.</p>${btn('Umów rozmowę','btn-ink','data-book')}</div>${faqHtml(items)}</div>`;
const procList=()=>`<div class="proc-list">${PROCESS.map((p,i)=>`<div class="bz pstep"><div class="core"><div class="tile">${ICON[PSTEP_ICON[i]]}</div><div><span class="pn">0${i+1}</span><h3>${p[0]}</h3><p>${p[1]}</p></div></div></div>`).join('')}</div>`;
const WHYICON=['clock','trend','shield','doc','monitor','user'];

const secHeadL=(t,h,lead)=>`<div class="sec-headL"><div>${eyebrow(t)}<h2>${h}</h2></div>${lead?`<p class="lead">${lead}</p>`:''}</div>`;
const mockPrivacy=cls=>`<div class="mock bz ${cls}"><div class="core"><div class="big">${ICON.lock}</div><h4>Poufność</h4><p>Tajemnica zawodowa — pełna poufność.</p></div></div>`;
const mockSign=cls=>`<div class="mock bz ${cls}"><div class="core"><div class="big">${ICON.sign}</div><h4>Podpis elektroniczny</h4><p>Bez wizyt w urzędach.</p></div></div>`;
const mockList=(cls,title,rows)=>`<div class="mock bz ${cls}"><div class="core"><div class="cap"><span>W skrócie</span></div><h4>${title}</h4>${rows.map((r,i)=>`<div class="row${i===rows.length-1?' act':''}"><span class="ck">${i===rows.length-1?'':ICON.check}</span>${r}</div>`).join('')}</div></div>`;
const UI_TABS=[['Spółka z o.o.',CHECKLIST.slice(0,5),'zakladanie-spolek','uiReg','Zobacz: zakładanie spółek z o.o.'],['JDG → spółka',SERVICES[1].benefits.map(b=>b[0]),'przeksztalcenia-jdg','uiJdg','Zobacz: przekształcenia JDG w spółki'],['Księgowość',ACCOUNTING.jdg.slice(0,5).map(x=>x[0]),'ksiegowosc','uiAcc','Zobacz: księgowość']];
const uiLink=t=>`<a class="arrow-link ui-link" id="ui-link" href="#${t[2]}">${t[4]}<span class="bi">${ICON.arrow}</span></a>`;
const uiRows=l=>l.map((r,i)=>`<div class="urow${i===l.length-1?' act':''}"><span class="ck">${i===l.length-1?'':ICON.check}</span>${r}</div>`).join('');
const PSTEP_ICON=['chat','trend','doc','shield'];
function header(){
 const links=[['Jak działamy','#proces'],['Dla kogo','#dla-kogo'],['Kontakt','#formularz']];
 return `<header class="header"><div class="pill">
 <a href="#start" class="logo" aria-label="W Stronę Biznesu — strona główna"><img class="logo-img" src="logo.png" width="848" height="360" alt="W Stronę Biznesu"></a>
 <nav class="nav" aria-label="Główna">
  <div class="dd"><button class="nl" aria-expanded="false" aria-haspopup="true" data-dd>Usługi ▾</button>
   <div class="dd-menu bz"><div class="core">${SERVICES.map(s=>`<a href="#${s.slug}">${s.label}<small>${s.subtitle}</small></a>`).join('')}</div></div></div>
  ${links.map(l=>`<a href="${l[1]}">${l[0]}</a>`).join('')}
 </nav>
 <button class="btn btn-gold btn-sm" data-book>Umów rozmowę<span class="bi">${ICON.arrow}</span></button>
 <button class="burger" aria-label="Menu" aria-expanded="false" data-burger><i></i><i></i></button>
 </div></header>
 <div class="mmenu" id="mmenu"><a class="mi" style="--i:0" href="#uslugi">Usługi</a>
  <div class="sub mi" style="--i:1">${SERVICES.map(s=>`<a href="#${s.slug}">${s.label}</a>`).join('')}</div>
  ${links.map((l,i)=>`<a class="mi" style="--i:${i+2}" href="${l[1]}">${l[0]}</a>`).join('')}
  <div class="mi" style="--i:6">${btn('Umów rozmowę','btn-gold','data-book')}</div></div>`;
}

function policy(){
 const L=(...i)=>`<ul>${i.map(x=>`<li>${x}</li>`).join('')}</ul>`;
 return `<main id="main"><section class="hero s-hero legal-hero"><div class="wrap">
  <h1 class="rise" style="--d:60ms">Polityka <em>prywatności</em></h1>
  <p class="lead rise" style="--d:240ms">W Stronę Biznesu sp. z o.o. · Data publikacji: 2 grudnia 2026 r.</p></div></section>
 <section class="sec"><div class="wrap"><article class="legal">
 <h2>1. Administrator danych</h2>
 <p>Administratorem Twoich danych osobowych jest W Stronę Biznesu sp. z o.o. z siedzibą przy ul. Juliana Smulikowskiego 4A/21, 00-389 Warszawa, wpisana do Krajowego Rejestru Sądowego pod numerem KRS 0001280472, NIP 5253115902.</p>
 <p>Kontakt z Administratorem:</p>${L('e-mail: <a href="mailto:biuro@wstronebiznesu.com">biuro@wstronebiznesu.com</a>','telefon: <a href="tel:+48455525411">+48 455 525 411</a>')}
 <h2>2. Jakie dane zbieramy</h2><p>Zbieramy następujące dane osobowe:</p>
 ${L('imię i nazwisko,','numer telefonu,','adres e-mail,','nazwę spółki lub numer KRS (jeśli dotyczy),','treść odpowiedzi z formularza kontaktowego, w tym z formularzy reklamowych na Facebooku i Instagramie.')}
 <h2>3. Cele i podstawy przetwarzania</h2><p>Twoje dane przetwarzamy w następujących celach:</p>
 ${L('odpowiedź na zapytanie oraz przygotowanie i przedstawienie oferty, a także kontakt w tej sprawie – na podstawie art. 6 ust. 1 lit. b RODO (podjęcie działań na żądanie osoby, której dane dotyczą, przed zawarciem umowy),','ustalenie, dochodzenie lub obrona roszczeń – na podstawie art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes Administratora).')}
 <p>Danych nie wykorzystujemy do newslettera, ofert marketingowych ani remarketingu. Gdyby to się zmieniło, poprosimy o osobną zgodę.</p>
 <h2>4. Odbiorcy danych</h2><p>Twoje dane mogą być przekazywane następującym kategoriom odbiorców:</p>
 ${L('dostawcy systemu CRM (HubSpot – dane przetwarzane na terenie Unii Europejskiej),','dostawca usług poczty elektronicznej i kalendarza (Google Workspace),','Meta Platforms Ireland Limited – w przypadku wypełnienia formularza reklamowego na Facebooku lub Instagramie (jako współadministrator lub podmiot przetwarzający, w zależności od konfiguracji kampanii).')}
 <p>Nie sprzedajemy Twoich danych osobowych.</p>
 <h2>5. Okres przechowywania danych</h2><p>Dane przechowujemy:</p>
 ${L('do zakończenia rozmów dotyczących oferty,','jeżeli nie dojdzie do zawarcia umowy – najdłużej przez 12 miesięcy od ostatniego kontaktu,','w przypadku zawarcia umowy – przez okres wymagany przepisami prawa.')}
 <h2>6. Twoje prawa</h2><p>Przysługuje Ci prawo do:</p>
 ${L('dostępu do swoich danych oraz otrzymania ich kopii,','sprostowania (poprawienia) danych,','usunięcia danych,','ograniczenia przetwarzania,','przenoszenia danych,','wniesienia sprzeciwu wobec przetwarzania danych na podstawie prawnie uzasadnionego interesu (art. 6 ust. 1 lit. f RODO),','wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).')}
 <p>Aby skorzystać z powyższych praw, wystarczy napisać na adres: <a href="mailto:biuro@wstronebiznesu.com">biuro@wstronebiznesu.com</a>.</p>
 <h2>7. Przekazywanie danych poza Europejski Obszar Gospodarczy</h2>
 <p>Część dostawców usług (w szczególności Meta Platforms oraz Google) może przetwarzać dane poza Europejskim Obszarem Gospodarczym. W takich przypadkach przekazywanie danych odbywa się na podstawie standardowych klauzul umownych zatwierdzonych przez Komisję Europejską lub na podstawie decyzji stwierdzającej odpowiedni stopień ochrony.</p>
 <h3>Informacja dodatkowa dotycząca formularzy na Facebooku i Instagramie</h3>
 <p>W przypadku formularzy reklamowych (Lead Ads) dane są przekazywane również do Meta Platforms Ireland Limited zgodnie z zasadami określonymi w polityce prywatności Meta. Szczegóły dotyczące przetwarzania danych przez Meta znajdziesz w dokumentacji Meta Platforms.</p>
 <p class="legal-end">Polityka obowiązuje od dnia publikacji. W razie pytań dotyczących przetwarzania danych osobowych prosimy o kontakt na adres <a href="mailto:biuro@wstronebiznesu.com">biuro@wstronebiznesu.com</a>.</p>
 </article></div></section>
 ${contactForm()}
 </main>`;
}
function footer(){
 return `<footer class="footer" id="kontakt"><div class="wrap"><div class="bz"><div class="core foot-core"><div class="foot-grid">
 <div class="brand"><div class="logo" style="margin:0"><img class="logo-img logo-foot" src="logo-white.png" width="848" height="360" alt="W Stronę Biznesu"></div><p>Kancelaria i doradztwo dla firm, które myślą długoterminowo.</p><ul class="soc" aria-label="Media społecznościowe"><li><a aria-label="LinkedIn (profil wkrótce)" aria-disabled="true" role="link" data-soc><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.82-2 3.75-2 4 0 4.74 2.6 4.74 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.700V21h-4V9.5Z"/></svg></a></li><li><a aria-label="Facebook (profil wkrótce)" aria-disabled="true" role="link" data-soc><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.600-1.500h1.700V3.400c-.3 0-1.300-.1-2.400-.1-2.400 0-4 1.400-4 4.100v2.400H7.700V13h2.700v8h3.100Z"/></svg></a></li><li><a aria-label="X (profil wkrótce)" aria-disabled="true" role="link" data-soc><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.800 3h3.100l-6.800 7.700L22 21h-6.200l-4.900-6.400L5.300 21H2.200l7.200-8.300L1.900 3h6.400l4.400 5.800L17.800 3Zm-1.100 16.200h1.700L7.300 4.700H5.500l11.200 14.500Z"/></svg></a></li></ul></div>
 <div><h4>Usługi</h4><ul>${SERVICES.map(s=>`<li><a href="#${s.slug}">${s.label}</a></li>`).join('')}</ul></div>
 <div><h4>Nawigacja</h4><ul><li><a href="#uslugi">Usługi</a></li><li><a href="#proces">Jak działamy</a></li><li><a href="#dla-kogo">Dla kogo</a></li><li><a href="#faq">FAQ</a></li><li><a href="#" data-book>Umów konsultację</a></li></ul></div>
 <div class="contact-card"><h4>Kontakt</h4><ul>
<li class="c-row"><span class="c-ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 0 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg></span><span>ul. Juliana Smulikowskiego 4A/21<br>00-389 Warszawa</span></li>
<li class="c-row"><span class="c-ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg></span><a class="c-big" href="tel:+48455525411">+48 455 525 411</a></li>
<li class="c-row"><span class="c-ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></span><a class="c-big" href="mailto:biuro@wstronebiznesu.com">biuro@wstronebiznesu.com</a></li>
<li class="c-row"><span class="c-ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><span class="ph">pon.–pt. [GODZINY]</span></li></ul></div>
 </div><div class="foot-bot"><span>© 2026 W Stronę Biznesu. Wszelkie prawa zastrzeżone. Zdjęcia osób na stronie są poglądowe, wygenerowane przez AI.</span><span><a href="#polityka-prywatnosci">Polityka prywatności</a> · Regulamin · NIP 5253115902 · KRS 0001280472</span></div></div></div></div></footer>`;
}

function ctaBand(title,em,topic){
 const order=[6,1,3],pos={6:'50% 40%',1:'50% 40%',2:'50% 24%',3:'50% 28%',4:'50% 28%',5:'50% 30%'};
 const slides=order.map((n,i)=>PHOTOS[n].src?`<img class="cs${i===0?' on':''}" src="${n===6?'../photos/6z.jpg':PHOTOS[n].src}" width="1600" height="1200" alt="" style="object-position:${pos[n]}" decoding="async">`:'').join('');
 return `<section class="cta-sec"><div class="wrap"><div class="bz cta-box"><div class="core">
 <div class="cta-bg" aria-hidden="true" data-carousel="2400">${slides}</div><div class="cta-veil" aria-hidden="true"></div>
 <div class="cta-in">${eyebrow('Bezpłatna rozmowa wstępna')}<h2>${title} <em>${em}</em></h2><p>15 minut, wyłącznie online. Do niczego nie zobowiązuje. Odpowiadamy w ciągu jednego dnia roboczego.</p>${btn('Umów rozmowę','btn-gold','data-book="'+(topic||'')+'"')}</div>
 <span class="ai-badge">AI</span></div></div></div></section>`;
}
function home(){
 return `<main id="main">
 <section class="hero" id="start"><div class="wrap">
  <div class="rise">${eyebrow('Prawo · Podatki · Księgowość')}</div>
  <h1 class="rise" style="--d:100ms">Decyzje z <em>intencją.</em></h1>
  <p class="lead rise" style="--d:220ms">Strategia, prawo i finanse dla firm, które chcą działać <br class="dk-br">spokojnie, odważnie i na dłużej.</p>
  <div class="hero-cta rise" style="--d:340ms">${btn('Umów bezpłatną konsultację','btn-gold','data-book')}${alink('Zobacz usługi','#uslugi')}</div>
  <p class="hero-note rise" style="--d:420ms">Rozmowa wstępna: 15 minut, online.</p>
  <div class="stage rise" style="--d:520ms">
   <div class="bz hero-ui"><div class="core">
    <div class="ui-top"><div class="ui-tabs" role="tablist">${UI_TABS.map((t,i)=>`<button class="uitab" role="tab" aria-selected="${i===0}" data-uitab="${i}">${t[0]}</button>`).join('')}</div><span class="ui-tag">Przykładowy przebieg</span></div>
    <div class="ui-body"><div class="ui-list"><div id="ui-rows">${uiRows(UI_TABS[0][1])}</div>${uiLink(UI_TABS[0])}</div><div class="ui-art"><div class="thumb" id="ui-thumb">${ART.uiReg()}</div></div></div>
   </div></div></div>
  <div class="hero-end"></div>
 </div></section>
 <section class="sec" id="uslugi"><div class="wrap">
  ${secHeadL('Usługi','Jeden spójny kierunek <em>dla Twojego biznesu.</em>','Od pierwszej umowy spółki, przez codzienną księgowość, po sukcesję i trudne momenty.')}
  <div class="panel"><div class="bento">${SERVICES.map((s,i)=>`<a class="bz b${i+1}" href="#${s.slug}"><div class="core"><div class="thumb">${ART[ART.byService[s.slug]]()}</div><div class="body"><span class="num">${pad(i)}</span><h3>${s.label}</h3><p>${s.lead}</p><span class="arrow-link">Poznaj szczegóły<span class="bi">${ICON.arrow}</span></span></div></div></a>`).join('')}</div></div>
 </div></section>
 <section class="sec" id="proces" style="padding-top:20px"><div class="wrap"><div class="proc">
  <div class="proc-l bz warm"><div class="core" style="background:linear-gradient(170deg,#FBEBDD,#F5DCC6)"><div style="padding:34px 34px 0">${eyebrow('Jak działamy')}<h2>Prosty proces. <em>Solidny efekt.</em></h2><p class="lead">Niezależnie od sprawy pracujemy według tych samych czterech kroków — dzięki temu zawsze wiesz, co się dzieje i co będzie dalej.</p></div><div style="padding:10px;margin-top:26px">${photo(1,'wide')}</div></div></div>
  <div>${procList()}<div class="proc-cta">${btn('Zacznij od rozmowy','btn-gold','data-book')}</div></div>
 </div></div></section>
 <section class="sec" id="dla-kogo" style="padding-top:40px"><div class="wrap">
  ${secHeadL('Dla kogo','Wsparcie dopasowane do <em>etapu Twojej firmy.</em>')}
  <div class="aud-grid">${AUDIENCE.map((a,i)=>`<article class="bz aud"><div class="core"><div class="thumb aud-art">${ART[a[3]]().replace('slice','meet')}</div><div class="in"><h3>${a[0]}</h3><p>${a[1]}</p><ul>${a[2].map(p=>`<li>${ck()}${p}</li>`).join('')}</ul><button class="arrow-link" data-book="${a[4]}">Porozmawiajmy<span class="bi">${ICON.arrow}</span></button></div></div></article>`).join('')}</div>
 </div></section>
 <section class="sec" style="padding-top:40px"><div class="wrap">
  ${secHeadL('Dlaczego my','Mniej formalności. <em>Więcej spokoju.</em>')}
  <div class="why">${WHY.map((w,i)=>`<div class="bz w${i+1}"><div class="core"><div class="ic">${ICON[WHYICON[i]]}</div><div><b>${w[0]}</b><p>${w[1]}</p></div></div></div>`).join('')}<div class="bz wph2"><div class="core"><img src="${PHOTOS[3].src}" alt="Ceramiczka w swojej pracowni (zdjęcie poglądowe wygenerowane przez AI)" width="1200" height="1604" loading="lazy"><span class="ai-badge">AI</span></div></div><div class="bz wph"><div class="core">${PHOTOS[6].src?`<img src="${PHOTOS[6].src}" alt="Dwóch zadowolonych przedsiębiorców przy kawie (zdjęcie poglądowe wygenerowane przez AI)" width="1600" height="1197" loading="lazy"><span class="ai-badge">AI</span>`:photo(6)}</div></div></div>
 </div></section>
 <section class="sec" id="faq"><div class="wrap">
  ${faqBlock(FAQ,'Najczęstsze pytania, <em>jasne odpowiedzi.</em>')}
 </div></section>
 ${ctaBand('Zbudujmy fundamenty','Twojej firmy.')}
 ${contactForm()}
 </main>`;
}
function contactForm(){
 const topics=['Zakładanie spółki z o.o.','Przekształcenie JDG w spółkę','Księgowość','Fundacja rodzinna','Restrukturyzacja','Inna sprawa'];
 const ic=d=>`<span class="c-ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg></span>`;
 return `<section class="sec" id="formularz"><div class="wrap"><div class="cf-grid">
  <div class="cf-intro">${eyebrow('Kontakt')}<h2>Napisz, <em>odpowiemy.</em></h2>
   <p class="lead">Opisz krótko, w czym możemy pomóc.<br class="br-d"> Wrócimy do Ciebie w godzinach pracy.</p>
   <ul class="cf-list">
    <li>${ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>')}<a href="tel:+48455525411">+48 455 525 411</a></li>
    <li>${ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>')}<a href="mailto:biuro@wstronebiznesu.com">biuro@wstronebiznesu.com</a></li>
    <li>${ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')}<span class="ph">pon.–pt. [GODZINY]</span></li>
   </ul></div>
  <form class="bz cf" id="cf" novalidate><div class="core">
   <div class="cf-two">
    <div class="field"><label class="mlabel" for="cf-name">Imię i nazwisko</label><input id="cf-name" name="name" type="text" autocomplete="name" required aria-describedby="cf-name-e"><div class="err" id="cf-name-e" role="alert"></div></div>
    <div class="field"><label class="mlabel" for="cf-mail">E-mail</label><input id="cf-mail" name="email" type="email" autocomplete="email" required aria-describedby="cf-mail-e"><div class="err" id="cf-mail-e" role="alert"></div></div>
   </div>
   <div class="cf-two">
    <div class="field"><label class="mlabel" for="cf-tel">Telefon <span class="opt-l">(opcjonalnie)</span></label><input id="cf-tel" name="tel" type="tel" autocomplete="tel"></div>
    <div class="field"><label class="mlabel" for="cf-topic">Czego dotyczy sprawa?</label><select id="cf-topic" name="topic">${topics.map(t=>`<option>${t}</option>`).join('')}</select></div>
   </div>
   <div class="field"><label class="mlabel" for="cf-msg">Wiadomość</label><textarea id="cf-msg" name="msg" rows="3" maxlength="1000" required aria-describedby="cf-msg-h cf-msg-e"></textarea><div class="hint" id="cf-msg-h">Nie podawaj w wiadomości szczegółów sprawy ani danych wrażliwych. Omówimy je w rozmowie.</div><div class="err" id="cf-msg-e" role="alert"></div></div>
   <button class="btn btn-gold cf-send" type="submit">Wyślij wiadomość<span class="cf-arrow">${ICON.arrow}</span></button>
   <p class="cf-info">Dane z formularza wykorzystamy wyłącznie, aby odpowiedzieć na Twoje zapytanie. Administratorem jest W Stronę Biznesu sp. z o.o. Szczegóły w <a href="#polityka-prywatnosci">Polityce prywatności</a>.</p>
  </div></form></div></div></section>`;
}
function detail(s){
 const t=s.detail;
 if(t==='checklist')return `<ul class="check">${CHECKLIST.map(c=>`<li>${ck()}${c}</li>`).join('')}</ul>`;
 if(t==='comparison')return `<div class="cmp-wrap"><table class="cmp"><thead><tr><th>Kryterium</th><th>JDG</th><th class="hl">Sp. z o.o.</th></tr></thead><tbody>${COMPARISON.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td class="hl">${r[2]}</td></tr>`).join('')}</tbody></table></div><p class="cmp-note">* z zastrzeżeniem art. 299 KSH</p>`;
 if(t==='tabs')return `<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true" data-tab="jdg">Dla JDG</button><button class="tab" role="tab" aria-selected="false" data-tab="sp">Dla spółek</button></div><div class="tab-items" id="tab-items">${tabItems('jdg')}</div>`;
 if(t==='pillars'){const P=[['I','Sukcesja bez rozdrabniania','Majątek w fundacji pozostaje w całości — nie dzieli się między spadkobierców. Fundacja zarządza aktywami zgodnie z Twoją wolą.'],['II','Statut na pokolenia','W statucie określasz, kto jest beneficjentem, na jakich warunkach korzysta z majątku i kto zarządza fundacją. To Ty ustalasz zasady.'],['III','Ochrona i korzyści podatkowe','Majątek chroniony przed wierzycielami, a dochody fundacji korzystają z preferencyjnego CIT. Wypłaty dla najbliższej rodziny mogą być zwolnione.']];
  return `<div class="pillars"><div class="thumb">${ART.foundation()}</div><div>${P.map(p=>`<div class="pillar"><span class="n">${p[0]}</span><div><h3>${p[1]}</h3><p>${p[2]}</p></div></div>`).join('')}</div></div>`;}
 if(t==='accordion')return `<div class="acc-split"><div class="acc-ph"><img src="${PHOTOS[4].src}" width="1200" height="1600" alt="${PHOTOS[4].alt} (zdjęcie poglądowe wygenerowane przez AI)" loading="lazy"><span class="ai-badge">AI</span></div><div class="acc-main">${accHtml(PROCEDURES.map(p=>[p[1],p[2],0,p[0]]),true).replace('class="faq"','class="faq" style="max-width:none"')}</div></div>`;
 return '';
}
const tabItems=k=>ACCOUNTING[k].map(i=>`<div><b>${i[0]}</b><span>${i[1]}</span></div>`).join('');
function service(s){
 const others=SERVICES.filter(x=>x.slug!==s.slug);
 return `<main id="main">
 <section class="hero s-hero"><div class="wrap">
  <h1 class="rise" style="--d:140ms">${s.h1} <em>${s.h1i}</em></h1><p class="lead rise" style="--d:240ms">${s.lead}</p>
  <div class="hero-cta rise" style="--d:340ms">${btn(s.cta,'btn-gold','data-book="'+s.label+'"')}${alink('Jak działamy','#proces')}</div>
  <div class="stage rise" style="--d:460ms"><div class="bz"><div class="core"><div class="thumb">${ART[ART.byService[s.slug]]()}</div></div></div>
   </div>
  <div class="hero-end"></div>
 </div></section>
 <section class="sec" style="padding:40px 0 80px"><div class="wrap"><div class="benefits">${s.benefits.map((b,i)=>`<div class="bz benefit"><div class="core"><div class="ic">${ICON[CYCLE[i%4]]}</div><h3>${b[0]}</h3><p>${b[1]}</p></div></div>`).join('')}</div></div></section>
 <section class="sec" style="padding-top:40px"><div class="wrap"><div class="detail">${secHead('Zakres',s.detailTitle)}<div class="bz"><div class="core">${detail(s)}</div></div></div></div></section>
 <section class="sec"><div class="wrap">${faqBlock(s.faq,'Najczęstsze pytania')}</div></section>
 ${ctaBand(s.cta+'.','',s.label)}
 <section class="sec" style="padding-top:20px"><div class="wrap"><div class="sec-headL"><div><h2>Pozostałe <em>usługi</em></h2></div></div>
  <div class="other">${others.map(o=>`<a class="bz" href="#${o.slug}"><div class="core"><b>${o.label}</b><span class="s">${o.subtitle}</span><span class="arrow-link">Poznaj szczegóły<span class="bi">${ICON.arrow}</span></span></div></a>`).join('')}</div></div></section>
 ${contactForm()}
 </main>`;
}
let _car=[];
function initCarousels(){
 _car.forEach(clearInterval);_car=[];
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 document.querySelectorAll('[data-carousel]').forEach(el=>{
  const sl=[...el.querySelectorAll('.cs')];if(sl.length<2)return;let i=0;
  _car.push(setInterval(()=>{if(document.hidden)return;sl[i].classList.remove('on');i=(i+1)%sl.length;sl[i].classList.add('on')},+el.dataset.carousel||2400));
 });
}
function initReveal(){
 const sel=['.sec-head','.sec-headL','.panel','.aud','.why>.bz','.pstep','.proc-l','.faq>.acc','.benefit','.other>*','.detail .bz','.cta-box','.foot-core','.proc-cta'];
 const els=[];sel.forEach(q=>document.querySelectorAll('main '+q+(q==='.foot-core'?'':''), ).forEach(e=>els.push(e)));
 document.querySelectorAll('.foot-core').forEach(e=>els.push(e.closest('.bz')));
 const seen=new Set();
 if(!('IntersectionObserver' in window)){document.documentElement.classList.add('noio');return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -6% 0px'});
 els.forEach(e=>{if(!e||seen.has(e))return;seen.add(e);const sib=[...e.parentElement.children].indexOf(e);e.style.setProperty('--d',Math.min(sib%3,2)*90+'ms');e.classList.add('rv');io.observe(e)});
}

/* ===== ROUTER ===== */
const app=document.getElementById('app');let view=null;
function render(v){view=v;const s=bySlug(v);app.innerHTML=header()+(v==='polityka'?policy():s?service(s):home())+footer();document.title=(v==='polityka'?'Polityka prywatności — ':s?s.label+' — ':'')+'W Stronę Biznesu — Kancelaria i doradztwo dla firm';document.body.style.overflow='';initReveal();initCarousels();setLD(v);}

/* ===== DANE STRUKTURALNE (JSON-LD) ===== */
function setLD(v){const old=document.getElementById('ld');if(old)old.remove();
 const g=[{'@context':'https://schema.org','@type':'LegalService','name':'W Stronę Biznesu sp. z o.o.','description':'Spółki, przekształcenia, księgowość, fundacje rodzinne i restrukturyzacja — prowadzone przez jeden zespół.','telephone':'+48455525411','email':'biuro@wstronebiznesu.com','taxID':'5253115902','address':{'@type':'PostalAddress','streetAddress':'ul. Juliana Smulikowskiego 4A/21','postalCode':'00-389','addressLocality':'Warszawa','addressCountry':'PL'}}];
 if(v==='home')g.push({'@context':'https://schema.org','@type':'FAQPage','mainEntity':FAQ.map(q=>({'@type':'Question','name':q[0],'acceptedAnswer':{'@type':'Answer','text':q[1]}}))});
 const el=document.createElement('script');el.type='application/ld+json';el.id='ld';el.textContent=JSON.stringify(g);document.head.appendChild(el)}
function cleanHash(){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
function route(){
 let id='';try{id=decodeURIComponent(location.hash.replace('#',''))}catch(e){id=''}
 if(id==='polityka-prywatnosci'){if(view!=='polityka')render('polityka');window.scrollTo(0,0);return}
 if(id&&bySlug(id)){if(view!==id)render(id);window.scrollTo(0,0);return}
 if(id&&view&&document.getElementById(id)){document.getElementById(id).scrollIntoView({behavior:'smooth'});cleanHash();return}
 if(view!=='home')render('home');
 const el=id&&document.getElementById(id);
 if(el)setTimeout(()=>{el.scrollIntoView({behavior:'smooth'});cleanHash()},30);else window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);

/* ===== ZDARZENIA ===== */
document.addEventListener('keydown',e=>{if(!B||e.key!=='Tab')return;const m=document.querySelector('.modal');if(!m)return;const f=[...m.querySelectorAll('button:not([disabled]),input,a[href],[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent!==null);if(!f.length)return;const first=f[0],last=f[f.length-1],ae=document.activeElement;if(!m.contains(ae)||ae===m){e.preventDefault();first.focus();return}if(e.shiftKey&&ae===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&ae===last){e.preventDefault();first.focus()}});
document.addEventListener('click',e=>{
 if(e.target.closest('[data-soc]')){e.preventDefault();return}
 const bk=e.target.closest('[data-book]');
 if(bk){e.preventDefault();openBooking(bk.getAttribute('data-book')||'');return}
 const dd=e.target.closest('[data-dd]');
 if(dd){const p=dd.parentElement;const o=p.classList.toggle('open');dd.setAttribute('aria-expanded',o);return}
 document.querySelectorAll('.dd.open').forEach(d=>d.classList.remove('open'));
 const bg=e.target.closest('[data-burger]');
 if(bg){const m=document.getElementById('mmenu');const o=m.classList.toggle('open');bg.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';return}
 if(e.target.closest('.mmenu a')){closeMenu()}
 const ah=e.target.closest('.acc-h');
 if(ah){const acc=ah.closest('.acc');const was=acc.classList.contains('open');ah.closest('.faq').querySelectorAll('.acc').forEach(x=>{x.classList.remove('open');x.querySelector('.acc-h').setAttribute('aria-expanded','false')});if(!was){acc.classList.add('open');ah.setAttribute('aria-expanded','true')}return}
 const ut=e.target.closest('[data-uitab]');
 if(ut){document.querySelectorAll('.uitab').forEach(t=>t.setAttribute('aria-selected',t===ut));const T=UI_TABS[+ut.dataset.uitab];document.getElementById('ui-rows').innerHTML=uiRows(T[1]);document.getElementById('ui-thumb').innerHTML=ART[T[3]]();const L=document.getElementById('ui-link');L.setAttribute('href','#'+T[2]);L.firstChild.textContent=T[4];return}
 const tb=e.target.closest('[data-tab]');
 if(tb){document.querySelectorAll('.tab').forEach(t=>t.setAttribute('aria-selected',t===tb));document.getElementById('tab-items').innerHTML=tabItems(tb.dataset.tab)}
});
function closeMenu(){const m=document.getElementById('mmenu'),b=document.querySelector('[data-burger]');if(m)m.classList.remove('open');if(b){b.classList.remove('open');b.setAttribute('aria-expanded','false')}document.body.style.overflow=''}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();document.querySelectorAll('.dd.open').forEach(d=>d.classList.remove('open'));closeBooking()}});

/* ===== REZERWACJA (prototyp) ===== */
const SLOTS=['09:00','10:30','12:00','13:30','15:00','16:30'];
const BUSY={0:['10:30','13:30'],1:['09:00','15:00'],2:['12:00','16:30'],3:['10:30'],4:['13:30','15:00']};
const DN=['niedziela','poniedziałek','wtorek','środa','czwartek','piątek','sobota'];
const MN=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'];
let B=null,lastFocus=null;
function bizDays(n){const a=[];const d=new Date();while(a.length<n){if(d.getDay()%6)a.push(new Date(d));d.setDate(d.getDate()+1)}return a}
function openBooking(topic){lastFocus=document.activeElement;B={step:topic?1:0,topic,day:-1,slot:'',name:'',email:'',phone:'',consent:false,err:'',done:false,days:bizDays(5)};document.body.style.overflow='hidden';drawBooking()}
function closeBooking(){if(!B)return;B=null;document.getElementById('modal-root').innerHTML='';document.body.style.overflow='';lastFocus&&lastFocus.focus&&lastFocus.focus()}
const validEmail=v=>/^[^\s@<>"'`]+@[^\s@<>"'`]+\.[^\s@<>"'`]{2,}$/.test(v.trim());
function canNext(){if(B.step===0)return!!B.topic;if(B.step===1)return B.day>=0&&!!B.slot;return!!B.name.trim()&&validEmail(B.email)&&B.consent}
function drawBooking(keep){
 const root=document.getElementById('modal-root');const fd=d=>`${DN[d.getDay()]}, ${d.getDate()} ${MN[d.getMonth()]} ${d.getFullYear()}`;
 let body;
 if(B.done){body=`<div class="ok"><div class="tick">${ICON.check}</div><h2>Termin zarezerwowany.</h2><p class="sub">Dziękujemy! Wyślemy potwierdzenie na adres ${B.email}.</p>
 <div class="sum"><div><span>Temat</span>${B.topic}</div><div><span>Termin</span>${fd(B.days[B.day])}</div><div><span>Godzina</span>${B.slot}</div><div><span>Forma</span>Rozmowa online, 15 min</div></div>
 <p class="proto">To prototyp — rezerwacja nie została wysłana, a termin nie jest faktycznie zarezerwowany.</p><button class="btn btn-white btn-sm" data-close>Zamknij<span class="bi">${ICON.close}</span></button></div>`}
 else{
  let s='';
  if(B.step===0)s=`<span class="mlabel">Czego dotyczy konsultacja?</span>${SERVICES.map(x=>`<button class="opt" aria-pressed="${B.topic===x.label}" data-topic="${x.label}">${x.label}</button>`).join('')}`;
  if(B.step===1)s=`<span class="mlabel">Wybierz termin</span><div class="days">${B.days.map((d,i)=>`<button class="opt" aria-pressed="${B.day===i}" data-day="${i}"><small>${DN[d.getDay()].slice(0,3)}</small><b>${d.getDate()} ${MN[d.getMonth()].slice(0,3)}</b></button>`).join('')}</div>${B.day>=0?`<span class="mlabel">Rozmowa online, 15 min</span><div class="slots">${SLOTS.map(t=>{const busy=(BUSY[B.day]||[]).includes(t);return `<button class="opt" ${busy?'disabled':''} aria-pressed="${B.slot===t}" data-slot="${t}">${t}</button>`}).join('')}</div>`:''}`;
  if(B.step===2)s=`<div class="field"><label class="mlabel" for="f-name">Imię i nazwisko</label><input id="f-name" type="text" value="${B.name}" placeholder="Jan Kowalski" autocomplete="name"></div>
  <div class="field"><label class="mlabel" for="f-mail">E-mail</label><input id="f-mail" type="email" value="${B.email}" placeholder="jan@firma.pl" autocomplete="email">${B.err?`<div class="err">${B.err}</div>`:''}</div>
  <div class="field"><label class="mlabel" for="f-tel">Telefon <span style="font-weight:400;color:var(--muted)">(opcjonalnie)</span></label><input id="f-tel" type="tel" value="${B.phone}" placeholder="+48 600 000 000" autocomplete="tel"></div>
  <label class="consent"><input type="checkbox" id="f-consent" ${B.consent?'checked':''}><span>Wyrażam zgodę na przetwarzanie moich danych w celu obsługi rezerwacji konsultacji. (wymagane)</span></label>`;
  body=`<h2 id="m-title">Umów bezpłatną rozmowę</h2><p class="sub">15 minut online · bez zobowiązań</p><div class="prog">${[0,1,2].map(i=>`<i class="${i<=B.step?'on':''}"></i>`).join('')}</div>${s}
  <div class="m-nav">${B.step>0?`<button class="arrow-link" style="color:var(--muted)" data-back>← Wstecz</button>`:'<span></span>'}<button class="btn btn-gold btn-sm" data-next ${canNext()?'':'disabled'}>${B.step===2?'Potwierdź rezerwację':'Dalej'}<span class="bi">${ICON.arrow}</span></button></div>`}
 const first=!root.firstElementChild;root.innerHTML=`<div class="overlay${first?' enter':''}" data-overlay><div class="modal bz" role="dialog" aria-modal="true" aria-labelledby="m-title" tabindex="-1"><button class="x" aria-label="Zamknij" data-close>${ICON.close}</button><div class="core">${body}</div></div></div>`;
 const m=root.querySelector('.modal');if(!keep)m.focus();
 const nm=document.getElementById('f-name'),ml=document.getElementById('f-mail'),tl=document.getElementById('f-tel'),cs=document.getElementById('f-consent');
 const upd=()=>{const b=m.querySelector('[data-next]');if(b)b.disabled=!canNext()};
 if(nm){nm.oninput=()=>{B.name=nm.value;upd()};ml.oninput=()=>{B.email=ml.value;if(B.err&&validEmail(ml.value)){B.err='';const er=m.querySelector('.err');er&&er.remove()}upd()};ml.onblur=()=>{if(!B)return;const e=ml.value?(validEmail(ml.value)?'':'Podaj prawidłowy adres e-mail'):'E-mail jest wymagany';if(e!==B.err){B.err=e;const o=m.querySelector('.err');o&&o.remove();if(e){const d=document.createElement('div');d.className='err';d.textContent=e;ml.insertAdjacentElement('afterend',d)}}};tl.oninput=()=>B.phone=tl.value;cs.onchange=()=>{B.consent=cs.checked;upd()}}
}
document.addEventListener('click',e=>{
 if(!B)return;const t=e.target;
 if(t.matches('[data-overlay]')||t.closest('[data-close]')){closeBooking();return}
 const tp=t.closest('[data-topic]');if(tp){B.topic=tp.dataset.topic;drawBooking();return}
 const dy=t.closest('[data-day]');if(dy){B.day=+dy.dataset.day;B.slot='';drawBooking();return}
 const sl=t.closest('[data-slot]');if(sl&&!sl.disabled){B.slot=sl.dataset.slot;drawBooking();return}
 if(t.closest('[data-back]')){B.step--;drawBooking();return}
 if(t.closest('[data-next]')&&canNext()){if(B.step<2){B.step++;drawBooking()}else{B.done=true;drawBooking()}}
});

route();

/* ===== FORMULARZ KONTAKTOWY (prototyp: nic nie wysyła) ===== */
const CF_RULES={'cf-name':v=>v.trim().length<2?'Podaj imię i nazwisko':'','cf-mail':v=>!v.trim()?'E-mail jest wymagany':(/^[^\s@<>"'`]+@[^\s@<>"'`]+\.[^\s@<>"'`]{2,}$/.test(v.trim())?'':'Podaj prawidłowy adres e-mail'),'cf-msg':v=>v.trim().length<10?'Napisz kilka słów o swojej sprawie (min. 10 znaków)':''};
function cfCheck(el){const r=CF_RULES[el.id];if(!r)return true;const m=r(el.value),e=document.getElementById(el.id+'-e');if(e)e.textContent=m;el.setAttribute('aria-invalid',m?'true':'false');return !m}
document.addEventListener('focusout',e=>{if(e.target.closest&&e.target.closest('#cf')&&e.target.id in CF_RULES)cfCheck(e.target)});
document.addEventListener('input',e=>{const t=e.target;if(t.closest&&t.closest('#cf')&&t.getAttribute('aria-invalid')==='true')cfCheck(t)});
document.addEventListener('submit',e=>{const f=e.target;if(f.id!=='cf')return;e.preventDefault();
 const bad=Object.keys(CF_RULES).map(id=>f.querySelector('#'+id)).filter(el=>!cfCheck(el));
 if(bad.length){bad[0].focus();return}
 f.querySelector('.core').innerHTML=`<div class="ok" role="status" tabindex="-1"><div class="tick">${ICON.check}</div><h3>Dziękujemy za wiadomość.</h3><p class="sub">Skontaktujemy się z Tobą w godzinach pracy.</p><p class="proto">To prototyp: wiadomość nie została wysłana.</p></div>`;
 f.querySelector('.ok').focus()});
