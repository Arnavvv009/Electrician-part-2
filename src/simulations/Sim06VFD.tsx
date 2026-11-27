import { useState } from 'react';
import { bi } from '@/data/types';
import { useT } from '@/translations';
import { SimFrame } from '@/components/simkit/SimFrame';
import { useRun } from '@/components/simkit/useRun';
import { QSteps, type Q } from '@/components/simkit/QSteps';
import { Slide } from '@/components/simkit/Choices';

const POLES = 4, SLIP = 0.04, VF = 8;          // 400 V / 50 Hz motor
const speedAt = (f: number) => (120 * f / POLES) * (1 - SLIP);
const voltAt = (f: number) => Math.min(400, VF * f);
const TARGET = 720;                             // rpm target (half speed, ~25 Hz)
const Q1: Q[] = [
  { q: bi('400 V/50 Hz मोटर का V/f अनुपात?', 'V/f ratio of a 400 V/50 Hz motor?'),
    opts: [bi('2 V/Hz', '2 V/Hz'), bi('8 V/Hz', '8 V/Hz'), bi('20 V/Hz', '20 V/Hz'), bi('50 V/Hz', '50 V/Hz')], ans: 1,
    ok: bi('400 ÷ 50 = 8 V/Hz।', '400 ÷ 50 = 8 V/Hz.'), bad: bi('V/f = रेटेड V ÷ रेटेड f।', 'V/f = rated V ÷ rated f.') },
  { q: bi('VFD गति किसे बदलकर नियंत्रित करता है?', 'A VFD controls speed by varying…'),
    opts: [bi('प्रतिरोध', 'resistance'), bi('आवृत्ति', 'frequency'), bi('पोल संख्या', 'pole count'), bi('पावर फ़ैक्टर', 'power factor')], ans: 1,
    ok: bi('गति ∝ आवृत्ति (Ns = 120f/P)।', 'Speed ∝ frequency (Ns = 120f/P).'), bad: bi('आवृत्ति गति तय करती है।', 'Frequency sets speed.') },
  { q: bi('केवल आवृत्ति घटाने (V स्थिर) पर मोटर क्यों गरम?', 'Why does dropping only frequency (V fixed) overheat it?'),
    opts: [bi('फ़्लक्स बढ़कर संतृप्त', 'flux rises and saturates'), bi('धारा शून्य', 'current goes to zero'), bi('PF सुधरता', 'PF improves'), bi('आवृत्ति अधिक', 'frequency too high')], ans: 0,
    ok: bi('फ़्लक्स ∝ V/f; V/f बढ़ने पर संतृप्ति व ऊष्मा।', 'Flux ∝ V/f; higher V/f saturates and overheats.'), bad: bi('V/f बढ़ना = अधिक फ़्लक्स।', 'Higher V/f = more flux.') },
];
const Q2: Q[] = [
  { q: bi('पंखे की गति आधी करने पर शक्ति लगभग?', 'Halving a fan’s speed changes power to about?'),
    opts: [bi('आधी', 'half'), bi('एक-चौथाई', 'a quarter'), bi('एक-आठवाँ', 'one eighth'), bi('वही', 'unchanged')], ans: 2,
    ok: bi('P ∝ गति³; (1/2)³ = 1/8।', 'P ∝ speed³; (1/2)³ = 1/8.'), bad: bi('पंखे पर घन-नियम लागू।', 'The cube law applies to fans.') },
  { q: bi('VFD बंद करने के तुरंत बाद मुख्य ख़तरा?', 'Main hazard just after switching a VFD off?'),
    opts: [bi('DC बस कैपेसिटर में संचित चार्ज', 'stored charge in the DC bus capacitor'), bi('उच्च आवृत्ति', 'high frequency'), bi('कम वोल्टता', 'low voltage'), bi('PF गिरना', 'falling PF')], ans: 0,
    ok: bi('DC बस कैपेसिटर खतरनाक चार्ज रखता है; निर्धारित समय प्रतीक्षा करें।', 'The DC bus capacitor holds a dangerous charge; wait the stated time.'), bad: bi('कैपेसिटर चार्ज रोके रखता है।', 'The capacitor retains charge.') },
];

