# ElectroKit

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**ElectroKit** is a lightweight, zero-build open-source web toolkit for fast electrical engineering calculations. It runs directly in any modern browser with no external dependencies.

**Srpski:** Otvoreni web alat za brze elektrotehničke proračune koji radi direktno u browseru bez instalacije i spoljnih zavisnosti.

## Features / Funkcionalnosti

- **Ohm's Law & DC Power** — compute voltage ($U$), current ($I$), resistance ($R$), and power ($P$) from any two known values.
- **Voltage Divider** — calculate output voltage $U_{out}$, current, and power dissipation across $R_1$ and $R_2$.
- **LED Series Resistor** — compute exact resistance, dissipation, and recommended nearest E24 standard value.
- **RC Filter & RLC Resonance** — cutoff frequency $f_c$, time constant $\tau$, resonant frequency $f_0$, and quality factor $Q$.
- **Cable Voltage Drop** — voltage drop and power loss estimation for copper (Cu) and aluminum (Al) conductors.

## Quick Start / Pokretanje

Open `index.html` directly in any modern browser, or deploy the repository directly with **GitHub Pages**.

## Project Structure

- `index.html` — UI layout and calculator tabs
- `styles.css` — responsive dark theme
- `app.js` — pure JavaScript calculation engine
- `CONTRIBUTING.md` — how to contribute new calculators or fixes
- `SECURITY.md` — vulnerability reporting guidelines

## Roadmap

- [ ] AC impedance and reactance calculator (RL / RC / RLC)
- [ ] Unit tests for core engineering formulas
- [ ] Three-phase voltage drop and power factor correction
- [ ] Interactive frequency response SVG plot

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

MIT — see [LICENSE](LICENSE).
