# इलेक्ट्रीशियन · भाग 2 · Electrician Part 2

An independent, bilingual (Hindi default / English) Skill Lab for advanced electrician learners,
focused on the more technical, calculation- and simulation-heavy topics.
It is a complete standalone project: its own `package.json`, lockfile, configs, source,
translations, assets and `public/` folder. It does not import from, link to, or share storage with any other project.

## Run it

```bash
npm ci            # or: npm install
npm run dev       # http://localhost:5186
# production check
npm run build
npm run preview   # http://localhost:4186
```

Requires Node 18+. The only network use is optional Google Fonts; without it the app falls back to system fonts.
Progress is stored in the browser under the key `electrician-part2:v1`.

## What is inside

Ten advanced modules in two tracks. Every module has the same seven stages:
**Watch → Read → Practice → Simulate → Quiz → Apply → Review**, all bilingual.

| # | Module | Simulation |
|---|--------|------------|
| 1 | AC Fundamentals & the Power Triangle | Compute P/Q/S, then watch current rise as PF falls for the same work |
| 2 | Three-Phase Systems (Star & Delta) | Star/delta arithmetic, then balance the load to null the neutral current |
| 3 | Three-Phase Induction Motor | Speed/slip/current maths, then find the full-load point on the torque-speed curve |
| 4 | Motor Starting & Control | Wire the hold-in control latch, pick the right kit, DOL vs star-delta |
| 5 | Power-Factor Correction | Add capacitor kVAR to hit a target PF and see the current saving |
| 6 | Power Electronics & VFD | Set frequency to a target speed while V/f stays constant; PWM and the cube law |
| 7 | Protection & Discrimination | Size the upstream device to coordinate with a 32 A downstream MCB; trip curves |
| 8 | Earth-Fault Loop & RCD | Bring measured Zs under the maximum so disconnection time is met |
| 9 | Instrumentation & Metering | Apply a CT ratio, CT safety, the energy meter and power quality |
| 10 | Solar PV & Battery Systems | Size a string into the inverter MPPT window; module/array maths and battery bank |

Track A (modules 1–5): AC Power, Machines and Control. Track B (modules 6–10): Electronics, Protection and Modern Systems.
A learner earns 150 XP per module (1500 in total). Stages are freely accessible; the Review sign-off needs the other six stages.

## Project layout

```
src/
  data/            module content (unit01.ts … unit10.ts), types
  translations/    UI strings (hi, en)
  simulations/     the ten simulations
  components/      layout, UI kit, simulation kit, Watch scenes, icons, art
  pages/           Home, Track, Unit (+ stages/), Progress
  store/           persisted progress + language/theme
public/            favicon
```

## Notes

- Simulations are simplified teaching models. Numbers are typical teaching values, not a substitute for
  the standard, the nameplate or the manufacturer's data. Always isolate and prove dead before working.
- Change language or light/dark theme from the top bar; the choice persists.
- Built with Vite, React, TypeScript and Tailwind. All content, scenes, simulations and visual identity are specific to this module.
