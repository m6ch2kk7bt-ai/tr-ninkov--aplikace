// Obrazovka Trénink: výběr plánu a zapisování sérií.
// Rozdělaný trénink je v data.rozdelanyTrenink a ukládá se po každé změně,
// takže ho obnovení stránky nesmaže.

const vyberPlanu = document.querySelector("#vyber-planu");
const seznamKeSpusteni = document.querySelector("#seznam-ke-spusteni");
const zadnePlanyTrenink = document.querySelector("#zadne-plany-trenink");
const zpravaTreninku = document.querySelector("#zprava-treninku");

const prubehTreninku = document.querySelector("#prubeh-treninku");
const nadpisTreninku = document.querySelector("#nadpis-treninku");
const zacatekTreninku = document.querySelector("#zacatek-treninku");
const poradiCviku = document.querySelector("#poradi-cviku");
const cvikTreninku = document.querySelector("#cvik-treninku");
const tlacitkoDalsi = document.querySelector("#dalsi-cvik");
const tlacitkoPredchozi = document.querySelector("#predchozi-cvik");
const tlacitkoDokoncit = document.querySelector("#dokoncit-trenink");
const chybaTreninku = document.querySelector("#chyba-treninku");

// Ukáže buď výběr plánu, nebo rozdělaný trénink
function vykresliTrenink() {
  const trenink = data.rozdelanyTrenink;
  vyberPlanu.hidden = trenink !== null;
  prubehTreninku.hidden = trenink === null;

  if (trenink === null) {
    vykresliVyberPlanu();
  } else {
    vykresliPrubeh(trenink);
  }
}


// ===== Výběr plánu =====

function vykresliVyberPlanu() {
  seznamKeSpusteni.replaceChildren();
  zadnePlanyTrenink.hidden = data.plany.length > 0;

  for (const plan of data.plany) {
    const polozka = document.createElement("li");
    polozka.className = "karta";

    const tlacitko = document.createElement("button");
    tlacitko.type = "button";
    tlacitko.className = "karta-tlacitko";

    const nazev = document.createElement("span");
    nazev.className = "karta-nazev";
    nazev.textContent = plan.nazev;

    const popis = document.createElement("span");
    popis.className = "karta-popis";
    if (plan.cviky.length === 0) {
      popis.textContent = "Nejdřív do plánu přidej cviky";
      tlacitko.disabled = true;
    } else {
      popis.textContent = "Cviků: " + plan.cviky.length + " · začít ›";
    }

    tlacitko.append(nazev, popis);
    tlacitko.addEventListener("click", function () {
      zacniTrenink(plan);
    });

    polozka.append(tlacitko);
    seznamKeSpusteni.append(polozka);
  }
}

function zacniTrenink(plan) {
  // Název a cviky si zkopírujeme. Pozdější úprava plánu tak trénink nezmění.
  data.rozdelanyTrenink = {
    id: noveId(),
    planNazev: plan.nazev,
    zacatek: new Date().toISOString(),
    konec: null,
    aktualniCvik: 0, // pořadí právě cvičeného cviku, první má číslo 0
    cviky: plan.cviky.map(function (cvikPlanu) {
      return {
        cvikId: cvikPlanu.cvikId,
        cilSerie: cvikPlanu.cilSerie,
        cilOpakovani: cvikPlanu.cilOpakovani,
        serie: []
      };
    })
  };
  ulozData();
  zpravaTreninku.textContent = "";
  vykresliTrenink();
  window.scrollTo(0, 0);
}


// ===== Průběh tréninku =====

function vykresliPrubeh(trenink) {
  nadpisTreninku.textContent = trenink.planNazev;
  zacatekTreninku.textContent = "Začátek: " + new Date(trenink.zacatek).toLocaleString("cs-CZ", {
    day: "numeric", month: "numeric", hour: "numeric", minute: "2-digit"
  });
  chybaTreninku.textContent = "";

  // Vidět je vždy jen jeden cvik
  const poradi = poradiAktualnihoCviku(trenink);
  const jePosledni = poradi === trenink.cviky.length - 1;
  poradiCviku.textContent = "Cvik " + (poradi + 1) + " z " + trenink.cviky.length;
  cvikTreninku.replaceChildren(vytvorKartuCviku(trenink.cviky[poradi]));

  tlacitkoPredchozi.hidden = poradi === 0;
  tlacitkoDalsi.hidden = jePosledni;
  tlacitkoDokoncit.hidden = !jePosledni;
}

