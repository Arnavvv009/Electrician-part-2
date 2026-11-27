import { useState } from 'react';
import { bi } from '@/data/types';
import { useT } from '@/translations';
import { SimFrame } from '@/components/simkit/SimFrame';
import { useRun } from '@/components/simkit/useRun';
import { QSteps, type Q } from '@/components/simkit/QSteps';
import { Slide } from '@/components/simkit/Choices';

const VMP = 31, VOC = 37.5;              // per module
const INV_MIN = 200, INV_MAX = 600;      // MPPT window / max DC
const Q1: Q[] = [
  { q: bi('Vmp 30 V, Imp 10 A मॉड्यूल का Pmp?', 'Module with Vmp 30 V, Imp 10 A — Pmp?'),
    opts: [bi('3 W', '3 W'), bi('40 W', '40 W'), bi('300 W', '300 W'), bi('330 W', '330 W')], ans: 2,
    ok: bi('Pmp = Vmp × Imp = 300 W।', 'Pmp = Vmp × Imp = 300 W.'), bad: bi('Pmp = Vmp × Imp।', 'Pmp = Vmp × Imp.') },
  { q: bi('दो स्ट्रिंग पैरलल में जोड़ने पर?', 'Two strings in parallel give…'),
    opts: [bi('वोल्टता दोगुनी', 'double voltage'), bi('धारा दोगुनी', 'double current'), bi('दोनों दोगुने', 'both double'), bi('कुछ नहीं बदलता', 'no change')], ans: 1,
    ok: bi('पैरलल में धारा जुड़ती, वोल्टता वही।', 'In parallel current adds, voltage unchanged.'), bad: bi('पैरलल = धारा जुड़ती।', 'Parallel = current adds.') },
  { q: bi('ठंडे मौसम में किस सीमा की जाँच ज़रूरी?', 'In cold weather, which limit must be checked?'),
    opts: [bi('स्ट्रिंग Voc < इन्वर्टर अधिकतम DC', 'string Voc < inverter max DC'), bi('धारा दोगुनी', 'current doubles'), bi('बैटरी DoD', 'battery DoD'), bi('आवृत्ति', 'frequency')], ans: 0,
    ok: bi('ठंड में Voc बढ़ता है; इन्वर्टर अधिकतम पार न हो।', 'Cold boosts Voc; must not exceed inverter max.'), bad: bi('ठंड → उच्च Voc।', 'Cold → higher Voc.') },
];
const Q2: Q[] = [
  { q: bi('1000 Wh/दिन, 1 दिन, 24 V, DoD 0.5 — बैंक Ah?', '1000 Wh/day, 1 day, 24 V, DoD 0.5 — bank Ah?'),
    opts: [bi('≈ 42 Ah', '≈ 42 Ah'), bi('≈ 83 Ah', '≈ 83 Ah'), bi('≈ 21 Ah', '≈ 21 Ah'), bi('≈ 125 Ah', '≈ 125 Ah')], ans: 1,
    ok: bi('Ah = (1000×1)/(24×0.5) ≈ 83 Ah।', 'Ah = (1000×1)/(24×0.5) ≈ 83 Ah.'), bad: bi('Ah = (Wh×दिन)/(V×DoD)।', 'Ah = (Wh×days)/(V×DoD).') },
  { q: bi('PV ऐरे पर दिन में काम का मुख्य नियम?', 'Key rule when working on a PV array in daylight?'),
    opts: [bi('ऐरे हमेशा जीवित — DC आइसोलेटर व सावधानी', 'array is always live — use DC isolator and care'), bi('रात जैसा सुरक्षित', 'as safe as at night'), bi('AC की तरह बंद हो जाता', 'switches off like AC'), bi('कोई ख़तरा नहीं', 'no hazard')], ans: 0,
    ok: bi('PV धूप में बंद नहीं होता; DC आर्क खतरनाक।', 'PV cannot be switched off in daylight; DC arcs are dangerous.'), bad: bi('PV दिन में सदैव जीवित।', 'PV is always live in daylight.') },
];

