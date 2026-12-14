// Přepínání obrazovek pomocí spodního menu

const obrazovky = document.querySelectorAll(".obrazovka");
const tlacitkaMenu = document.querySelectorAll(".menu button");

// Ukáže jednu obrazovku a ostatní schová.
// Název je "plany", "trenink" nebo "historie".
function ukazObrazovku(nazev) {
  for (const obrazovka of obrazovky) {
    obrazovka.hidden = obrazovka.id !== "obrazovka-" + nazev;
  }

  // Zvýrazní v menu tlačítko otevřené obrazovky
  for (const tlacitko of tlacitkaMenu) {
    if (tlacitko.dataset.obrazovka === nazev) {
      tlacitko.setAttribute("aria-current", "page");
    } else {
      tlacitko.removeAttribute("aria-current");
    }
  }

  // Plány se mezitím mohly změnit, proto jejich výběr vykreslíme znovu
  if (nazev === "trenink") {
    vykresliVyberPlanu();
  }

  // Historie se otevře vždy seznamem, ve kterém už je i poslední trénink
  if (nazev === "historie") {
    ukazSeznamTreninku();
  }

  // Nová obrazovka začíná vždy nahoře
  window.scrollTo(0, 0);
}

// Po klepnutí na tlačítko v menu otevře jeho obrazovku
for (const tlacitko of tlacitkaMenu) {
  tlacitko.addEventListener("click", function () {
    ukazObrazovku(tlacitko.dataset.obrazovka);
  });
}

// Když je trénink rozdělaný, otevře se po spuštění rovnou
if (data.rozdelanyTrenink !== null) {
  ukazObrazovku("trenink");
}
