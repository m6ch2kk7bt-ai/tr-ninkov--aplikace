// Vtipná přirovnání k nazvedané váze, ukazují se po dokončení tréninku.

const KROK_PRIROVNANI = 400; // každých 400 kg je nové přirovnání
const VAHA_SUDU = 62; // plný padesátilitrový sud piva v kg

// od = od kolika kg přirovnání platí (vždy do dalšího násobku 400)
// obrazek = název obrázku z js/obrazky.js, pocet = kolik těch věcí je
// co = doplní větu "Jako bys zvedl …"
// vaha = menší text pod tím. Skutečné váhy jsou přibližné a dohledané na internetu,
//        bájné bytosti ještě nikdo nezvážil, tam je to jen vtip.
const PRIROVNANI = [
  { od: 0, obrazek: "trpaslik", pocet: 1, co: "trpaslíka i s krumpáčem", vaha: "Přesnou váhu tají, prý ho rozšiřují vousy." },
  { od: 400, obrazek: "kridlo", pocet: 1, co: "koncertní křídlo", vaha: "Váží asi 480 kg. Pianista se nepočítá." },
  { od: 800, obrazek: "favorit", pocet: 1, co: "Škodu Favorit", vaha: "Váží asi 845 kg, bez chalupářských zásob v kufru." },
  { od: 1200, obrazek: "trabant", pocet: 2, co: "dva trabanty", vaha: "Dohromady asi 1 230 kg plastu a odhodlání." },
  { od: 1600, obrazek: "stegosaurus", pocet: 1, co: "stegosaura", vaha: "Vážil asi 1 600 kg. Z toho mozek skoro nic." },
  { od: 2000, obrazek: "hroch", pocet: 1, co: "hrocha", vaha: "Váží zhruba 1 500 až 3 600 kg a nemá rád, když ho někdo zvedá." },
  { od: 2400, obrazek: "slonice", pocet: 1, co: "slonici indickou", vaha: "Váží asi 2 700 kg. Dámě se to ale neříká." },
  { od: 2800, obrazek: "trabant", pocet: 5, co: "pět trabantů", vaha: "Dohromady asi 3 075 kg. Celá kolona k Balatonu." },
  { od: 3200, obrazek: "drak", pocet: 1, co: "draka středního věku", vaha: "Váženo bez pokladu. S princeznou o něco víc." },
  { od: 3600, obrazek: "slon", pocet: 1, co: "slona indického", vaha: "Váží asi 3 600 kg. Chobot drž rovně." },
  { od: 4000, obrazek: "kosatka", pocet: 1, co: "kosatku", vaha: "Samec váží zhruba 3 600 až 5 400 kg. A klouže." },
  { od: 4400, obrazek: "kraken", pocet: 1, co: "mladého krakena", vaha: "Osm chapadel, osm úchopů. Ideální cvičební pomůcka." },
  { od: 4800, obrazek: "kridlo", pocet: 10, co: "deset koncertních křídel", vaha: "Dohromady asi 4 800 kg. Stěhováci tě chtějí zaměstnat." },
  { od: 5200, obrazek: "sud", pocet: 85, co: "85 plných sudů piva", vaha: "Dohromady asi 5 300 kg. Pitný režim je důležitý." },
  { od: 5600, obrazek: "kyklop", pocet: 1, co: "kyklopa", vaha: "Na zvedání měl jen jedno oko, ale uznale mrkl." },
  { od: 6000, obrazek: "slon-africky", pocet: 1, co: "slona afrického", vaha: "Velký samec váží přes 5 000 kg. Porcelán radši ukliď." },
  { od: 6400, obrazek: "golem", pocet: 1, co: "pražského Golema", vaha: "Čistá hlína, nula procent tuku." },
  { od: 6800, obrazek: "tyranosaurus", pocet: 1, co: "tyranosaura", vaha: "Vážil asi 7 000 kg. Na bench měl krátké ruce, ty ne." },
  { od: 7200, obrazek: "autobus", pocet: 1, co: "londýnský patrový autobus", vaha: "Prázdný váží asi 7 500 kg. Cestující si vystoupili." },
  { od: 7600, obrazek: "traktor", pocet: 4, co: "čtyři traktory Zetor 25", vaha: "Dohromady asi 7 800 kg. JZD ti děkuje." },
  { od: 8000, obrazek: "hydra", pocet: 1, co: "devítihlavou Hydru", vaha: "Za každou vynechanou sérii jí narostou dvě další hlavy." },
  { od: 8400, obrazek: "favorit", pocet: 10, co: "deset Favoritů", vaha: "Dohromady asi 8 450 kg. Parkoviště před panelákem je volné." },
  { od: 8800, obrazek: "trojsky-kun", pocet: 1, co: "trojského koně", vaha: "Nějaký těžký. A slyšel jsi to kýchnutí zevnitř?" },
  { od: 9200, obrazek: "trabant", pocet: 15, co: "patnáct trabantů", vaha: "Dohromady asi 9 225 kg. Sraz veteránů se ruší." },
  { od: 9600, obrazek: "kridlo", pocet: 20, co: "dvacet koncertních křídel", vaha: "Dohromady asi 9 600 kg. Filharmonie hledá viníka." },
  { od: 10000, obrazek: "drak-najedeny", pocet: 1, co: "draka po vydatném obědě", vaha: "Snědl rytíře i s brněním." },
  { od: 10400, obrazek: "leviatan", pocet: 1, co: "Leviatana", vaha: "Zatím jen ocas. Zbytek příště." },
  { od: 10800, obrazek: "teleskop", pocet: 1, co: "Hubbleův teleskop", vaha: "Při startu vážil asi 11 000 kg. NASA na to potřebovala raketu." },
  { od: 11200, obrazek: "sud", pocet: 182, co: "182 plných sudů piva", vaha: "Dohromady asi 11 300 kg. Hospoda vyhlásila stav nouze." },
  { od: 11600, obrazek: "minotaurus", pocet: 1, co: "Minotaura i s labyrintem", vaha: "Cestu ven si ale musíš najít sám." },
  { od: 12000, obrazek: "slon-africky", pocet: 2, co: "dva slony africké", vaha: "Dohromady asi 12 000 kg. Jeden na každou ruku." },
  { od: 13600, obrazek: "big-ben", pocet: 1, co: "zvon Big Ben", vaha: "Váží 13 700 kg. Londýn neví, kolik je hodin." },
  { od: 16000, obrazek: "tramvaj", pocet: 1, co: "pražskou tramvaj T3", vaha: "Váží asi 16 000 kg. Prosíme, ukončete nástup a výstup." },
  { od: 16400, obrazek: "zvon", pocet: 1, co: "zvon Zikmund ze svatého Víta", vaha: "Váží asi 16 500 kg. Tohle se bude ozývat dlouho." }
];

// Najde přirovnání k váze v kg.
// Nad 12 400 kg nejsou v seznamu všechny stupně, chybějící doplní sudy piva.
function najdiPrirovnani(vaha) {
  if (vaha === 0) {
    return { obrazek: "postava", pocet: 1, co: "sám sebe", vaha: "Činky dnes odpočívaly, zato gravitace dostala zabrat." };
  }

  const nalezene = PRIROVNANI.find(function (prirovnani) {
    return vaha >= prirovnani.od && vaha < prirovnani.od + KROK_PRIROVNANI;
  });
  if (nalezene !== undefined) {
    return nalezene;
  }

  const pocet = Math.floor(vaha / VAHA_SUDU);
  return { obrazek: "sud", pocet: pocet, co: pocet + " plných sudů piva", vaha: "Jeden váží asi 62 kg. V pivovaru už nestíhají vařit." };
}
