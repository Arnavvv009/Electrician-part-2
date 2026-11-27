import { useState } from 'react';
import { bi } from '@/data/types';
import { useT } from '@/translations';
import { SimFrame } from '@/components/simkit/SimFrame';
import { useRun } from '@/components/simkit/useRun';
import { QSteps, type Q } from '@/components/simkit/QSteps';
import { Slide } from '@/components/simkit/Choices';

const UO = 230, IA = 320;                  // 32 A curve-C MCB → Ia = 10×32 = 320 A
const ZS_MAX = UO / IA;                     // ≈ 0.72 Ω
const Q1: Q[] = [
  { q: bi('अर्थ-फ़ॉल्ट लूप प्रतिबाधा का सूत्र?', 'Earth-fault loop impedance formula?'),
    opts: [bi('Zs = Ze − R1', 'Zs = Ze − R1'), bi('Zs = Ze + (R1 + R2)', 'Zs = Ze + (R1 + R2)'), bi('Zs = R1 × R2', 'Zs = R1 × R2'), bi('Zs = Uo × Ia', 'Zs = Uo × Ia')], ans: 1,
    ok: bi('लूप = बाहरी Ze + भीतरी (R1 + R2)।', 'Loop = external Ze + internal (R1 + R2).'), bad: bi('Zs = Ze + (R1 + R2)।', 'Zs = Ze + (R1 + R2).') },
  { q: bi('Zs = 0.5 Ω, Uo = 230 V — फ़ॉल्ट धारा?', 'Zs = 0.5 Ω, Uo = 230 V — fault current?'),
    opts: [bi('115 A', '115 A'), bi('230 A', '230 A'), bi('460 A', '460 A'), bi('46 A', '46 A')], ans: 2,
    ok: bi('If = 230 / 0.5 = 460 A।', 'If = 230 / 0.5 = 460 A.'), bad: bi('If = Uo / Zs।', 'If = Uo / Zs.') },
  { q: bi('सॉकेट सर्किट पर अधिकतम डिस्कनेक्शन समय?', 'Max disconnection time on a socket circuit?'),
    opts: [bi('0.1 s', '0.1 s'), bi('0.4 s', '0.4 s'), bi('5 s', '5 s'), bi('30 s', '30 s')], ans: 1,
    ok: bi('सॉकेट (अंतिम) सर्किट 0.4 s; स्थिर उपकरण 5 s।', 'Socket (final) circuits 0.4 s; fixed equipment 5 s.'), bad: bi('सॉकेट = 0.4 s।', 'Sockets = 0.4 s.') },
];
const Q2: Q[] = [
  { q: bi('व्यक्तिगत (अतिरिक्त) सुरक्षा के लिए RCD रेटिंग?', 'RCD rating for personal (additional) protection?'),
    opts: [bi('300 mA', '300 mA'), bi('100 mA', '100 mA'), bi('30 mA', '30 mA'), bi('500 mA', '500 mA')], ans: 2,
    ok: bi('30 mA RCD व्यक्ति को आघात से बचाता है।', 'A 30 mA RCD protects a person from shock.'), bad: bi('अतिरिक्त सुरक्षा = 30 mA।', 'Additional protection = 30 mA.') },
  { q: bi('उच्च Ze वाली TT प्रणाली में मुख्य सुरक्षा किस पर?', 'In a high-Ze TT system, main protection relies on…'),
    opts: [bi('RCD', 'an RCD'), bi('केवल MCB', 'an MCB alone'), bi('केवल फ़्यूज़', 'a fuse alone'), bi('कैपेसिटर', 'a capacitor')], ans: 0,
    ok: bi('उच्च Ze पर फ़ॉल्ट धारा कम; MCB नहीं, RCD अनिवार्य।', 'High Ze means low fault current; not an MCB, an RCD is essential.'), bad: bi('TT + उच्च Ze → RCD।', 'TT + high Ze → RCD.') },
];

