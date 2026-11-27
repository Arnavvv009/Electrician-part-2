import { useState } from 'react';
import { bi } from '@/data/types';
import { useT } from '@/translations';
import { SimFrame } from '@/components/simkit/SimFrame';
import { useRun } from '@/components/simkit/useRun';
import { QSteps, type Q } from '@/components/simkit/QSteps';
import { Slide } from '@/components/simkit/Choices';

const Q0: Q[] = [
  { q: bi('230 V फ़ेज़ वाइंडिंग स्टार में जुड़ी — लाइन वोल्टता?', '230 V phase windings in star — line voltage?'),
    opts: [bi('230 V', '230 V'), bi('325 V', '325 V'), bi('400 V', '400 V'), bi('690 V', '690 V')], ans: 2,
    ok: bi('VL = √3 × 230 ≈ 400 V।', 'VL = √3 × 230 ≈ 400 V.'), bad: bi('स्टार में VL = √3 × Vph।', 'In star VL = √3 × Vph.') },
  { q: bi('डेल्टा में फ़ेज़ धारा 10 A — लाइन धारा?', 'Delta with phase current 10 A — line current?'),
    opts: [bi('10 A', '10 A'), bi('17.3 A', '17.3 A'), bi('30 A', '30 A'), bi('5.8 A', '5.8 A')], ans: 1,
    ok: bi('IL = √3 × 10 = 17.3 A।', 'IL = √3 × 10 = 17.3 A.'), bad: bi('डेल्टा में IL = √3 × Iph।', 'In delta IL = √3 × Iph.') },
  { q: bi('400 V, 10 A, PF 0.85 — थ्री-फ़ेज़ शक्ति?', '400 V, 10 A, PF 0.85 — three-phase power?'),
    opts: [bi('3400 W', '3400 W'), bi('5890 W', '5890 W'), bi('4000 W', '4000 W'), bi('6928 W', '6928 W')], ans: 1,
    ok: bi('P = √3 × 400 × 10 × 0.85 ≈ 5890 W।', 'P = √3 × 400 × 10 × 0.85 ≈ 5890 W.'), bad: bi('P = √3 VL IL cos φ।', 'P = √3 VL IL cos φ.') },
];
const Q2: Q[] = [
  { q: bi('थ्री-फ़ेज़ मोटर उल्टी घूम रही है — सबसे तेज़ सही सुधार?', 'A three-phase motor runs backwards — quickest correct fix?'),
    opts: [bi('कोई दो फ़ेज़ तार आपस में बदलना', 'Swap any two phase conductors'), bi('न्यूट्रल जोड़ना', 'Add a neutral'), bi('वोल्टता बढ़ाना', 'Raise the voltage'), bi('आवृत्ति बदलना', 'Change frequency')], ans: 0,
    ok: bi('दो फ़ेज़ बदलने से कला-क्रम व दिशा उलटती है।', 'Swapping two phases reverses the sequence and direction.'), bad: bi('घूर्णन दिशा कला-क्रम से तय होती है।', 'Direction is set by phase sequence.') },
  { q: bi('संतुलित स्टार लोड में न्यूट्रल धारा लगभग?', 'In a balanced star load, neutral current is about?'),
    opts: [bi('शून्य', 'zero'), bi('लाइन धारा के बराबर', 'equal to line'), bi('√3 × लाइन', '√3 × line'), bi('अनंत', 'infinite')], ans: 0,
    ok: bi('संतुलित होने पर तीन धाराओं का वेक्टर योग शून्य।', 'When balanced the vector sum of the three currents is zero.'), bad: bi('असंतुलन ही न्यूट्रल धारा देता है।', 'Only imbalance drives neutral current.') },
];
const neutral = (a: number, b: number, c: number) => {
  // vector sum of three currents 120 deg apart (R at 0, Y at -120, B at +120)
  const re = a - 0.5 * b - 0.5 * c;
  const im = (Math.sqrt(3) / 2) * (c - b);
  return Math.sqrt(re * re + im * im);
};

