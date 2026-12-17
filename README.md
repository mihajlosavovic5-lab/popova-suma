# Popova Šuma — sajt

Statički sajt: `index.html` + `style.css` + `script.js` + folder `images/`. Nema build koraka, dovoljno je otvoriti `index.html` ili ga postaviti na bilo koji hosting.

## Kako se menja sadržaj
- **Sav tekst, radno vreme, jelovnik, galerija, recenzije i kontakt** su u objektu `SITE` na vrhu `script.js`. Menja se samo on.
- Nepotvrđeni podaci su označeni sa `PROVERITI:` (pretraga po toj reči).
- Stavka sa `show: false` je skrivena (npr. „Slonovo uho“), a za prikaz se postavi `show: true`.
- Ako je cena u jelovniku prazna, prikazuje se samo naziv jela.
- Prazni linkovi za `website`, `facebook` i `instagram` se ne prikazuju.
- `<title>`, `meta description` i Open Graph u `index.html` ručno se usklađuju ako se promeni naziv ili telefon.

## Slike (`images/`)
Ako fajl ne postoji, umesto slike stoji placeholder. Preporuka: JPG, širina 1200–1600 px, do ~250 KB.

| Fajl | Gde se koristi |
|---|---|
| `hero.jpg` | Početni ekran (uspravna, 3:4) |
| `vesalica-1.jpg` | Galerija, velika slika (2×2) |
| `vesalica-2.jpg` | Sekcija „Specijalitet“ |
| `hrana-1.jpg` | Galerija, široka slika (zauzima dve kolone) |
| `spoljasnjost.jpg`, `prilozi-1.jpg`, `vesalica-3.jpg`, `vesalica-5.jpg`, `vesalica-presek.jpg`, `salata.jpg` | Galerija |

Nova slika sa istim imenom fajla zameni staru, bez izmena u kodu. Slika u galeriji dodaje se kao stavka u `SITE.gallery.items`.
PROVERITI: sve fotografije su od gostiju (Google Maps). Pre javnog objavljivanja zameniti slikama vlasnika.