/** Unit 6 — VFD bench: set frequency to hit a target speed while V/f stays constant, then the theory. */
export default function Sim06VFD() {
  const { s } = useT();
  const run = useRun(6, 7);
  const [phase, setPhase] = useState(0);
  const [rk, setRk] = useState(0);
  const [f, setF] = useState(50);
  const [lock0, setLock0] = useState(false);
  const [d1, setD1] = useState(false); const [d2, setD2] = useState(false);

  const n = speedAt(f), v = voltAt(f), vf = f > 0 ? v / f : 0;
  const lockF = () => {
    if (lock0) return;
    if (Math.abs(n - TARGET) <= 20) { setLock0(true); run.add(2, bi(`सही — ${f.toFixed(0)} Hz पर गति ≈ ${Math.round(n)} rpm, V/f स्थिर।`, `Correct — ${f.toFixed(0)} Hz gives ≈ ${Math.round(n)} rpm, V/f constant.`)); }
    else run.miss(bi(`गति अभी ${Math.round(n)} rpm — लक्ष्य ≈ ${TARGET} rpm के लिए आवृत्ति समायोजित करें।`, `Speed is ${Math.round(n)} rpm — adjust frequency for the ≈ ${TARGET} rpm target.`));
  };
  const reset = () => { run.reset(); setPhase(0); setF(50); setLock0(false); setD1(false); setD2(false); setRk((k) => k + 1); };
  const canNext = [lock0, d1, d2][phase] ?? false;
  const phases = [bi('लक्ष्य गति सेट करें', 'Set the target speed'), bi('V/f सिद्धांत', 'V/f theory'), bi('ऊर्जा व सुरक्षा', 'Energy and safety')];
  const hints = [bi(`आधी गति (≈ ${TARGET} rpm) के लिए लगभग 25 Hz; देखें V भी अनुपात में घटती है (8 V/Hz)।`, `About 25 Hz for half speed (≈ ${TARGET} rpm); note V falls in proportion (8 V/Hz).`),
    bi('V/f = 8; गति ∝ f; केवल f घटाने पर फ़्लक्स संतृप्त।', 'V/f = 8; speed ∝ f; dropping only f saturates flux.'),
    bi('पंखे पर P ∝ गति³; DC बस कैपेसिटर चार्ज रखता है।', 'Fan P ∝ speed³; the DC bus capacitor holds charge.')];

  return (
    <SimFrame run={run} phases={phases} phase={phase} canNext={canNext} onNext={() => setPhase(phase + 1)} getHint={() => hints[phase]} onReset={reset}
      title={bi('VFD बेंच', 'VFD bench')}
      intro={bi('आवृत्ति बदलकर मोटर को लक्ष्य गति पर लाएँ और देखें कि V/f स्थिर रहता है; फिर V/f सिद्धांत व ऊर्जा-बचत।', 'Change frequency to bring the motor to a target speed while V/f stays constant; then the V/f theory and energy saving.')}>
      {phase === 0 && (
        <div className="grid md:grid-cols-2 gap-4" data-testid="ph-f">
          <div className="grid gap-3 content-start">
            <Slide id="freq" label={s('आउटपुट आवृत्ति', 'Output frequency')} min={0} max={50} step={1} value={f} onChange={setF} unit=" Hz" disabled={lock0} />
            <button className="btn btn-amber" onClick={lockF} disabled={lock0} data-testid="lock-f">{s('यह गति लॉक करें', 'Lock this speed')}</button>
            <p className="text-xs text-mute">{s('लक्ष्य: लगभग', 'Target: about')} {TARGET} rpm</p>
          </div>
          <div className="grid gap-2 content-start">
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('मोटर गति', 'Motor speed')}</span><span className={`readout ${Math.abs(n - TARGET) <= 20 ? 'text-ok' : 'text-cool'}`} data-testid="vfd-speed">{Math.round(n)} rpm</span></div>
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('आउटपुट वोल्टता', 'Output voltage')}</span><span className="readout" data-testid="vfd-volt">{Math.round(v)} V</span></div>
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">V/f</span><span className="readout text-amber" data-testid="vfd-vf">{vf.toFixed(1)} V/Hz</span></div>
          </div>
        </div>
      )}
      {phase === 1 && <QSteps key={'b' + rk} qs={Q1} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD1(true)} />}
      {phase === 2 && <QSteps key={'c' + rk} qs={Q2} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD2(true)} />}
    </SimFrame>
  );
}
