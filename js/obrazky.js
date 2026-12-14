// Jednoduché obrázky k přirovnáním, nakreslené přímo v kódu (SVG).
// Plátno je široké 120 a vysoké 90 bodů, bod 0,0 je vlevo nahoře.
// Barvy určují třídy ve style.css:
//   bez třídy = barva tlačítek z nastavení, o-svetla, o-seda, o-tmava = výplň,
//   o-cara = čára v barvě tlačítek (dá se spojit s o-svetla, o-seda, o-tmava).

// Části, které používá víc obrázků
const KOLA_AUTA = '<circle class="o-seda" cx="30" cy="70" r="11"/><circle class="o-tmava" cx="30" cy="70" r="5"/>'
  + '<circle class="o-seda" cx="90" cy="70" r="11"/><circle class="o-tmava" cx="90" cy="70" r="5"/>';

const TELO_SLONA = '<path class="o-cara" stroke-width="3" d="M102 40Q112 46 110 58"/>'
  + '<ellipse cx="70" cy="43" rx="35" ry="25"/>'
  + '<path d="M44 50h15v34h-15zM82 50h15v34h-15z"/>'
  + '<circle cx="34" cy="36" r="19"/>'
  + '<path class="o-cara" stroke-width="9" d="M20 40Q10 58 16 76"/>'
  + '<path class="o-cara o-svetla" stroke-width="4" d="M26 53Q24 62 16 63"/>'
  + '<circle class="o-tmava" cx="26" cy="33" r="2.5"/>';

const TELO_DRAKA = '<path class="o-cara" stroke-width="8" d="M84 68Q100 82 114 66"/>'
  + '<path d="M108 68l10 -12l2 16z"/>'
  + '<path class="o-seda" d="M60 54L74 8L86 24L102 16L98 36L114 42L80 60z"/>'
  + '<path d="M50 66h11v18h-11zM72 66h11v18h-11z"/>'
  + '<ellipse cx="66" cy="62" rx="24" ry="17"/>'
  + '<path class="o-cara" stroke-width="12" d="M50 58Q36 46 42 28"/>'
  + '<ellipse cx="34" cy="24" rx="16" ry="9"/>'
  + '<path class="o-svetla" d="M42 17l10 -12l-2 16z"/>'
  + '<circle class="o-tmava" cx="33" cy="21" r="2.5"/>'
  + '<path class="o-svetla" d="M15 25L3 17L6 25L0 30L7 32L4 39z"/>';