// Trénink začatý ve starší verzi aplikace pořadí nemá, proto začne od prvního cviku
function poradiAktualnihoCviku(trenink) {
  return trenink.aktualniCvik || 0;
}

// Posune trénink na jiný cvik: 1 = další, -1 = předchozí
function posunCvik(oKolik) {
  if (jeRozepsanaSerie()) {
    return;
  }
  const trenink = data.rozdelanyTrenink;
  trenink.aktualniCvik = poradiAktualnihoCviku(trenink) + oKolik;
  ulozData(); // i po obnovení stránky zůstaneš u stejného cviku
  vykresliTrenink();
  window.scrollTo(0, 0);
}

// Pohlídá, abys neodešel od série, kterou máš napsanou, ale nepřidanou
function jeRozepsanaSerie() {
  for (const pole of cvikTreninku.querySelectorAll("input")) {
    if (pole.value.trim() !== "") {
      chybaTreninku.textContent = "Máš rozepsanou sérii. Přidej ji, nebo políčka vymaž.";
      return true;
    }
  }
  return false;
}

tlacitkoDalsi.addEventListener("click", function () {
  posunCvik(1);
});

tlacitkoPredchozi.addEventListener("click", function () {
  posunCvik(-1);
});

// Vytvoří kartu jednoho cviku: název, zapsané série, přehled z minula a formulář na další sérii
function vytvorKartuCviku(cvik) {
  const karta = document.createElement("section");
  karta.className = "karta-cviku";

  const nadpis = document.createElement("h2");
  nadpis.textContent = nazevCviku(cvik.cvikId);

  const cil = document.createElement("p");
  cil.className = "karta-popis";
  cil.textContent = "Cíl: " + cvik.cilSerie + " × " + cvik.cilOpakovani;

  const seznamSerii = document.createElement("ol");
  seznamSerii.className = "serie";
  vykresliSerie(cvik, seznamSerii);

  karta.append(
    nadpis,
    cil,
    seznamSerii,
    vytvorPrehledMinule(cvik),
    vytvorFormularSerie(cvik, seznamSerii)
  );
  return karta;
}

// Vytvoří přehled z minulého tréninku: počet sérií a u každé váhu a opakování
function vytvorPrehledMinule(cvik) {
  const prehled = document.createElement("div");
  prehled.className = "minule";

  const nadpis = document.createElement("p");
  nadpis.className = "minule-nadpis";
  prehled.append(nadpis);

  const serieMinule = serieZMinula(cvik.cvikId);
  if (serieMinule.length === 0) {
    nadpis.textContent = "Minule: zatím žádný záznam";
    return prehled;
  }
  nadpis.textContent = "Minule: " + pocetSeriiNaText(serieMinule.length);

  serieMinule.forEach(function (serie, index) {
    const radek = document.createElement("p");
    radek.textContent = (index + 1) + ". série: " + serieNaText(serie);
    prehled.append(radek);
  });
  return prehled;
}

// Vykreslí série cviku. Formuláře se nedotkne,
// takže v něm zůstane to, co máš zrovna rozepsané.
function vykresliSerie(cvik, seznamSerii) {
  seznamSerii.replaceChildren();

  cvik.serie.forEach(function (serie, index) {
    const polozka = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = (index + 1) + ". série: " + serieNaText(serie);

    const popis = "Smazat " + (index + 1) + ". sérii cviku " + nazevCviku(cvik.cvikId);
    const tlacitkoSmazat = vytvorTlacitkoSmazat(popis, function () {
      cvik.serie.splice(index, 1); // odebere jednu sérii na daném místě
      ulozData();
      vykresliSerie(cvik, seznamSerii);
    });

    polozka.append(text, tlacitkoSmazat);
    seznamSerii.append(polozka);
  });
}

