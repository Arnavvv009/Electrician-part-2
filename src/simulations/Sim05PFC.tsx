import { useState } from 'react';
import { bi } from '@/data/types';
import { useT } from '@/translations';
import { SimFrame } from '@/components/simkit/SimFrame';
import { useRun } from '@/components/simkit/useRun';
import { QSteps, type Q } from '@/components/simkit/QSteps';
import { Slide } from '@/components/simkit/Choices';

const P = 50000, VL = 400;                 // 50 kW, 400 V three-phase
const PF1 = 0.75;
const Q1 = P * Math.tan(Math.acos(PF1));    // ≈ 44100 VAR
const Q1a: Q[] = [
  { q: bi('50 kW, PF 0.75→0.95 (tanφ1=0.882, tanφ2=0.329) — आवश्यक kVAR?', '50 kW, PF 0.75→0.95 (tanφ1=0.882, tanφ2=0.329) — kVAR needed?'),
    opts: [bi('≈ 27.6', '≈ 27.6'), bi('≈ 44.1', '≈ 44.1'), bi('≈ 16.5', '≈ 16.5'), bi('≈ 60.6', '≈ 60.6')], ans: 0,
    ok: bi('Qc = 50 × (0.882 − 0.329) ≈ 27.6 kVAR।', 'Qc = 50 × (0.882 − 0.329) ≈ 27.6 kVAR.'), bad: bi('Qc = P(tanφ1 − tanφ2)।', 'Qc = P(tanφ1 − tanφ2).') },
  { q: bi('PF सुधार से मुख्यतः क्या घटता है?', 'PF correction mainly reduces…'),
    opts: [bi('वास्तविक शक्ति P', 'real power P'), bi('लाइन धारा', 'line current'), bi('वोल्टता', 'voltage'), bi('आवृत्ति', 'frequency')], ans: 1,
    ok: bi('P वही; धारा व आभासी शक्ति घटती है।', 'P unchanged; current and apparent power fall.'), bad: bi('सुधार धारा घटाता है, P नहीं।', 'Correction cuts current, not P.') },
  { q: bi('बहुत अधिक कैपेसिटर लगाने से PF…', 'Too much capacitance makes the PF…'),
    opts: [bi('यूनिटी पर स्थिर', 'stay at unity'), bi('लीडिंग (हानिकारक)', 'leading (harmful)'), bi('शून्य', 'zero'), bi('अप्रभावित', 'unchanged')], ans: 1,
    ok: bi('अति-सुधार धारा को आगे कर देता है — लीडिंग PF।', 'Over-correction pushes current to lead — leading PF.'), bad: bi('अधिक kVAR = लीडिंग PF।', 'Excess kVAR = leading PF.') },
];
const Q2a: Q[] = [
  { q: bi('कैपेसिटर में डिस्चार्ज रेसिस्टर क्यों?', 'Why a discharge resistor in a capacitor?'),
    opts: [bi('PF बढ़ाने', 'to raise PF'), bi('बंद होने पर चार्ज सुरक्षित निकालने', 'to bleed charge safely when off'), bi('धारा बढ़ाने', 'to raise current'), bi('शोर कम करने', 'to cut noise')], ans: 1,
    ok: bi('यह अवशिष्ट चार्ज निकालकर टर्मिनल सुरक्षित करता है।', 'It bleeds residual charge so terminals are safe.'), bad: bi('सुरक्षा के लिए चार्ज निकालना।', 'It discharges for safety.') },
  { q: bi('बदलते लोड पर PF सुधार के लिए सबसे अच्छा?', 'For varying load, best PF correction is…'),
    opts: [bi('एक बड़ा स्थिर कैपेसिटर', 'one large fixed capacitor'), bi('स्वचालित APFC पैनल', 'an automatic APFC panel'), bi('इंडक्टर', 'an inductor'), bi('बड़ा केबल', 'a bigger cable')], ans: 1,
    ok: bi('APFC स्टेज में कैपेसिटर जोड़ता/हटाता है, लीडिंग PF रोकता है।', 'APFC switches steps in/out, avoiding leading PF.'), bad: bi('बदलते लोड पर स्थिर कैपेसिटर लीडिंग दे सकता है।', 'A fixed capacitor can over-correct on varying load.') },
];

