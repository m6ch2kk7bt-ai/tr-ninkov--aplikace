// Malé pomocné funkce, které používá víc obrazovek

// Vytvoří červené tlačítko Smazat.
// popis přečte čtečka obrazovky, akce je funkce, která se spustí po klepnutí.
function vytvorTlacitkoSmazat(popis, akce) {
  const tlacitko = document.createElement("button");
  tlacitko.type = "button";
  tlacitko.className = "tlacitko-smazat";
  tlacitko.textContent = "Smazat";
  tlacitko.setAttribute("aria-label", popis);
  tlacitko.addEventListener("click", akce);
  return tlacitko;
}

// Převede text na celé číslo od 1 výš. Když to nejde, vrátí null.
function prectiCeleCislo(text) {
  const cislo = Number(text.trim()); // prázdný text dá 0, písmena dají NaN
  if (!Number.isInteger(cislo) || cislo < 1) {
    return null;
  }
  return cislo;
}

// Převede text na váhu v kg. Povolí čárku i tečku a také nulu (cvik s vlastní vahou).
// Když text není váha, vrátí null.
function prectiVahu(text) {
  const upravenyText = text.trim().replace(",", ".");
  const vaha = Number(upravenyText);
  if (upravenyText === "" || !Number.isFinite(vaha) || vaha < 0 || vaha > 1000) {
    return null;
  }
  return vaha;
}

// Vypíše váhu česky, tedy s desetinnou čárkou: 62.5 -> "62,5"
function vahaNaText(vaha) {
  return String(vaha).replace(".", ",");
}

// Vypíše sérii, např. "62,5 kg × 8"
function serieNaText(serie) {
  return vahaNaText(serie.vaha) + " kg × " + serie.opakovani;
}

// Sečte nazvedanou váhu za celý trénink v kg.
// Každá série přidá váhu krát opakování, např. 100 kg × 3 = 300 kg.
function nazvedanaVaha(trenink) {
  let soucet = 0;
  for (const cvik of trenink.cviky) {
    for (const serie of cvik.serie) {
      soucet = soucet + serie.vaha * serie.opakovani;
    }
  }
  return soucet;
}

// Vypíše počet sérií se správným tvarem: 1 série, 3 série, 5 sérií
function pocetSeriiNaText(pocet) {
  return pocet + (pocet < 5 ? " série" : " sérií");
}