const OBRAZKY = {
  "postava": '<circle cx="60" cy="18" r="12"/><path class="o-cara" stroke-width="9" d="M60 36V58M60 40L36 46L32 24M60 40L84 46L88 24M60 58L46 82M60 58L74 82"/>',

  "trpaslik": '<rect x="38" y="52" width="44" height="28" rx="9"/><path class="o-seda" d="M40 78h17v7h-17zM63 78h17v7h-17z"/><circle class="o-seda" cx="60" cy="44" r="15"/><path class="o-svetla" d="M42 44Q44 76 60 78Q76 76 78 44Q68 54 60 50Q52 54 42 44z"/><path d="M60 3L80 38H40z"/><circle class="o-tmava" cx="54" cy="43" r="2"/><circle class="o-tmava" cx="66" cy="43" r="2"/><path class="o-cara o-seda" stroke-width="4" d="M98 84V32"/><path class="o-cara o-svetla" stroke-width="5" d="M82 42Q98 24 114 42"/>',

  "kridlo": '<path d="M28 44L94 8L108 14L104 44z"/><path class="o-cara o-seda" stroke-width="3" d="M86 46L92 22"/><rect x="14" y="44" width="94" height="15" rx="3"/><rect class="o-svetla" x="6" y="52" width="26" height="6"/><path class="o-cara o-tmava" stroke-width="1.5" d="M12 52v6M18 52v6M24 52v6"/><path d="M22 59h7v25h-7zM92 59h7v25h-7zM58 59h5v20h-5z"/>',

  "favorit": '<path d="M5 70V52Q5 46 13 45L30 42L46 24H90L106 42Q114 44 114 52V70z"/><path class="o-tmava" d="M38 42L49 29H64V42zM69 42V29H87L97 42z"/><path class="o-svetla" d="M5 50h9v7h-9z"/><path class="o-cara o-tmava" stroke-width="2" d="M67 46V64M72 49h7"/>' + KOLA_AUTA,

  "trabant": '<path d="M5 70V54Q6 45 28 43Q36 25 47 24H74Q86 25 91 42L108 44Q115 46 115 56V70z"/><path class="o-tmava" d="M36 42Q41 30 48 29H60V42zM65 42V29H73Q81 30 85 42z"/><path class="o-cara o-svetla" stroke-width="3" d="M20 53H112"/><circle class="o-svetla" cx="11" cy="53" r="6"/>' + KOLA_AUTA,

  "stegosaurus": '<path class="o-svetla" d="M32 46l2 -18l12 10zM44 37l5 -22l13 16zM59 32l10 -24l10 26zM76 36l13 -18l3 26zM99 60l4 -16l5 18zM107 64l8 -14l1 18z"/><path d="M4 64Q8 54 24 55Q40 30 64 32Q86 34 96 54Q106 62 118 66Q104 70 92 66Q60 76 26 66Q12 72 4 64z"/><path d="M34 60h12v24h-12zM74 60h14v24h-14z"/><circle class="o-tmava" cx="14" cy="60" r="2"/>',

  "hroch": '<path d="M42 58h14v26h-14zM86 58h14v26h-14z"/><ellipse cx="74" cy="48" rx="38" ry="25"/><circle cx="32" cy="24" r="6"/><circle cx="48" cy="22" r="6"/><rect x="22" y="24" width="36" height="32" rx="14"/><rect x="6" y="38" width="46" height="26" rx="13"/><circle class="o-tmava" cx="34" cy="33" r="3"/><circle class="o-tmava" cx="14" cy="45" r="2"/><circle class="o-tmava" cx="22" cy="44" r="2"/><path class="o-cara o-tmava" stroke-width="2" d="M10 56Q24 62 40 55"/><path class="o-svetla" d="M16 58h6v8h-6zM28 59h6v7h-6z"/>',

  "slonice": TELO_SLONA + '<ellipse class="o-seda" cx="45" cy="37" rx="8" ry="12"/><path class="o-svetla" d="M34 14L20 6V24zM34 14L48 6V24z"/><circle class="o-seda" cx="34" cy="15" r="4"/>',

  "slon": TELO_SLONA + '<ellipse class="o-seda" cx="45" cy="37" rx="8" ry="12"/>',

  "slon-africky": TELO_SLONA + '<path class="o-seda" d="M36 18Q66 8 66 34Q64 56 50 62Q36 52 36 18z"/>',

  "drak": TELO_DRAKA,

  "drak-najedeny": TELO_DRAKA + '<ellipse cx="64" cy="62" rx="32" ry="23"/><ellipse class="o-svetla" cx="60" cy="66" rx="21" ry="15"/><path class="o-cara o-tmava" stroke-width="2" d="M46 60h28M43 67h34M47 74h26"/>',

  "kosatka": '<path d="M52 34L66 4L76 36z"/><path d="M4 52Q18 28 56 30Q90 32 103 48L119 34L114 52L119 70L101 59Q70 74 30 70Q8 66 4 52z"/><path class="o-svetla" d="M8 59Q40 60 76 66Q50 73 30 70Q14 67 8 59z"/><ellipse class="o-svetla" cx="32" cy="43" rx="8" ry="4"/><circle class="o-tmava" cx="20" cy="48" r="2.5"/><path class="o-seda" d="M44 60L58 84L66 62z"/>',

  "kraken": '<path class="o-cara" stroke-width="7" d="M44 44Q20 40 14 22Q10 10 22 12M76 44Q100 40 106 22Q110 10 98 12M44 50Q24 54 10 46M76 50Q96 54 110 46M48 52Q40 76 18 72M72 52Q80 76 102 72M54 54Q54 78 40 84M66 54Q66 78 80 84"/><ellipse cx="60" cy="32" rx="24" ry="28"/><circle class="o-svetla" cx="50" cy="38" r="7"/><circle class="o-svetla" cx="70" cy="38" r="7"/><circle class="o-tmava" cx="51" cy="39" r="3"/><circle class="o-tmava" cx="69" cy="39" r="3"/><path class="o-cara o-tmava" stroke-width="3" d="M42 28L54 32M78 28L66 32"/>',

  "sud": '<path d="M38 16H82Q98 50 82 84H38Q22 50 38 16z"/><path class="o-cara o-tmava" stroke-width="2" d="M50 18Q42 50 50 82M70 18Q78 50 70 82"/><path class="o-cara o-seda" stroke-width="5" d="M34 30H86M34 70H86"/><circle class="o-svetla" cx="42" cy="15" r="8"/><circle class="o-svetla" cx="54" cy="11" r="9"/><circle class="o-svetla" cx="68" cy="12" r="9"/><circle class="o-svetla" cx="79" cy="16" r="7"/><circle class="o-svetla" cx="60" cy="50" r="6"/>',

  "kyklop": '<path class="o-cara" stroke-width="10" d="M40 62L22 50L26 30M80 62L98 50L94 30"/><rect x="38" y="50" width="44" height="28" rx="8"/><path d="M42 72h14v17h-14zM64 72h14v17h-14z"/><path class="o-seda" d="M38 66h44v11h-44z"/><path class="o-svetla" d="M54 10L60 0L66 10z"/><circle cx="60" cy="30" r="23"/><circle class="o-svetla" cx="60" cy="26" r="11"/><circle class="o-tmava" cx="60" cy="26" r="5"/><path class="o-cara o-tmava" stroke-width="3" d="M50 43Q60 49 70 43"/>',

  "golem": '<rect x="44" y="4" width="32" height="26" rx="5"/><rect x="32" y="32" width="56" height="30" rx="6"/><rect x="14" y="32" width="15" height="40" rx="6"/><rect x="91" y="32" width="15" height="40" rx="6"/><rect x="36" y="64" width="20" height="21" rx="4"/><rect x="64" y="64" width="20" height="21" rx="4"/><rect class="o-svetla" x="53" y="7" width="14" height="5"/><circle class="o-svetla" cx="53" cy="20" r="3"/><circle class="o-svetla" cx="67" cy="20" r="3"/><path class="o-cara o-tmava" stroke-width="2" d="M44 34l6 10l-5 8M78 60l-4 -9l5 -6"/>',

  "tyranosaurus": '<path d="M8 14Q12 4 34 5Q56 6 64 30Q78 46 119 40Q102 64 78 66Q48 66 42 36L12 33Q6 24 8 14z"/><path class="o-tmava" d="M8 24H36V29H9z"/><path class="o-svetla" d="M11 24l3 5l3 -5zM18 24l3 5l3 -5zM25 24l3 5l3 -5z"/><circle class="o-tmava" cx="32" cy="13" r="2.5"/><path class="o-cara" stroke-width="4" d="M46 46L36 48L35 54"/><path d="M54 58h14v20h4v6h-22v-6h4zM76 56h13v22h4v6h-21v-6h4z"/>',

  "autobus": '<rect x="6" y="6" width="108" height="66" rx="7"/><path class="o-tmava" d="M12 13h16v14h-16zM32 13h16v14h-16zM52 13h16v14h-16zM72 13h16v14h-16zM92 13h16v14h-16zM12 42h16v14h-16zM32 42h16v14h-16zM52 42h16v14h-16zM72 42h16v14h-16z"/><rect class="o-seda" x="93" y="40" width="14" height="32"/><path class="o-cara o-svetla" stroke-width="4" d="M8 34H112"/><circle class="o-seda" cx="28" cy="73" r="11"/><circle class="o-tmava" cx="28" cy="73" r="5"/><circle class="o-seda" cx="80" cy="73" r="11"/><circle class="o-tmava" cx="80" cy="73" r="5"/>',

  "traktor": '<rect x="10" y="34" width="58" height="25" rx="5"/><path class="o-cara o-tmava" stroke-width="2" d="M18 40v13M24 40v13M30 40v13"/><path class="o-cara o-seda" stroke-width="5" d="M38 34V12"/><path class="o-cara" stroke-width="4" d="M62 34L72 20M66 16L78 24"/><path d="M62 44h40v12h-40zM92 24h8v24h-8z"/><circle class="o-svetla" cx="10" cy="40" r="5"/><circle class="o-seda" cx="84" cy="59" r="25"/><circle class="o-tmava" cx="84" cy="59" r="15"/><circle cx="84" cy="59" r="8"/><circle class="o-seda" cx="24" cy="70" r="14"/><circle class="o-tmava" cx="24" cy="70" r="7"/><circle cx="24" cy="70" r="3"/>',

  "hydra": nakresliHydru(),

  "trojsky-kun": '<path class="o-seda" d="M14 70h92v7h-92z"/><circle class="o-svetla" cx="28" cy="80" r="7"/><circle class="o-svetla" cx="92" cy="80" r="7"/><path d="M38 52h10v19h-10zM84 52h10v19h-10z"/><path d="M36 32H96V56H36z"/><path d="M36 46L26 24L8 30L6 20L26 6L36 4L56 34z"/><path class="o-cara o-svetla" stroke-width="4" d="M37 6L57 32"/><path class="o-cara" stroke-width="5" d="M96 36L108 54"/><path class="o-cara o-tmava" stroke-width="1.5" d="M56 40H96M40 48H60M78 48H96"/><path class="o-tmava" d="M62 40h14v14h-14z"/><circle class="o-svetla" cx="66" cy="47" r="2"/><circle class="o-svetla" cx="72" cy="47" r="2"/><circle class="o-tmava" cx="25" cy="15" r="2.5"/>',

  "leviatan": '<path d="M44 72Q46 44 60 30Q74 44 76 72z"/><path d="M60 34Q46 10 16 12Q26 34 60 38Q94 34 104 12Q74 10 60 34z"/><path class="o-cara o-tmava" stroke-width="2" d="M52 52Q60 57 68 52M49 62Q60 68 71 62"/><path class="o-cara o-seda" stroke-width="5" d="M4 72Q14 62 24 72T44 72T64 72T84 72T104 72T118 70"/><path class="o-cara o-svetla" stroke-width="4" d="M14 83Q24 74 34 83T54 83T74 83T94 83T108 82"/>',

  "teleskop": '<g transform="rotate(-25 60 45)"><path class="o-seda" d="M50 2h20v26h-20zM50 62h20v26h-20z"/><path class="o-cara o-tmava" stroke-width="1.5" d="M60 2v26M50 15h20M60 62v26M50 75h20"/><path class="o-cara o-seda" stroke-width="3" d="M60 26V64"/><rect x="22" y="31" width="68" height="28" rx="3"/><path d="M90 31L108 20V26L94 38z"/><ellipse class="o-tmava" cx="90" cy="45" rx="5" ry="12"/><path class="o-cara o-svetla" stroke-width="3" d="M38 32V58"/></g><circle class="o-svetla" cx="14" cy="18" r="2"/><circle class="o-svetla" cx="104" cy="74" r="2"/><circle class="o-svetla" cx="28" cy="80" r="1.5"/>',

  "minotaurus": '<path class="o-svetla" d="M38 28Q8 30 10 4Q20 20 44 14zM82 28Q112 30 110 4Q100 20 76 14z"/><path class="o-seda" d="M38 34L16 36L34 46zM82 34L104 36L86 46z"/><path d="M36 18Q60 4 84 18L78 56Q76 78 60 80Q44 78 42 56z"/><ellipse class="o-seda" cx="60" cy="66" rx="17" ry="12"/><circle class="o-tmava" cx="53" cy="64" r="2.5"/><circle class="o-tmava" cx="67" cy="64" r="2.5"/><circle class="o-cara o-svetla" stroke-width="3" cx="60" cy="76" r="7"/><circle class="o-svetla" cx="50" cy="40" r="4"/><circle class="o-svetla" cx="70" cy="40" r="4"/><path class="o-cara o-tmava" stroke-width="3" d="M43 31L54 36M77 31L66 36"/>',

  "big-ben": '<path d="M60 0L74 20H46z"/><rect x="44" y="20" width="32" height="65"/><rect x="40" y="20" width="40" height="28" rx="2"/><circle class="o-svetla" cx="60" cy="34" r="11"/><path class="o-cara o-tmava" stroke-width="2.5" d="M60 27V34L66 37"/><path class="o-cara o-tmava" stroke-width="2" d="M52 54V80M60 54V80M68 54V80"/><path class="o-seda" d="M36 82h48v4h-48z"/>',

  "zvon": '<circle class="o-cara o-seda" stroke-width="5" cx="60" cy="10" r="6"/><circle class="o-svetla" cx="60" cy="78" r="8"/><path d="M60 14Q84 16 84 44Q86 62 98 74H22Q34 62 36 44Q36 16 60 14z"/><path class="o-cara o-tmava" stroke-width="2.5" d="M37 44H83M30 66H90"/><path class="o-cara o-svetla" stroke-width="3" d="M14 34Q6 46 12 58M106 34Q114 46 108 58"/>',

  "tramvaj": '<path class="o-cara o-seda" stroke-width="3" d="M50 22L62 12L50 3M36 3H66"/><path class="o-cara o-seda" stroke-width="2" d="M2 2H118"/><rect x="5" y="20" width="110" height="52" rx="13"/><path class="o-svetla" d="M5 50h110v7h-110z"/><path class="o-tmava" d="M10 34Q11 26 20 26H24V45H10zM44 27h14v18h-14zM62 27h14v18h-14zM96 27h13v18h-13z"/><path class="o-seda" d="M28 26h12v44h-12zM80 26h12v44h-12z"/><circle class="o-svetla" cx="12" cy="63" r="3.5"/><circle class="o-seda" cx="22" cy="75" r="7"/><circle class="o-seda" cx="52" cy="75" r="7"/><circle class="o-seda" cx="68" cy="75" r="7"/><circle class="o-seda" cx="98" cy="75" r="7"/><path class="o-cara o-svetla" stroke-width="2" d="M2 84H118"/>'
};