/** Unit 10 — solar string sizing bench: pick module count so the string sits in the MPPT window, cold Voc safe. */
export default function Sim10SolarSizing() {
  const { s } = useT();
  const run = useRun(10, 7);
  const [phase, setPhase] = useState(0);
  const [rk, setRk] = useState(0);
  const [n, setN] = useState(6);
  const [lock0, setLock0] = useState(false);
  const [d1, setD1] = useState(false); const [d2, setD2] = useState(false);

  const vmpStr = n * VMP;
  const vocCold = n * VOC * 1.12;           // cold boost ~12%
  const inWindow = vmpStr >= INV_MIN && vocCold <= INV_MAX;
  const lockN = () => {
    if (lock0) return;
    if (inWindow) { setLock0(true); run.add(2, bi(`सही — ${n} मॉड्यूल: Vmp ${Math.round(vmpStr)} V (विंडो में), ठंडा Voc ${Math.round(vocCold)} V (सुरक्षित)।`, `Correct — ${n} modules: Vmp ${Math.round(vmpStr)} V (in window), cold Voc ${Math.round(vocCold)} V (safe).`)); }
    else if (vmpStr < INV_MIN) run.miss(bi(`स्ट्रिंग Vmp ${Math.round(vmpStr)} V विंडो न्यूनतम ${INV_MIN} V से कम — मॉड्यूल बढ़ाएँ।`, `String Vmp ${Math.round(vmpStr)} V is below the window minimum ${INV_MIN} V — add modules.`));
    else run.miss(bi(`ठंडा Voc ${Math.round(vocCold)} V इन्वर्टर अधिकतम ${INV_MAX} V से ऊपर — मॉड्यूल घटाएँ।`, `Cold Voc ${Math.round(vocCold)} V exceeds the inverter max ${INV_MAX} V — remove modules.`));
  };
  const reset = () => { run.reset(); setPhase(0); setN(6); setLock0(false); setD1(false); setD2(false); setRk((k) => k + 1); };
  const canNext = [lock0, d1, d2][phase] ?? false;
  const phases = [bi('स्ट्रिंग साइज़ करें', 'Size the string'), bi('मॉड्यूल व ऐरे गणित', 'Module and array maths'), bi('बैटरी व सुरक्षा', 'Battery and safety')];
  const hints = [bi(`स्ट्रिंग Vmp (n×${VMP}) ${INV_MIN} V से ऊपर और ठंडा Voc ${INV_MAX} V से नीचे रखें।`, `Keep string Vmp (n×${VMP}) above ${INV_MIN} V and cold Voc below ${INV_MAX} V.`),
    bi('Pmp = Vmp × Imp; पैरलल धारा जोड़ता; ठंड में Voc जाँचें।', 'Pmp = Vmp × Imp; parallel adds current; check Voc in the cold.'),
    bi('बैंक Ah = (Wh×दिन)/(V×DoD); PV दिन में जीवित।', 'Bank Ah = (Wh×days)/(V×DoD); PV live in daylight.')];

  return (
    <SimFrame run={run} phases={phases} phase={phase} canNext={canNext} onNext={() => setPhase(phase + 1)} getHint={() => hints[phase]} onReset={reset}
      title={bi('सोलर स्ट्रिंग-साइज़िंग बेंच', 'Solar string-sizing bench')}
      intro={bi('मॉड्यूल-संख्या ऐसी चुनें कि स्ट्रिंग इन्वर्टर की MPPT विंडो में रहे और ठंड में Voc सुरक्षित हो; फिर गणित व बैटरी।', 'Choose a module count so the string sits in the inverter MPPT window and cold Voc stays safe; then the maths and battery.')}>
      {phase === 0 && (
        <div className="grid md:grid-cols-2 gap-4" data-testid="ph-string">
          <div className="grid gap-3 content-start">
            <Slide id="n" label={s('सीरीज़ मॉड्यूल', 'Series modules')} min={3} max={18} step={1} value={n} onChange={setN} disabled={lock0} />
            <button className="btn btn-amber" onClick={lockN} disabled={lock0} data-testid="lock-n">{s('स्ट्रिंग लॉक करें', 'Lock the string')}</button>
            <p className="text-xs text-mute">{s('इन्वर्टर', 'Inverter')}: MPPT ≥ {INV_MIN} V, {s('अधिकतम DC', 'max DC')} {INV_MAX} V</p>
          </div>
          <div className="grid gap-2 content-start">
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('स्ट्रिंग Vmp', 'String Vmp')}</span><span className={`readout ${vmpStr >= INV_MIN ? 'text-ok' : 'text-hot'}`} data-testid="vmp">{Math.round(vmpStr)} V</span></div>
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('ठंडा Voc', 'Cold Voc')}</span><span className={`readout ${vocCold <= INV_MAX ? 'text-ok' : 'text-hot'}`} data-testid="voc">{Math.round(vocCold)} V</span></div>
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('MPPT विंडो', 'MPPT window')}</span><span className={`readout ${inWindow ? 'text-ok' : 'text-hot'}`} data-testid="window">{inWindow ? s('में', 'in') : s('बाहर', 'out')}</span></div>
          </div>
        </div>
      )}
      {phase === 1 && <QSteps key={'b' + rk} qs={Q1} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD1(true)} />}
      {phase === 2 && <QSteps key={'c' + rk} qs={Q2} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD2(true)} />}
    </SimFrame>
  );
}
