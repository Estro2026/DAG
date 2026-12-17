# Istruzioni di Sara — DAG Gioielli

## 2026-12-16 · mockup · Allineamento e-commerce al sito vetrina
- **Fonte**: CLIENTE (Sara) — riferimento: `DAG-WordPress/sito/` (vetrina APPROVATO 11/11/2026)
- **Testo**: allineare le pagine condivise dell'e-commerce alla vetrina (layout, VI, contenuti, immagini, componenti, header/footer, responsive), preservando tutte le funzionalità e-commerce. Non è un redesign. Preview separata + riepilogo pagine/componenti/criticità.
- **Pagine condivise**: index, about, filosofia, collections, stores, events, contact, cookie, privacy
- **Stato**: decisioni APPROVATO (fiere della vetrina, email .com, tolta "Origine", anteprima in `ecommerce-v2/`); anteprima pronta → [allineamento-ecommerce-v2.md](../04-review/allineamento-ecommerce-v2.md)
- **Agenti**: precision-layout-qa, responsive-device, frontend-reviewer

## 2026-12-16 · mockup · Stores e-commerce identica al sito live
- **Fonte**: CLIENTE (Sara) — riferimento: https://www.dag-gioielli.com/rivenditori/ (sito live, WP Store Locator + Leaflet/OSM)
- **Testo**: "la parte di stores deve essere identica a quella che trovi in questo sito"
- **Applicato a**: `ecommerce-v2/stores.html` (anteprima). Sostituisce per questa pagina il riferimento alla vetrina `DAG-WordPress/sito/stores.html`.
- **Agenti**: precision-layout-qa, responsive-device, frontend-reviewer

## 2026-12-16 · mockup · Contatti, footer, check col sito live
- **Fonte**: CLIENTE (Sara) — riferimento: https://www.dag-gioielli.com/ (vetrina online)
- **Testo**: (1) Contatti, hero: il "." deve stare sulla stessa riga di "contatto"; (2) footer: info essenziali dell'azienda, Privacy Policy, Cookie e IG come su /contatti/; (3) check generale con la vetrina online, anche breakpoint e mobile.
- **Applicato a**: `ecommerce-v2/` (tutte le pagine per il footer)
- **Agenti**: precision-layout-qa, responsive-device

## 2026-12-16 · mockup · Privacy form, scarti residui, pulsanti hero mobile
- **Fonte**: CLIENTE (Sara) — riferimento: https://www.dag-gioielli.com/
- **Testo**: privacy dei form su iubenda; sistemare gli scarti residui col live; nella hero mobile i pulsanti hanno dimensioni diverse dal sito online.
- **Applicato a**: `ecommerce-v2/` (CSS condiviso + contact/account/checkout/about/events/filosofia/index)
- **Agenti**: precision-layout-qa, responsive-device

## 2026-12-17 · mockup · Dimensione pulsanti
- **Fonte**: CLIENTE (Sara) — "non ci siamo ancora con la dimensione dei bottoni"; riferimento https://www.dag-gioielli.com/
- **Applicato a**: `ecommerce-v2/css/wireframe.css` (regola condivisa)
- **Agenti**: precision-layout-qa, responsive-device

## 2026-12-17 · mockup · Contatti, CTA form
- **Fonte**: CLIENTE (Sara) — "nel mobile pagina contatti nella cta del form 'invia richiesta' il testo deve essere al centro"
- **Applicato a**: `ecommerce-v2/css/wireframe.css` (`.contact-grid button[type="submit"]`, tutti e 3 i form, tutte le larghezze)
- **Agenti**: precision-layout-qa