// Hydra má devět stejných hlav rozložených do vějíře, proto je kreslí cyklus
function nakresliHydru() {
  let krky = "";
  let hlavy = "";
  for (let i = 0; i < 9; i++) {
    const uhel = Math.PI * (i / 8); // od 0 (vpravo) do půlkruhu (vlevo)
    const x = Math.round(60 + 50 * Math.cos(uhel));
    const y = Math.round(62 - 52 * Math.sin(uhel));
    krky += '<path class="o-cara" stroke-width="5" d="M60 70L' + x + " " + y + '"/>';
    hlavy += '<circle cx="' + x + '" cy="' + y + '" r="8"/>'
      + '<circle class="o-svetla" cx="' + x + '" cy="' + (y - 1) + '" r="3"/>'
      + '<circle class="o-tmava" cx="' + x + '" cy="' + (y - 1) + '" r="1.5"/>';
  }
  return krky + hlavy + '<ellipse cx="60" cy="72" rx="26" ry="14"/>';
}

// Vytvoří obrázek podle názvu ze seznamu OBRAZKY.
// Když je věcí víc, přidá vedle něj počet, např. "× 15".
function vytvorObrazek(nazev, pocet) {
  const obal = document.createElement("span");
  obal.className = "obrazek";
  obal.setAttribute("aria-hidden", "true"); // čtečce stačí text přirovnání
  // innerHTML je tu v pořádku, protože vkládáme jen náš vlastní text z tohoto souboru
  obal.innerHTML = '<svg viewBox="0 0 120 90">' + OBRAZKY[nazev] + "</svg>";

  if (pocet > 1) {
    const text = document.createElement("span");
    text.textContent = "× " + pocet;
    obal.append(text);
  }
  return obal;
}
