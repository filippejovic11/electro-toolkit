# ElectroKit

Otvoreni (open-source) web alat za brze elektrotehničke proračune i analizu osnovnih električnih kola. Radi direktno u browseru bez instalacije i build koraka.

## Funkcionalnosti

- **Omov zakon i snaga (DC)** — automatski proračun napona ($U$), struje ($I$), otpornosti ($R$) i snage ($P$) na osnovu bilo koja dva uneta parametra.
- **Delitelj napona** — proračun izlaznog napona $U_{out}$, struje i disipacije snage na otpornicima $R_1$ i $R_2$.
- **LED otpornik** — izbor zaštitnog otpornika, proračun snage i preporuka najbliže standardne E24 vrednosti.
- **RC / RLC filter i rezonanca** — proračun granične frekvencije $f_c$ (RC) ili rezonantne frekvencije $f_0$ (RLC) i faktora dobrote $Q$.
- **Pad napona i presek kabla** — brza procena pada napona za bakarne i aluminijumske provodnike.

## Pokretanje

Otvorite `index.html` direktno u bilo kom modernom browseru ili ga hostujte preko GitHub Pages.

## Struktura

- `index.html` — korisnički interfejs i tabovi kalkulatora
- `styles.css` — responzivni tamni dizajn
- `app.js` — logika proračuna i interaktivni prikaz

## Licenca

MIT — pogledajte [LICENSE](LICENSE).
