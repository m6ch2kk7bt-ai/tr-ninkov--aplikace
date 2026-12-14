// Otevírání a zavírání nastavení pod ozubeným kolem na obrazovce Plány.
// O barvy se stará js/barvy.js, o zálohu js/zaloha.js.

const nastaveni = document.querySelector("#nastaveni");
const tlacitkoNastaveni = document.querySelector("#otevrit-nastaveni");
const radkyNastaveni = document.querySelectorAll(".radek-nastaveni");

// Ukáže nebo schová část stránky, kterou tlačítko ovládá.
// Její id má tlačítko napsané v atributu aria-controls.
// aria-expanded říká čtečce obrazovky (a stylům), jestli je otevřená.
function nastavOtevreni(tlacitko, otevrit) {
  const cast = document.getElementById(tlacitko.getAttribute("aria-controls"));
  cast.hidden = !otevrit;
  tlacitko.setAttribute("aria-expanded", otevrit);
}

function jeOtevreno(tlacitko) {
  return tlacitko.getAttribute("aria-expanded") === "true";
}

// Ozubené kolo otevře nastavení a druhým klepnutím ho zavře.
// Po otevření jsou všechny jeho řádky vždy sbalené.
tlacitkoNastaveni.addEventListener("click", function () {
  nastavOtevreni(tlacitkoNastaveni, !jeOtevreno(tlacitkoNastaveni));
  for (const radek of radkyNastaveni) {
    nastavOtevreni(radek, false);
  }
});

// Klepnutí na řádek (Barva tlačítek, Záloha dat) rozbalí nebo sbalí jeho obsah
for (const radek of radkyNastaveni) {
  radek.addEventListener("click", function () {
    nastavOtevreni(radek, !jeOtevreno(radek));
  });
}