/** Unit 8 — loop & RCD bench: keep measured Zs under the maximum so disconnection time is met. */
export default function Sim08LoopRCD() {
  const { s } = useT();
  const run = useRun(8, 7);
  const [phase, setPhase] = useState(0);
  const [rk, setRk] = useState(0);
  const [ze, setZe] = useState(0.35);
  const [r, setR] = useState(0.6);          // R1+R2
  const [lock0, setLock0] = useState(false);
  const [d1, setD1] = useState(false); const [d2, setD2] = useState(false);

  const zs = ze + r, iff = UO / zs, ok = zs <= ZS_MAX;
  const lockZs = () => {
    if (lock0) return;
    if (ok) { setLock0(true); run.add(2, bi(`सही — Zs ${zs.toFixed(2)} Ω ≤ ${ZS_MAX.toFixed(2)} Ω; If ${Math.round(iff)} A, समय पर डिस्कनेक्शन।`, `Correct — Zs ${zs.toFixed(2)} Ω ≤ ${ZS_MAX.toFixed(2)} Ω; If ${Math.round(iff)} A, disconnects in time.`)); }
    else run.miss(bi(`Zs ${zs.toFixed(2)} Ω अधिकतम ${ZS_MAX.toFixed(2)} Ω से अधिक — मोटा CPC लें (R2 घटाएँ) या RCD लगाएँ।`, `Zs ${zs.toFixed(2)} Ω exceeds the max ${ZS_MAX.toFixed(2)} Ω — use a larger CPC (lower R2) or fit an RCD.`));
  };
  const reset = () => { run.reset(); setPhase(0); setZe(0.35); setR(0.6); setLock0(false); setD1(false); setD2(false); setRk((k) => k + 1); };
  const canNext = [lock0, d1, d2][phase] ?? false;
  const phases = [bi('Zs अधिकतम में लाएँ', 'Bring Zs within max'), bi('लूप व फ़ॉल्ट गणित', 'Loop and fault maths'), bi('RCD व प्रणाली', 'RCD and system')];
  const hints = [bi(`Zs = Ze + (R1+R2) ≤ ${ZS_MAX.toFixed(2)} Ω रखें; R1+R2 घटाएँ (मोटा/छोटा कंडक्टर)।`, `Keep Zs = Ze + (R1+R2) ≤ ${ZS_MAX.toFixed(2)} Ω; lower R1+R2 (larger/shorter conductor).`),
    bi('If = Uo/Zs; सॉकेट पर 0.4 s में काटना चाहिए।', 'If = Uo/Zs; sockets must clear in 0.4 s.'),
    bi('30 mA RCD व्यक्तिगत सुरक्षा; TT में अनिवार्य।', '30 mA RCD gives personal protection; essential on TT.')];

  return (
    <SimFrame run={run} phases={phases} phase={phase} canNext={canNext} onNext={() => setPhase(phase + 1)} getHint={() => hints[phase]} onReset={reset}
      title={bi('लूप व RCD बेंच', 'Loop and RCD bench')}
      intro={bi('अर्थ-फ़ॉल्ट लूप प्रतिबाधा Zs को अधिकतम अनुमत से नीचे लाएँ ताकि डिस्कनेक्शन समय पूरा हो; फिर गणित व RCD।', 'Bring the earth-fault loop impedance Zs below the maximum so disconnection time is met; then the maths and the RCD.')}>
      {phase === 0 && (
        <div className="grid md:grid-cols-2 gap-4" data-testid="ph-zs">
          <div className="grid gap-3 content-start">
            <Slide id="ze" label={s('Ze (बाहरी लूप)', 'Ze (external loop)')} min={0.1} max={0.6} step={0.01} value={ze} onChange={setZe} unit=" Ω" disabled={lock0} />
            <Slide id="r" label={s('R1 + R2 (केबल)', 'R1 + R2 (cable)')} min={0.05} max={1.2} step={0.01} value={r} onChange={setR} unit=" Ω" disabled={lock0} />
            <button className="btn btn-amber" onClick={lockZs} disabled={lock0} data-testid="lock-zs">{s('Zs लॉक करें', 'Lock Zs')}</button>
          </div>
          <div className="grid gap-2 content-start">
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('मापा Zs', 'Measured Zs')}</span><span className={`readout ${ok ? 'text-ok' : 'text-hot'}`} data-testid="zs">{zs.toFixed(2)} Ω</span></div>
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('अधिकतम अनुमत Zs', 'Max permitted Zs')}</span><span className="readout">{ZS_MAX.toFixed(2)} Ω</span></div>
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('फ़ॉल्ट धारा If', 'Fault current If')}</span><span className="readout text-cool" data-testid="iff">{Math.round(iff)} A</span></div>
          </div>
        </div>
      )}
      {phase === 1 && <QSteps key={'b' + rk} qs={Q1} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD1(true)} />}
      {phase === 2 && <QSteps key={'c' + rk} qs={Q2} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD2(true)} />}
    </SimFrame>
  );
}
