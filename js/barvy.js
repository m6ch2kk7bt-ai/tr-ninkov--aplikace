// Výběr barvy tlačítek, najdeš ho v nastavení pod ozubeným kolem.
// Vybraná barva je v data.barva, takže se uloží i do zálohy.

// Nabídka barev. Další přidáš tak, že připíšeš řádek.
// Vybírej světlejší odstíny, text na tlačítkách je tmavý.
const BARVY = [
  { id: "tyrkysova", nazev: "Tyrkysová", hodnota: "#2dd4cf" },
  { id: "modra", nazev: "Modrá", hodnota: "#4da3ff" },
  { id: "svetle-modra", nazev: "Světle modrá", hodnota: "#b3d9ff" },
  { id: "fialova", nazev: "Fialová", hodnota: "#b79cff" },
  { id: "ruzova", nazev: "Růžová", hodnota: "#ff7ed4" },
  { id: "oranzova", nazev: "Oranžová", hodnota: "#ff9f43" },
  { id: "zluta", nazev: "Žlutá", hodnota: "#ffd21f" },
  { id: "zelena", nazev: "Zelená", hodnota: "#5fd068" }
];

const paletaBarev = document.querySelector("#paleta-barev");
const nazevBarvy = document.querySelector("#nazev-barvy");

// Vrátí vybranou barvu. Když ještě žádná vybraná není, vrátí první z nabídky.
function vybranaBarva() {
  const nalezena = BARVY.find(function (barva) {
    return barva.id === data.barva;
  });
  return nalezena === undefined ? BARVY[0] : nalezena;
}

// Obarví aplikaci a v paletě označí vybranou barvu
function pouzijBarvu() {
  const vybrana = vybranaBarva();
  // Přepíše barvu nastavenou na začátku souboru style.css
  document.documentElement.style.setProperty("--hlavni-barva", vybrana.hodnota);
  nazevBarvy.textContent = vybrana.nazev;

  for (const tlacitko of paletaBarev.children) {
    const jeVybrana = tlacitko.dataset.barva === vybrana.id;
    tlacitko.setAttribute("aria-pressed", jeVybrana);
    tlacitko.textContent = jeVybrana ? "✓" : "";
  }
}

// Pro každou barvu vytvoří jedno tlačítko
for (const barva of BARVY) {
  const tlacitko = document.createElement("button");
  tlacitko.type = "button";
  tlacitko.className = "barva";
  tlacitko.dataset.barva = barva.id;
  tlacitko.style.background = barva.hodnota;
  tlacitko.setAttribute("aria-label", barva.nazev); // název pro čtečku obrazovky
  tlacitko.addEventListener("click", function () {
    data.barva = barva.id;
    ulozData();
    pouzijBarvu();
  });
  paletaBarev.append(tlacitko);
}

pouzijBarvu();