/** Unit 5 — power-factor correction bench: add capacitor kVAR to hit a target PF, then the maths and safety. */
export default function Sim05PFC() {
  const { s } = useT();
  const run = useRun(5, 7);
  const [phase, setPhase] = useState(0);
  const [rk, setRk] = useState(0);
  const [qc, setQc] = useState(0);           // kVAR added
  const [lock0, setLock0] = useState(false);
  const [d1, setD1] = useState(false); const [d2, setD2] = useState(false);

  const q2 = Q1 - qc * 1000;
  const pf2 = Math.cos(Math.atan(q2 / P));
  const leading = q2 < 0;
  const I = P / (Math.sqrt(3) * VL * pf2);
  const lockQc = () => {
    if (lock0) return;
    if (!leading && pf2 >= 0.95 && pf2 <= 0.99) { setLock0(true); run.add(2, bi(`सही — PF ${pf2.toFixed(3)}, धारा ${I.toFixed(0)} A तक घटी।`, `Correct — PF ${pf2.toFixed(3)}, current down to ${I.toFixed(0)} A.`)); }
    else if (leading || pf2 > 0.99) run.miss(bi('बहुत अधिक kVAR — PF लीडिंग/अति-सुधार। kVAR घटाएँ।', 'Too much kVAR — PF leading/over-corrected. Reduce kVAR.'));
    else run.miss(bi(`PF अभी ${pf2.toFixed(3)} — 0.95 तक kVAR बढ़ाएँ।`, `PF is only ${pf2.toFixed(3)} — add kVAR to reach 0.95.`));
  };
  const reset = () => { run.reset(); setPhase(0); setQc(0); setLock0(false); setD1(false); setD2(false); setRk((k) => k + 1); };
  const canNext = [lock0, d1, d2][phase] ?? false;
  const phases = [bi('कैपेसिटर साइज़ करें', 'Size the capacitor'), bi('kVAR गणित', 'kVAR maths'), bi('सुरक्षा व रणनीति', 'Safety and strategy')];
  const hints = [bi('लगभग 27.6 kVAR पर PF 0.95 आता है; धारा घटती देखें। अधिक kVAR = लीडिंग।', 'About 27.6 kVAR reaches PF 0.95; watch current fall. More kVAR = leading.'),
    bi('Qc = P(tanφ1 − tanφ2); सुधार धारा घटाता है, P नहीं।', 'Qc = P(tanφ1 − tanφ2); correction cuts current, not P.'),
    bi('डिस्चार्ज रेसिस्टर सुरक्षा के लिए; बदलते लोड पर APFC।', 'Discharge resistor for safety; APFC for varying load.')];
  const I1 = P / (Math.sqrt(3) * VL * PF1);

  return (
    <SimFrame run={run} phases={phases} phase={phase} canNext={canNext} onNext={() => setPhase(phase + 1)} getHint={() => hints[phase]} onReset={reset}
      title={bi('पावर-फ़ैक्टर सुधार बेंच', 'Power-factor correction bench')}
      intro={bi('50 kW, PF 0.75 लोड पर कैपेसिटर kVAR जोड़कर PF 0.95 तक लाएँ और धारा की बचत देखें; फिर गणित व सुरक्षा।', 'Add capacitor kVAR to a 50 kW, PF 0.75 load to reach PF 0.95 and see the current saving; then the maths and safety.')}>
      {phase === 0 && (
        <div className="grid md:grid-cols-2 gap-4" data-testid="ph-qc">
          <div className="grid gap-3 content-start">
            <Slide id="qc" label={s('कैपेसिटर kVAR जोड़ें', 'Capacitor kVAR added')} min={0} max={50} step={0.5} value={qc} onChange={setQc} unit=" kVAR" disabled={lock0} />
            <button className="btn btn-amber" onClick={lockQc} disabled={lock0} data-testid="lock-qc">{s('यह साइज़ लॉक करें', 'Lock this size')}</button>
            <p className="text-xs text-mute">{s('सुधार से पहले धारा ≈', 'Current before correction ≈')} {I1.toFixed(0)} A</p>
          </div>
          <div className="grid gap-2 content-start">
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('नया पावर फ़ैक्टर', 'New power factor')}</span><span className={`readout ${!leading && pf2 >= 0.95 && pf2 <= 0.99 ? 'text-ok' : 'text-amber'}`} data-testid="pf2">{leading ? s('लीडिंग', 'leading') : pf2.toFixed(3)}</span></div>
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('लाइन धारा', 'Line current')}</span><span className="readout text-cool" data-testid="pf-current">{I.toFixed(0)} A</span></div>
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('शेष प्रतिघाती शक्ति', 'Remaining reactive')}</span><span className="readout">{(q2 / 1000).toFixed(1)} kVAR</span></div>
          </div>
        </div>
      )}
      {phase === 1 && <QSteps key={'b' + rk} qs={Q1a} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD1(true)} />}
      {phase === 2 && <QSteps key={'c' + rk} qs={Q2a} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD2(true)} />}
    </SimFrame>
  );
}
