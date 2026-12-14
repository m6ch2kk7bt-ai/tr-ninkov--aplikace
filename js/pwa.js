// Zapne service worker (soubor sw.js), díky kterému aplikace funguje offline.
// Prohlížeč ho povolí jen na adrese https:// nebo na localhost.

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js").catch(function (chyba) {
    // Aplikace funguje dál, jen ne offline
    console.warn("Offline režim se nepodařilo zapnout:", chyba);
  });
}