function vytvorFormularSerie(cvik, seznamSerii) {
  const formular = document.createElement("form");

  // "decimal" a "numeric" otevřou na mobilu číselnou klávesnici
  const poleVaha = vytvorCiselnePole("decimal", 6);
  const poleOpakovani = vytvorCiselnePole("numeric", 3);

  const dvojice = document.createElement("div");
  dvojice.className = "dvojice";
  dvojice.append(
    vytvorPopisek("Váha (kg)", poleVaha),
    vytvorPopisek("Opakování", poleOpakovani)
  );

  const chyba = document.createElement("p");
  chyba.className = "chyba";
  chyba.setAttribute("role", "alert");

  const tlacitko = document.createElement("button");
  tlacitko.type = "submit";
  tlacitko.className = "tlacitko-hlavni";
  tlacitko.textContent = "Přidat sérii";

  formular.append(dvojice, chyba, tlacitko);

  formular.addEventListener("submit", function (udalost) {
    udalost.preventDefault();
    chyba.textContent = "";

    const vaha = prectiVahu(poleVaha.value);
    const opakovani = prectiCeleCislo(poleOpakovani.value);
    if (vaha === null) {
      chyba.textContent = "Váha musí být číslo od 0 do 1000. Cvik s vlastní vahou zapiš jako 0.";
      return;
    }
    if (opakovani === null) {
      chyba.textContent = "Opakování musí být celé číslo od 1.";
      return;
    }

    cvik.serie.push({ vaha: vaha, opakovani: opakovani });
    ulozData();
    vykresliSerie(cvik, seznamSerii);
    chybaTreninku.textContent = "";

    // Vyprázdníme obě políčka pro další sérii
    poleVaha.value = "";
    poleOpakovani.value = "";
  });

  return formular;
}

function vytvorCiselnePole(klavesnice, nejvicZnaku) {
  const pole = document.createElement("input");
  pole.type = "text"; // type="number" by v některých prohlížečích nevzal čárku
  pole.inputMode = klavesnice;
  pole.maxLength = nejvicZnaku;
  pole.autocomplete = "off";
  return pole;
}

// Pole uvnitř popisku: klepnutí na text vybere pole
function vytvorPopisek(text, pole) {
  const popisek = document.createElement("label");
  popisek.append(text, pole);
  return popisek;
}


// ===== Konec tréninku =====

tlacitkoDokoncit.addEventListener("click", function () {
  if (jeRozepsanaSerie()) {
    return;
  }
  const trenink = data.rozdelanyTrenink;

  const maSerii = trenink.cviky.some(function (cvik) {
    return cvik.serie.length > 0;
  });
  if (!maSerii) {
    chybaTreninku.textContent = "Nejdřív zapiš aspoň jednu sérii, nebo trénink zahoď.";
    return;
  }
  if (!confirm("Dokončit a uložit trénink?")) {
    return;
  }

  // Přesuneme trénink mezi dokončené a uvolníme místo pro další
  trenink.konec = new Date().toISOString();
  delete trenink.aktualniCvik; // u hotového tréninku už není potřeba
  data.treninky.push(trenink);
  data.rozdelanyTrenink = null;
  ulozData();

  vykresliTrenink();
  zpravaTreninku.textContent = "Trénink „" + trenink.planNazev + "“ je dokončený ("
    + new Date(trenink.konec).toLocaleDateString("cs-CZ") + ").";

  // Pod zprávu přidáme velkým písmem součet. toLocaleString oddělí tisíce: 1 250
  const vaha = nazvedanaVaha(trenink);
  const soucet = document.createElement("strong");
  soucet.className = "nazvedano";
  soucet.textContent = vaha.toLocaleString("cs-CZ", { maximumFractionDigits: 2 }) + " kg";

  // A pod součet vtipné přirovnání z js/prirovnani.js
  const prirovnani = najdiPrirovnani(vaha);
  const textPrirovnani = document.createElement("span");
  textPrirovnani.className = "prirovnani";
  textPrirovnani.textContent = "Jako bys zvedl " + prirovnani.co + "!";
  const vahaPrirovnani = document.createElement("span");
  vahaPrirovnani.className = "karta-popis";
  vahaPrirovnani.textContent = prirovnani.vaha;

  zpravaTreninku.append(
    " Celkem nazvedáno:",
    soucet,
    vytvorObrazek(prirovnani.obrazek, prirovnani.pocet),
    textPrirovnani,
    vahaPrirovnani
  );
  window.scrollTo(0, 0);
});

document.querySelector("#zahodit-trenink").addEventListener("click", function () {
  if (!confirm("Opravdu zahodit trénink? Zapsané série se smažou.")) {
    return;
  }
  data.rozdelanyTrenink = null;
  ulozData();
  vykresliTrenink();
  window.scrollTo(0, 0);
});

vykresliTrenink();
