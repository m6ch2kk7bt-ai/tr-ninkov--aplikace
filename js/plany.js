// Obrazovka Plány: seznam plánů a úprava jednoho plánu

// Přehled plánů
const prehledPlanu = document.querySelector("#prehled-planu");
const formularPlan = document.querySelector("#formular-plan");
const poleNazevPlanu = document.querySelector("#nazev-planu");
const chybaPlanu = document.querySelector("#chyba-planu");
const seznamPlanu = document.querySelector("#seznam-planu");
const zadnePlany = document.querySelector("#zadne-plany");

// Úprava plánu
const upravaPlanu = document.querySelector("#uprava-planu");
const nadpisUpravy = document.querySelector("#nadpis-upravy");
const formularPrejmenovat = document.querySelector("#formular-prejmenovat");
const poleNovyNazev = document.querySelector("#novy-nazev");
const chybaPrejmenovani = document.querySelector("#chyba-prejmenovani");
const formularCvik = document.querySelector("#formular-cvik");
const poleNazevCviku = document.querySelector("#nazev-cviku");
const poleCilSerie = document.querySelector("#cil-serie");
const poleCilOpakovani = document.querySelector("#cil-opakovani");
const chybaCviku = document.querySelector("#chyba-cviku");
const seznamCviku = document.querySelector("#seznam-cviku");
const zadneCviky = document.querySelector("#zadne-cviky");
const nabidkaCviku = document.querySelector("#nabidka-cviku");

// Plán, který se právě upravuje. Když je otevřený přehled, je tu null.
let upravovanyPlan = null;


// ===== Přehled plánů =====

// Vykreslí seznam plánů podle uložených dat
function vykresliPlany() {
  seznamPlanu.replaceChildren(); // smaže starý seznam
  zadnePlany.hidden = data.plany.length > 0;

  for (const plan of data.plany) {
    const polozka = document.createElement("li");
    polozka.className = "karta";

    // Klepnutím na název se otevře úprava plánu
    const tlacitkoOtevrit = document.createElement("button");
    tlacitkoOtevrit.type = "button";
    tlacitkoOtevrit.className = "karta-tlacitko";
    tlacitkoOtevrit.addEventListener("click", function () {
      otevriUpravu(plan);
    });

    // textContent vloží název jako obyčejný text, nikdy ne jako HTML
    const nazev = document.createElement("span");
    nazev.className = "karta-nazev";
    nazev.textContent = plan.nazev;

    const popis = document.createElement("span");
    popis.className = "karta-popis";
    popis.textContent = "Cviků: " + plan.cviky.length + " · upravit ›";

    tlacitkoOtevrit.append(nazev, popis);

    const tlacitkoSmazat = vytvorTlacitkoSmazat("Smazat plán " + plan.nazev, function () {
      smazPlan(plan);
    });

    polozka.append(tlacitkoOtevrit, tlacitkoSmazat);
    seznamPlanu.append(polozka);
  }
}

// Zkontroluje název plánu. Vrátí text chyby, nebo "" když je název v pořádku.
// Při přejmenování předáme i upravovaný plán, aby se neporovnával sám se sebou.
function zkontrolujNazevPlanu(nazev, upravovany) {
  if (nazev === "") {
    return "Napiš název plánu.";
  }

  // Nezáleží na velikosti písmen
  const uzExistuje = data.plany.some(function (plan) {
    return plan !== upravovany && plan.nazev.toLowerCase() === nazev.toLowerCase();
  });
  if (uzExistuje) {
    return "Plán s tímto názvem už máš.";
  }
  return "";
}

function smazPlan(plan) {
  if (!confirm("Opravdu smazat plán „" + plan.nazev + "“?")) {
    return;
  }

  // Necháme všechny plány kromě toho mazaného
  data.plany = data.plany.filter(function (jinyPlan) {
    return jinyPlan.id !== plan.id;
  });
  ulozData();
  vykresliPlany();
}

// Odeslání formuláře = klepnutí na Přidat plán nebo Enter na klávesnici
formularPlan.addEventListener("submit", function (udalost) {
  udalost.preventDefault(); // jinak by prohlížeč znovu načetl stránku

  const nazev = poleNazevPlanu.value.trim(); // trim odstraní mezery na krajích
  chybaPlanu.textContent = zkontrolujNazevPlanu(nazev, null);
  if (chybaPlanu.textContent !== "") {
    return;
  }

  const novyPlan = { id: noveId(), nazev: nazev, cviky: [] };
  data.plany.push(novyPlan);
  ulozData();
  vykresliPlany();
  poleNazevPlanu.value = "";
  otevriUpravu(novyPlan); // rovnou můžeš přidávat cviky
});


