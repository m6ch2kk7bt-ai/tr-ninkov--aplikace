// Obrazovka Plány: vytvoření a smazání plánu

const formularPlan = document.querySelector("#formular-plan");
const poleNazevPlanu = document.querySelector("#nazev-planu");
const chybaPlanu = document.querySelector("#chyba-planu");
const seznamPlanu = document.querySelector("#seznam-planu");
const zadnePlany = document.querySelector("#zadne-plany");

// Vykreslí seznam plánů podle uložených dat
function vykresliPlany() {
  seznamPlanu.replaceChildren(); // smaže starý seznam
  zadnePlany.hidden = data.plany.length > 0;

  for (const plan of data.plany) {
    const polozka = document.createElement("li");
    polozka.className = "karta";

    // textContent vloží název jako obyčejný text, nikdy ne jako HTML
    const nazev = document.createElement("span");
    nazev.className = "karta-nazev";
    nazev.textContent = plan.nazev;

    const tlacitkoSmazat = document.createElement("button");
    tlacitkoSmazat.type = "button";
    tlacitkoSmazat.className = "tlacitko-smazat";
    tlacitkoSmazat.textContent = "Smazat";
    tlacitkoSmazat.setAttribute("aria-label", "Smazat plán " + plan.nazev);
    tlacitkoSmazat.addEventListener("click", function () {
      smazPlan(plan);
    });

    polozka.append(nazev, tlacitkoSmazat);
    seznamPlanu.append(polozka);
  }
}

// Zjistí, jestli už plán s tímto názvem existuje (nezáleží na velikosti písmen)
function existujePlan(nazev) {
  return data.plany.some(function (plan) {
    return plan.nazev.toLowerCase() === nazev.toLowerCase();
  });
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
  chybaPlanu.textContent = "";

  const nazev = poleNazevPlanu.value.trim(); // trim odstraní mezery na krajích
  if (nazev === "") {
    chybaPlanu.textContent = "Napiš název plánu.";
    return;
  }
  if (existujePlan(nazev)) {
    chybaPlanu.textContent = "Plán s tímto názvem už máš.";
    return;
  }

  data.plany.push({ id: noveId(), nazev: nazev, cviky: [] });
  ulozData();
  vykresliPlany();
  poleNazevPlanu.value = "";
});

vykresliPlany();
