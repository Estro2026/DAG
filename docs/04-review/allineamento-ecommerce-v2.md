# Allineamento e-commerce → vetrina · anteprima `ecommerce-v2/`

2026-12-16 · riferimento: `DAG-WordPress/sito/` (vetrina APPROVATO 11/11/2026) · istruzione: [istruzioni-sara.md](../03-design/istruzioni-sara.md)

## Decisioni (APPROVATO da Sara, 2026-12-16)
- Fiere: quelle della vetrina (Who's Next, Formshow, Showroom Milano)
- Email: `info@dag-gioielli.com`
- About: rimossa la sezione "Origine" (presente solo nell'e-commerce)
- Anteprima in `ecommerce-v2/`; `ecommerce/` resta invariato fino all'approvazione

## Pagine aggiornate
| Pagina | Intervento |
|---|---|
| index | Contenuti della vetrina (hero, manifesto, griglia editoriale, artigianalità, still life `punti_luce_v4` con coordinate dei punti, stores, eventi, CTA). **Mantenuta** la griglia prodotti `#le-collezioni`. I punti dello still life portano a `product.html?ref=…` |
| about | Hero con foto, timeline a spina centrale con miniature, citazione di Milano; tolta "Origine" |
| filosofia | 3 foto vere al posto dei segnaposto |
| events | Foto nella hero, Who's Next, Formshow e Showroom con foto, Jacopo Ascari, rassegna stampa con articoli cliccabili |
| stores | `section--top-tight`, testo allineato, aggiunto il blocco "Sei una boutique?" |
| contact | `section--top-tight`, `data-recipient`, dopo l'invio porta a `grazie.html` |
| grazie | Nuova pagina (presa dalla vetrina) |
| cookie, privacy | Contenuto della vetrina |
| tutte | Footer: email `.com`, P.IVA, link Privacy/Cookie reali (prima `#`), "Trova un rivenditore", rimosso il telefono segnaposto |

## Componenti / CSS (`ecommerce-v2/css/wireframe.css`)
Si parte dal CSS della vetrina, a cui si aggiungono i blocchi e-commerce: header con account e carrello, wishlist, card prodotto, PLP, PDP, FAQ, spedizioni, account, breadcrumb.
- Breadcrumb in hero: subito sotto l'header (`top: var(--header-h)`) e chiaro sulle foto.
- Tolto `gap:6rem` dalla riduzione mobile, così Contatti è identica alla vetrina.

## Verifiche
- Altezze delle sezioni uguali alla vetrina a 1440, 820 e 390 px. Unica eccezione la griglia prodotti in Home, che è voluta.
- Pagine solo e-commerce invariate rispetto a `ecommerce/` a 1440 e 390 px. Cambia solo il footer, di +11px.
- A 820 px alcune pagine e-commerce (prodotto, checkout, account) hanno il testo un po' più grande: è la tipografia tablet della vetrina.
- Wishlist, punti dello still life, menu mobile e switcher funzionano. Nessun errore in console, nessuna immagine rotta, nessuno scorrimento orizzontale.

## Criticità aperte
1. `cart.html` non esiste: l'icona carrello e il pulsante nel menu mobile non portano a una pagina, e il problema c'è già in `ecommerce/`.
2. Nello still life le schede prodotto ora seguono la vetrina (nome + link) e non hanno più foto e descrizione. I riferimenti `?ref=` sono provvisori.
3. Nei nomi delle schede dello still life c'è "Jaipur" due volte: confermato per la vetrina.
4. Le icone account e carrello su mobile restano nel menu, come in `ecommerce/`.
5. In `ecommerce/` il breadcrumb nella hero ha 28px in più di distanza dall'header, a causa dello switcher. È corretto solo in v2.
6. Sono ancora aperti i dubbi del LEGGIMI della vetrina: CAP, dicitura dei materiali, email, database dei rivenditori.

## Aggiornamento 2026-12-16 · Stores = sito live (istruzione CLIENTE)
`ecommerce-v2/stores.html` replica https://www.dag-gioielli.com/rivenditori/. Sostituisce la versione della vetrina, che aveva un altro titolo e dati segnaposto.
- **Titolo**: "Trova DAG nei migliori rivenditori." con gli stessi testi, dimensioni e spaziature del sito live.
- **Localizzatore**: ricerca per città, indirizzo o CAP, raggio (10–500 km, predefinito 50), elenco a sinistra e mappa Leaflet con OpenStreetMap a destra. I punti sono raggruppati, la mappa ha lo stesso filtro di colore e il popup del rivenditore è identico. Sotto i 900px la mappa va sopra e la lista sotto.
- **Dati**: i 144 rivenditori reali esportati dal sito live, in `ecommerce-v2/js/stores-data.js`.
- **Blocco boutique**: "Sei una boutique o un concept store?" con il pulsante "Scrivici" che porta a `contact.html?type=boutique`.
- **Verifiche**: misure uguali al sito live a 1440, 820 e 390 px (scarto massimo 1–2px). Cercando "Torino" escono gli stessi 4 risultati con le stesse distanze. Funzionano il raggio, il messaggio "nessun risultato" e il pulsante per cancellare. Nessun errore in console.
- **Note**:
  - Leaflet e markercluster si caricano da CDN (unpkg).
  - La ricerca delle città usa Nominatim (OSM). Il sito live usa il provider OSM del plugin: il servizio esatto non è stato verificato, ma i risultati coincidono.
  - In e-commerce resta il breadcrumb sopra il titolo, che sul sito live non c'è.
  - Il title SEO è ancora quello della vetrina ("Store Locator Italia"), ma i rivenditori sono in 22 paesi.

## Aggiornamento 2026-12-16 · Contatti, footer, check col sito live (istruzione CLIENTE)
Riferimento: https://www.dag-gioielli.com/ (vetrina online). Pagine confrontate: home, chi-siamo, filosofia, eventi, contatti, a 1440, 1024, 820, 767, 700, 540 e 390 px.
- **Contatti, hero**: il "." resta sulla stessa riga di "contatto" a tutte le larghezze (prima andava a capo da solo sopra i ~1600px). Nessun altro titolo ha punteggiatura isolata: controllate 13 pagine a 9 larghezze.
- **Footer (tutte le pagine v2)**:
  - ragione sociale, indirizzo e P.IVA come sul live;
  - Privacy Policy e Cookie Policy puntano a iubenda (87608782);
  - Instagram punta a @daggioielli.
  - Resta in più la colonna "Acquisto", propria dell'e-commerce.
- **Breakpoint mobile**:
  - Il live (Elementor) passa a mobile a ≤767px, mentre la vetrina zip lo faceva a ≤640px. In v2 le regole mobile ora valgono a ≤767px e quelle tablet da 768px.
  - Margini laterali mobile come sul live: da 16 a 38px in modo graduale.
  - Titolo H1 mobile al massimo 44px.
  - Il selettore "Scrivo come" va in colonna solo a ≤640px.
- **Correzioni puntuali**:
  - gap Contatti 64px su tablet e 48px su mobile;
  - box Milano/Arezzo/India di Filosofia con padding 48/32 su mobile.
- **Esito**:
  - A 1440, 1024 e 820 le sezioni coincidono col live entro ±25px.
  - A 390 e 540 coincidono entro ±30px, tranne Contatti (+38/+57, perché il form ha spaziature interne diverse).
  - Tra 700 e 767 restano scarti su About (+74/+124), Contatti (+148) e Filosofia (−34): dipendono da immagini e testi più alti.
  - Nessuna pagina sfora in larghezza.
- **Note**:
  - Le checkbox privacy dei form portano ancora a `privacy.html`; sul live portano a `/privacy-policy/`.
  - La sezione 03 della home ha la griglia prodotti dell'e-commerce al posto di "Stones & Textured" (scelta già fatta).