// ===== Úprava jednoho plánu =====

function otevriUpravu(plan) {
  upravovanyPlan = plan;
  nadpisUpravy.textContent = plan.nazev;
  poleNovyNazev.value = plan.nazev;
  chybaPrejmenovani.textContent = "";
  poleNazevCviku.value = "";
  chybaCviku.textContent = "";
  vykresliCviky();

  prehledPlanu.hidden = true;
  upravaPlanu.hidden = false;
  window.scrollTo(0, 0);
}

function zavriUpravu() {
  upravovanyPlan = null;
  vykresliPlany(); // mohl se změnit název nebo počet cviků

  upravaPlanu.hidden = true;
  prehledPlanu.hidden = false;
  window.scrollTo(0, 0);
}

// Vykreslí cviky upravovaného plánu
function vykresliCviky() {
  seznamCviku.replaceChildren();
  zadneCviky.hidden = upravovanyPlan.cviky.length > 0;

  for (const cvikPlanu of upravovanyPlan.cviky) {
    const polozka = document.createElement("li");
    polozka.className = "karta";

    const texty = document.createElement("div");
    texty.className = "karta-texty";

    const nazev = document.createElement("span");
    nazev.className = "karta-nazev";
    nazev.textContent = nazevCviku(cvikPlanu.cvikId);

    const popis = document.createElement("span");
    popis.className = "karta-popis";
    popis.textContent = "Cíl: " + cvikPlanu.cilSerie + " × " + cvikPlanu.cilOpakovani;

    texty.append(nazev, popis);

    const tlacitkoSmazat = vytvorTlacitkoSmazat("Smazat cvik " + nazev.textContent, function () {
      smazCvikZPlanu(cvikPlanu);
    });

    polozka.append(texty, tlacitkoSmazat);
    seznamCviku.append(polozka);
  }

  // Při psaní názvu prohlížeč nabídne cviky, které už znáš
  nabidkaCviku.replaceChildren();
  for (const cvik of data.cviky) {
    const moznost = document.createElement("option");
    moznost.value = cvik.nazev;
    nabidkaCviku.append(moznost);
  }
}

function smazCvikZPlanu(cvikPlanu) {
  const nazev = nazevCviku(cvikPlanu.cvikId);
  if (!confirm("Opravdu smazat cvik „" + nazev + "“ z plánu?")) {
    return;
  }

  upravovanyPlan.cviky = upravovanyPlan.cviky.filter(function (jinyCvik) {
    return jinyCvik.cvikId !== cvikPlanu.cvikId;
  });
  ulozData();
  vykresliCviky();
}

document.querySelector("#zpet-na-plany").addEventListener("click", zavriUpravu);

// Přejmenování plánu
formularPrejmenovat.addEventListener("submit", function (udalost) {
  udalost.preventDefault();

  const nazev = poleNovyNazev.value.trim();
  chybaPrejmenovani.textContent = zkontrolujNazevPlanu(nazev, upravovanyPlan);
  if (chybaPrejmenovani.textContent !== "") {
    return;
  }

  upravovanyPlan.nazev = nazev;
  ulozData();
  nadpisUpravy.textContent = nazev;
  poleNovyNazev.value = nazev;
});

// Přidání cviku do plánu
formularCvik.addEventListener("submit", function (udalost) {
  udalost.preventDefault();
  chybaCviku.textContent = "";

  const nazev = poleNazevCviku.value.trim();
  const cilSerie = prectiCeleCislo(poleCilSerie.value);
  const cilOpakovani = prectiCeleCislo(poleCilOpakovani.value);

  if (nazev === "") {
    chybaCviku.textContent = "Napiš název cviku.";
    return;
  }
  if (cilSerie === null || cilOpakovani === null) {
    chybaCviku.textContent = "Série i opakování musí být celé číslo od 1.";
    return;
  }

  const cvik = najdiNeboVytvorCvik(nazev);
  const uzJeVPlanu = upravovanyPlan.cviky.some(function (cvikPlanu) {
    return cvikPlanu.cvikId === cvik.id;
  });
  if (uzJeVPlanu) {
    chybaCviku.textContent = "Tento cvik už v plánu je.";
    return;
  }

  upravovanyPlan.cviky.push({
    cvikId: cvik.id,
    cilSerie: cilSerie,
    cilOpakovani: cilOpakovani
  });
  ulozData();
  vykresliCviky();
  poleNazevCviku.value = "";
});

vykresliPlany();