/** Unit 2 — three-phase bench: star/delta arithmetic, then balance the load to null the neutral current. */
export default function Sim02StarDelta() {
  const { s } = useT();
  const run = useRun(2, 7);
  const [phase, setPhase] = useState(0);
  const [rk, setRk] = useState(0);
  const [d0, setD0] = useState(false); const [d2, setD2] = useState(false);
  const [ir, setIr] = useState(18); const [iy, setIy] = useState(6); const [ib, setIb] = useState(11);
  const [lock1, setLock1] = useState(false);

  const In = neutral(ir, iy, ib);
  const lockBal = () => {
    if (lock1) return;
    if (In <= 1.5) { setLock1(true); run.add(2, bi('सही — लोड संतुलित; न्यूट्रल धारा लगभग शून्य।', 'Correct — load balanced; neutral current near zero.')); }
    else run.miss(bi(`न्यूट्रल अभी ${In.toFixed(1)} A खींच रहा है — तीनों फ़ेज़ धाराएँ बराबर करें।`, `The neutral is still carrying ${In.toFixed(1)} A — make the three phase currents equal.`));
  };
  const reset = () => { run.reset(); setPhase(0); setD0(false); setD2(false); setIr(18); setIy(6); setIb(11); setLock1(false); setRk((k) => k + 1); };
  const canNext = [d0, lock1, d2][phase] ?? false;
  const phases = [bi('स्टार/डेल्टा गणित', 'Star/delta arithmetic'), bi('लोड संतुलित करें', 'Balance the load'), bi('निदान', 'Diagnosis')];
  const hints = [bi('स्टार VL = √3 Vph; डेल्टा IL = √3 Iph; P = √3 VL IL cos φ।', 'Star VL = √3 Vph; delta IL = √3 Iph; P = √3 VL IL cos φ.'),
    bi('तीनों फ़ेज़ धाराओं को लगभग बराबर करें ताकि न्यूट्रल धारा ≤ 1.5 A रहे।', 'Make the three phase currents nearly equal so the neutral current is ≤ 1.5 A.'),
    bi('दो फ़ेज़ बदलना दिशा उलटता है; संतुलित लोड पर न्यूट्रल ≈ 0।', 'Swapping two phases reverses direction; balanced load → neutral ≈ 0.')];

  return (
    <SimFrame run={run} phases={phases} phase={phase} canNext={canNext} onNext={() => setPhase(phase + 1)} getHint={() => hints[phase]} onReset={reset}
      title={bi('थ्री-फ़ेज़ बेंच', 'Three-phase bench')}
      intro={bi('स्टार व डेल्टा के लाइन/फ़ेज़ संबंध की गणना करें, फिर असंतुलित लोड को संतुलित कर न्यूट्रल धारा शून्य करें।', 'Work out the line/phase relationships in star and delta, then balance an unbalanced load to null the neutral current.')}>
      {phase === 0 && <QSteps key={'a' + rk} qs={Q0} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD0(true)} />}
      {phase === 1 && (
        <div className="grid md:grid-cols-2 gap-4" data-testid="ph-bal">
          <div className="grid gap-3 content-start">
            <Slide id="ir" label={s('फ़ेज़ R धारा', 'Phase R current')} min={0} max={25} value={ir} onChange={setIr} unit=" A" disabled={lock1} />
            <Slide id="iy" label={s('फ़ेज़ Y धारा', 'Phase Y current')} min={0} max={25} value={iy} onChange={setIy} unit=" A" disabled={lock1} />
            <Slide id="ib" label={s('फ़ेज़ B धारा', 'Phase B current')} min={0} max={25} value={ib} onChange={setIb} unit=" A" disabled={lock1} />
          </div>
          <div className="grid gap-3 content-start">
            <div className="rounded-md border border-line bg-panel p-3 text-center">
              <div className="text-xs text-mute">{s('न्यूट्रल धारा', 'Neutral current')}</div>
              <div className={`readout text-3xl ${In <= 1.5 ? 'text-ok' : 'text-hot'}`} data-testid="neutral">{In.toFixed(1)} A</div>
            </div>
            <button className="btn btn-amber" onClick={lockBal} disabled={lock1} data-testid="lock-bal">{s('संतुलन लॉक करें', 'Lock balance')}</button>
            <p className="text-xs text-mute">{s('लक्ष्य: न्यूट्रल धारा ≤ 1.5 A। असंतुलन न्यूट्रल को गरम करता है।', 'Target: neutral current ≤ 1.5 A. Imbalance heats the neutral.')}</p>
          </div>
        </div>
      )}
      {phase === 2 && <QSteps key={'c' + rk} qs={Q2} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD2(true)} />}
    </SimFrame>
  );
}
