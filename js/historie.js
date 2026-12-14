// Obrazovka Historie: seznam dokončených tréninků a detail jednoho tréninku

const prehledHistorie = document.querySelector("#prehled-historie");
const seznamTreninku = document.querySelector("#seznam-treninku");
const zadneTreninky = document.querySelector("#zadne-treninky");

const detailTreninku = document.querySelector("#detail-treninku");
const nadpisDetailu = document.querySelector("#nadpis-detailu");
const datumDetailu = document.querySelector("#datum-detailu");
const cvikyDetailu = document.querySelector("#cviky-detailu");

// Trénink, jehož detail je otevřený. Když je otevřený seznam, je tu null.
let otevrenyTrenink = null;

// Vypíše datum dokončení, např. "pondělí 14. 12. 2026"
function datumTreninku(trenink) {
  return new Date(trenink.konec).toLocaleDateString("cs-CZ", {
    weekday: "long", day: "numeric", month: "numeric", year: "numeric"
  });
}

// Vrátí pondělí týdne, do kterého datum patří (čas je půlnoc)
function pondeliTydne(datum) {
  // getDay() vrací 0 pro neděli, 1 pro pondělí... Převedeme to na počet dní od pondělí.
  const dniOdPondeli = (datum.getDay() + 6) % 7;
  return posunDatum(datum, -dniOdPondeli);
}

// Vrátí půlnoc dne, který je o daný počet dní později (záporné číslo = dříve).
// Přechod do jiného měsíce nebo roku si Date pohlídá sám.
function posunDatum(datum, pocetDni) {
  return new Date(datum.getFullYear(), datum.getMonth(), datum.getDate() + pocetDni);
}

// Vypíše nadpis týdne: "Tento týden", "Minulý týden", nebo "30. 11. – 6. 12. 2026"
function nazevTydne(pondeli) {
  const tentoTyden = pondeliTydne(new Date());
  // Dvě data se porovnávají přes getTime(), tedy jako čísla
  if (pondeli.getTime() === tentoTyden.getTime()) {
    return "Tento týden";
  }
  if (pondeli.getTime() === posunDatum(tentoTyden, -7).getTime()) {
    return "Minulý týden";
  }

  const nedele = posunDatum(pondeli, 6);
  const zacatek = pondeli.toLocaleDateString("cs-CZ", { day: "numeric", month: "numeric" });
  return zacatek + " – " + nedele.toLocaleDateString("cs-CZ");
}


// ===== Seznam tréninků =====

// Ukáže seznam a schová detail
function ukazSeznamTreninku() {
  otevrenyTrenink = null;
  vykresliHistorii();

  detailTreninku.hidden = true;
  prehledHistorie.hidden = false;
  window.scrollTo(0, 0);
}

function vykresliHistorii() {
  seznamTreninku.replaceChildren(); // smaže starý seznam
  zadneTreninky.hidden = data.treninky.length > 0;

  let posledniPondeli = null; // týden, do kterého se právě přidává
  let seznamTydne = null;

  // Nejnovější trénink je v datech na konci, proto jdeme odzadu
  for (let i = data.treninky.length - 1; i >= 0; i--) {
    const trenink = data.treninky[i];

    // Když trénink patří do jiného týdne než ten před ním, začneme novou sekci
    const pondeli = pondeliTydne(new Date(trenink.konec));
    if (posledniPondeli === null || pondeli.getTime() !== posledniPondeli.getTime()) {
      const nadpisTydne = document.createElement("h2");
      nadpisTydne.textContent = nazevTydne(pondeli);
      seznamTydne = document.createElement("ul");
      seznamTydne.className = "seznam seznam-tydne";
      seznamTreninku.append(nadpisTydne, seznamTydne);
      posledniPondeli = pondeli;
    }

    const polozka = document.createElement("li");
    polozka.className = "karta";

    const tlacitko = document.createElement("button");
    tlacitko.type = "button";
    tlacitko.className = "karta-tlacitko";
    tlacitko.addEventListener("click", function () {
      otevriDetail(trenink);
    });

    const nazev = document.createElement("span");
    nazev.className = "karta-nazev";
    nazev.textContent = trenink.planNazev;

    const popis = document.createElement("span");
    popis.className = "karta-popis";
    popis.textContent = datumTreninku(trenink) + " · zobrazit ›";

    tlacitko.append(nazev, popis);
    polozka.append(tlacitko);
    seznamTydne.append(polozka);
  }
}


// ===== Detail tréninku =====

function otevriDetail(trenink) {
  otevrenyTrenink = trenink;
  nadpisDetailu.textContent = trenink.planNazev;
  datumDetailu.textContent = datumTreninku(trenink);

  cvikyDetailu.replaceChildren();
  for (const cvik of trenink.cviky) {
    cvikyDetailu.append(vytvorKartuHistorie(cvik));
  }

  prehledHistorie.hidden = true;
  detailTreninku.hidden = false;
  window.scrollTo(0, 0);
}

// Vytvoří kartu cviku se zapsanými sériemi. Na rozdíl od tréninku se tu nic neupravuje.
function vytvorKartuHistorie(cvik) {
  const karta = document.createElement("section");
  karta.className = "karta-cviku";

  const nadpis = document.createElement("h2");
  nadpis.textContent = nazevCviku(cvik.cvikId);

  const cil = document.createElement("p");
  cil.className = "karta-popis";
  cil.textContent = "Cíl: " + cvik.cilSerie + " × " + cvik.cilOpakovani;

  karta.append(nadpis, cil);

  // Cvik, který se při tréninku přeskočil
  if (cvik.serie.length === 0) {
    const bezSerii = document.createElement("p");
    bezSerii.textContent = "Žádná zapsaná série";
    karta.append(bezSerii);
    return karta;
  }

  const seznamSerii = document.createElement("ol");
  seznamSerii.className = "serie serie-historie";
  cvik.serie.forEach(function (serie, index) {
    const polozka = document.createElement("li");
    polozka.textContent = (index + 1) + ". série: " + serieNaText(serie);
    seznamSerii.append(polozka);
  });
  karta.append(seznamSerii);
  return karta;
}

document.querySelector("#zpet-na-historii").addEventListener("click", ukazSeznamTreninku);

document.querySelector("#smazat-trenink").addEventListener("click", function () {
  const popis = "„" + otevrenyTrenink.planNazev + "“ (" + datumTreninku(otevrenyTrenink) + ")";
  if (!confirm("Opravdu smazat trénink " + popis + "? Nepůjde to vrátit.")) {
    return;
  }

  // Necháme všechny tréninky kromě toho mazaného
  data.treninky = data.treninky.filter(function (jinyTrenink) {
    return jinyTrenink.id !== otevrenyTrenink.id;
  });
  ulozData();
  ukazSeznamTreninku();
});
