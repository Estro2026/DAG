# Note orchestratore — DAG Gioielli

## 2026-12-16 · Allineamento e-commerce ↔ vetrina (vedi docs/03-design/istruzioni-sara.md)
- Per precision-layout-qa: confronto visivo pagine condivise `DAG-WordPress/sito/*` vs `ecommerce/*` dopo l'allineamento.
- Per responsive-device: verifica desktop/tablet/mobile delle pagine allineate (timeline About, still life, press Eventi).
- Per frontend-reviewer: CSS vetrina da importare in `css/wireframe.css` senza rompere le regole e-commerce (header ecommerce, breadcrumb in hero, product card, wishlist).

## 2026-12-16 · Stores = sito live (vedi docs/03-design/istruzioni-sara.md)
- Per precision-layout-qa: confronto 1:1 `ecommerce-v2/stores.html` vs https://www.dag-gioielli.com/rivenditori/ (titolo, localizzatore, CTA boutique).
- Per responsive-device: ≤900px la mappa va sopra e la lista sotto; ≤767px la mappa è alta 350px.
- Per frontend-reviewer: Leaflet 1.9.4 + markercluster da CDN, geocoding Nominatim, dati in `ecommerce-v2/js/stores-data.js`.

## 2026-12-16 · Check e-commerce v2 ↔ vetrina online
- Per precision-layout-qa: confronto pagine condivise `ecommerce-v2/*` con https://www.dag-gioielli.com/ (home, chi-siamo, filosofia, eventi, contatti) per testi, sezioni e misure.
- Per responsive-device: stesso confronto a 1440, 1024, 820 e 390 px.
- Esito (2026-12-16): breakpoint mobile di v2 portato a ≤767px come il live. Footer allineato a /contatti/. Scarti residui in docs/04-review/allineamento-ecommerce-v2.md.
