// Záloha dat: export do souboru JSON a import ze souboru

const poleSouborZalohy = document.querySelector("#soubor-zalohy");
const chybaZalohy = document.querySelector("#chyba-zalohy");


// ===== Export =====

// Vrátí název souboru s dnešním datem, např. "treninkovy-denik-2026-12-14.json"
function nazevSouboruZalohy() {
  const dnes = new Date();
  // padStart doplní nulu zleva: "3" -> "03". Měsíce se v JavaScriptu číslují od 0.
  const mesic = String(dnes.getMonth() + 1).padStart(2, "0");
  const den = String(dnes.getDate()).padStart(2, "0");
  return "treninkovy-denik-" + dnes.getFullYear() + "-" + mesic + "-" + den + ".json";
}

document.querySelector("#exportovat-data").addEventListener("click", function () {
  chybaZalohy.textContent = "";

  // Číslo 2 znamená odsazení o dvě mezery, aby se soubor dal dobře číst
  const text = JSON.stringify(data, null, 2);
  const soubor = new Blob([text], { type: "application/json" });

  // Soubor se stáhne tak, že vytvoříme odkaz a sami na něj "klepneme"
  const adresa = URL.createObjectURL(soubor);
  const odkaz = document.createElement("a");
  odkaz.href = adresa;
  odkaz.download = nazevSouboruZalohy();
  document.body.append(odkaz);
  odkaz.click();
  odkaz.remove();

  // Za minutu uvolníme paměť. Hned to nejde, stahování by se mohlo přerušit.
  setTimeout(function () {
    URL.revokeObjectURL(adresa);
  }, 60000);
});


// ===== Kontrola souboru =====
// Špatná data by mohla aplikaci rozbít, proto je před importem zkontrolujeme.

// Je to objekt, tedy něco ve složených závorkách { }?
function jeObjekt(hodnota) {
  return typeof hodnota === "object" && hodnota !== null && !Array.isArray(hodnota);
}

// Je to celé číslo od 1 výš?
function jeKladneCislo(hodnota) {
  return Number.isInteger(hodnota) && hodnota >= 1;
}

// Je to seznam, jehož každá položka projde danou kontrolou?
function jeSeznam(hodnota, kontrola) {
  return Array.isArray(hodnota) && hodnota.every(function (polozka) {
    return jeObjekt(polozka) && kontrola(polozka);
  });
}

// Je to text, ze kterého jde přečíst datum?
function jeDatum(hodnota) {
  return typeof hodnota === "string" && !Number.isNaN(new Date(hodnota).getTime());
}

function jePlatnyCvik(cvik) {
  return jeKladneCislo(cvik.id) && typeof cvik.nazev === "string";
}

// Cvik v plánu
function jePlatnyCvikPlanu(cvik) {
  return jeKladneCislo(cvik.cvikId) && jeKladneCislo(cvik.cilSerie) && jeKladneCislo(cvik.cilOpakovani);
}

function jePlatnyPlan(plan) {
  return jeKladneCislo(plan.id) && typeof plan.nazev === "string"
    && jeSeznam(plan.cviky, jePlatnyCvikPlanu);
}

function jePlatnaSerie(serie) {
  return Number.isFinite(serie.vaha) && serie.vaha >= 0 && jeKladneCislo(serie.opakovani);
}

// Cvik v tréninku má navíc zapsané série
function jePlatnyCvikTreninku(cvik) {
  return jePlatnyCvikPlanu(cvik) && jeSeznam(cvik.serie, jePlatnaSerie);
}

// To, co mají společné dokončené tréninky i ten rozdělaný
function jePlatnyTrenink(trenink) {
  return jeKladneCislo(trenink.id) && typeof trenink.planNazev === "string"
    && jeDatum(trenink.zacatek) && jeSeznam(trenink.cviky, jePlatnyCvikTreninku);
}

function jeDokoncenyTrenink(trenink) {
  return jePlatnyTrenink(trenink) && jeDatum(trenink.konec);
}

function jeRozdelanyTrenink(trenink) {
  if (!jeObjekt(trenink) || !jePlatnyTrenink(trenink)) {
    return false;
  }
  // Pořadí musí ukazovat na cvik, který v tréninku opravdu je
  const poradi = poradiAktualnihoCviku(trenink);
  return Number.isInteger(poradi) && poradi >= 0 && poradi < trenink.cviky.length;
}

// Zkontroluje celý obsah souboru. Vrátí true, když ho aplikace umí použít.
function jsouPlatnaData(obsah) {
  return jeObjekt(obsah)
    && obsah.verze === 1
    && jeKladneCislo(obsah.dalsiId)
    && jeSeznam(obsah.cviky, jePlatnyCvik)
    && jeSeznam(obsah.plany, jePlatnyPlan)
    && jeSeznam(obsah.treninky, jeDokoncenyTrenink)
    && (obsah.rozdelanyTrenink === null || jeRozdelanyTrenink(obsah.rozdelanyTrenink));
}


// ===== Import =====

// Popíše množství dat, např. "plánů: 3, dokončených tréninků: 12, rozdělaný trénink: ne"
function popisDat(popisovanaData) {
  return "plánů: " + popisovanaData.plany.length
    + ", dokončených tréninků: " + popisovanaData.treninky.length
    + ", rozdělaný trénink: " + (popisovanaData.rozdelanyTrenink === null ? "ne" : "ano");
}

// async znamená, že funkce umí počkat (await), než se soubor přečte
async function importujSoubor(soubor) {
  chybaZalohy.textContent = "";

  let obsah;
  try {
    obsah = JSON.parse(await soubor.text());
  } catch (chyba) {
    chybaZalohy.textContent = "Soubor se nepodařilo přečíst. Vyber soubor JSON stažený z této aplikace.";
    return;
  }

  if (!jsouPlatnaData(obsah)) {
    chybaZalohy.textContent = "Soubor není platná záloha deníku. Tvoje data zůstala beze změny.";
    return;
  }

  // \n je nový řádek
  const otazka = "Opravdu přepsat současná data? Nepůjde to vrátit.\n\n"
    + "Teď v aplikaci – " + popisDat(data) + "\n\n"
    + "V souboru – " + popisDat(obsah);
  if (!confirm(otazka)) {
    return;
  }

  if (!nahradData(obsah)) {
    chybaZalohy.textContent = "Import se nepodařilo uložit. Tvoje data zůstala beze změny.";
    return;
  }

  alert("Data jsou importovaná.");
  location.reload(); // po novém načtení stránky už všechny obrazovky použijí nová data
}

// Výběr souboru je schovaný, protože jeho vzhled se špatně upravuje. Otevře ho naše tlačítko.
document.querySelector("#importovat-data").addEventListener("click", function () {
  poleSouborZalohy.click();
});

poleSouborZalohy.addEventListener("change", function () {
  const soubor = poleSouborZalohy.files[0];
  if (soubor === undefined) {
    return;
  }
  importujSoubor(soubor);
  poleSouborZalohy.value = ""; // aby šel stejný soubor vybrat znovu
});
