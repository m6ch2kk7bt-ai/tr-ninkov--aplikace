// Načítání a ukládání dat.
// S localStorage pracuje jen tento soubor.

const KLIC = "treninkovyDenik";

// Podoba dat při úplně prvním spuštění
function prazdnaData() {
  return {
    verze: 1,
    dalsiId: 1,
    cviky: [],
    plany: [],
    treninky: [],
    rozdelanyTrenink: null
  };
}

// Přečte data z localStorage. Když tam ještě nic není, vrátí prázdná data.
function nactiData() {
  const text = localStorage.getItem(KLIC);
  if (text === null) {
    return prazdnaData();
  }

  try {
    return JSON.parse(text);
  } catch (chyba) {
    // Uložený text nejde přečíst. Schováme si ho stranou, ať se nepřepíše.
    localStorage.setItem(KLIC + "-poskozeno", text);
    alert("Uložená data se nepodařilo přečíst. Aplikace začne s prázdným deníkem.");
    return prazdnaData();
  }
}

// Data, se kterými pracuje celá aplikace.
// Po každé změně je potřeba zavolat ulozData().
const data = nactiData();

function ulozData() {
  try {
    localStorage.setItem(KLIC, JSON.stringify(data));
  } catch (chyba) {
    alert("Změnu se nepodařilo uložit. Po zavření stránky se ztratí.");
  }
}

// Vrátí číslo pro novou položku. Každé číslo se použije jen jednou.
function noveId() {
  const id = data.dalsiId;
  data.dalsiId = data.dalsiId + 1;
  return id;
}
