# Wypożycz-Busa — strona + PWA

Gotowy produkt: strona wypożyczalni z flotą, cenami, formularzem rezerwacji i FAQ. Działa jako strona www i jako aplikacja (PWA — dodaje się do ekranu telefonu).

## Hosting
GitHub Pages — link: https://recyktronix-ai.github.io/wypozycz-busa/

## WAŻNE — konfiguracja przed sprzedażą
W `index.html` (linia ~269) jest stała:

```js
const NOTIFY_EMAIL = "TWOJ-EMAIL@TU.pl";
```

**Podmień na email właściciela** — wtedy każda rezerwacja z formularza przyjdzie na niego jako email (FormSubmit, darmowe, bez konta). Przy pierwszej rezerwacji FormSubmit wyśle na ten email link aktywacyjny — trzeba go kliknąć raz.

## Co jest w środku
- Hero ze zdjęciem Gdańska + statystyki
- Flota: 7 pojazdów ze zdjęciami, cenami za dobę, kaucją, specyfikacją; filtry kategorii
- Rezerwacja online: wybór pojazdu + daty → wycena na żywo, zapis + email do właściciela
- Sekcje: jak to działa, o nas, FAQ, kontakt (Gdańsk + Pruszcz + WhatsApp)
- PWA: manifest.json + sw.js — instalowalna na telefonie, działa offline

## Zmiana floty/cen
Dane pojazdów są w tablicy `FLEET` na końcu `index.html` (nazwa, kategoria, zdjęcie `img`, cena `price` zł/doba, `kaucja`).
