// Service worker: běží v prohlížeči na pozadí a stará se, aby aplikace fungovala offline.
// Tréninky tu nejsou, ty zůstávají v localStorage. Tady jsou jen soubory aplikace.

const NAZEV_PAMETI = "treninkovy-denik-soubory";

// Všechny soubory, které aplikace potřebuje.
// Když do aplikace přidáš nový soubor, připiš ho i sem.
const SOUBORY = [
  "./",
  "index.html",
  "style.css",
  "manifest.webmanifest",
  "js/data.js",
  "js/pomocne.js",
  "js/barvy.js",
  "js/nastaveni.js",
  "js/plany.js",
  "js/obrazky.js",
  "js/prirovnani.js",
  "js/trenink.js",
  "js/historie.js",
  "js/zaloha.js",
  "js/app.js",
  "js/pwa.js",
  "ikony/ikona-180.png",
  "ikony/ikona-192.png",
  "ikony/ikona-512.png"
];

// Stáhne všechny soubory aplikace a uloží si je do telefonu
async function ulozSoubory() {
  const pamet = await caches.open(NAZEV_PAMETI);
  // "reload" znamená: stáhni soubor opravdu ze serveru, ne z mezipaměti prohlížeče
  await pamet.addAll(SOUBORY.map(function (soubor) {
    return new Request(soubor, { cache: "reload" });
  }));
}

// Stáhne ze serveru čerstvou verzi souboru a uloží ji pro příští spuštění
async function stahniAUloz(pozadavek) {
  const odpoved = await fetch(pozadavek.url, { cache: "no-cache" });
  if (odpoved.ok) {
    const pamet = await caches.open(NAZEV_PAMETI);
    await pamet.put(pozadavek.url, odpoved.clone());
  }
  return odpoved;
}

// Vrátí uložený soubor. Když uložený není, počká na stažení.
async function odpovez(pozadavek, stahovani) {
  const pamet = await caches.open(NAZEV_PAMETI);
  const ulozeny = await pamet.match(pozadavek.url);
  return ulozeny || stahovani;
}

// První spuštění (a také každá změna tohoto souboru)
self.addEventListener("install", function (udalost) {
  self.skipWaiting(); // nová verze nebude čekat na zavření aplikace
  udalost.waitUntil(ulozSoubory());
});

self.addEventListener("activate", function (udalost) {
  udalost.waitUntil(self.clients.claim()); // začne se starat i o už otevřenou stránku
});

// Spustí se pokaždé, když aplikace potřebuje nějaký soubor
self.addEventListener("fetch", function (udalost) {
  const pozadavek = udalost.request;
  // Cizích adres a odesílání dat si nevšímáme
  if (pozadavek.method !== "GET" || !pozadavek.url.startsWith(self.registration.scope)) {
    return;
  }

  // Uložený soubor vrátíme hned, i bez signálu. Novou verzi mezitím stáhneme
  // na pozadí, takže se změna v aplikaci ukáže až při dalším spuštění.
  const stahovani = stahniAUloz(pozadavek);
  udalost.respondWith(odpovez(pozadavek, stahovani));
  udalost.waitUntil(stahovani.catch(function () {
    // Jsme offline, nevadí: použije se uložený soubor
  }));
});
