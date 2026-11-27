import { useState } from 'react';
import { bi } from '@/data/types';
import { useT } from '@/translations';
import { SimFrame } from '@/components/simkit/SimFrame';
import { useRun } from '@/components/simkit/useRun';
import { QSteps, type Q } from '@/components/simkit/QSteps';
import { Slide } from '@/components/simkit/Choices';

const DOWN = 32;                  // downstream MCB rating (A), curve C
const Q1: Q[] = [
  { q: bi('उच्च-इनरश बड़ी मोटर/ट्रांसफ़ॉर्मर के लिए कौन-सा MCB वक्र?', 'Which MCB curve for high-inrush motors/transformers?'),
    opts: [bi('वक्र B', 'Curve B'), bi('वक्र C', 'Curve C'), bi('वक्र D', 'Curve D'), bi('कोई भी', 'any')], ans: 2,
    ok: bi('D वक्र 10–20×In पर ट्रिप; इनरश सहन करता है।', 'Curve D trips at 10–20×In; tolerates inrush.'), bad: bi('उच्च इनरश = उच्च वक्र (D)।', 'High inrush = high curve (D).') },
  { q: bi('ब्रेकिंग क्षमता किससे अधिक होनी चाहिए?', 'Breaking capacity must exceed…'),
    opts: [bi('रेटेड धारा In', 'rated current In'), bi('संभावित फ़ॉल्ट धारा', 'prospective fault current'), bi('लोड धारा', 'load current'), bi('वोल्टता', 'voltage')], ans: 1,
    ok: bi('उपकरण संभावित फ़ॉल्ट धारा सुरक्षित रूप से काटे।', 'The device must safely clear the prospective fault current.'), bad: bi('kA रेटिंग ≥ फ़ॉल्ट धारा।', 'kA rating ≥ fault current.') },
  { q: bi('32 A वक्र C MCB का चुंबकीय ट्रिप परास?', 'Magnetic trip range of a 32 A curve-C MCB?'),
    opts: [bi('96–160 A', '96–160 A'), bi('160–320 A', '160–320 A'), bi('320–640 A', '320–640 A'), bi('32–64 A', '32–64 A')], ans: 1,
    ok: bi('C वक्र 5–10×In; 160–320 A।', 'Curve C is 5–10×In; 160–320 A.'), bad: bi('C = 5–10 × In।', 'C = 5–10 × In.') },
];
const Q2: Q[] = [
  { q: bi('डिस्क्रिमिनेशन का अर्थ?', 'Discrimination means…'),
    opts: [bi('पूरा बोर्ड ट्रिप हो', 'the whole board trips'), bi('केवल दोष के पास वाला ट्रिप हो', 'only the device nearest the fault trips'), bi('कोई ट्रिप न हो', 'no device trips'), bi('सब फ़्यूज़ उड़ें', 'all fuses blow')], ans: 1,
    ok: bi('चयनात्मकता: केवल downstream ट्रिप, सप्लाई बनी रहे।', 'Selectivity: only downstream trips, supply stays on.'), bad: bi('केवल downstream ट्रिप हो।', 'Only downstream should trip.') },
  { q: bi('फ़ॉल्ट धारा 9 kA, पर MCB 6 kA — ख़तरा?', 'Fault current 9 kA but MCB 6 kA — the danger?'),
    opts: [bi('दोष पर MCB फट सकता है (आर्क-फ़्लैश)', 'the MCB can rupture on a fault (arc flash)'), bi('कभी ट्रिप नहीं करेगा', 'it will never trip'), bi('लोड धीमा चलेगा', 'the load runs slowly'), bi('वोल्टता गिरेगी', 'voltage falls')], ans: 0,
    ok: bi('ब्रेकिंग क्षमता कम; 10 kA+ उपकरण चाहिए।', 'Breaking capacity too low; use 10 kA+ devices.'), bad: bi('kA < फ़ॉल्ट धारा = खतरनाक।', 'kA < fault current = dangerous.') },
];

/** Unit 7 — discrimination bench: size the upstream device so it coordinates with a 32 A downstream MCB. */
export default function Sim07Discrimination() {
  const { s } = useT();
  const run = useRun(7, 7);
  const [phase, setPhase] = useState(0);
  const [rk, setRk] = useState(0);
  const [up, setUp] = useState(40);
  const [lock0, setLock0] = useState(false);
  const [d1, setD1] = useState(false); const [d2, setD2] = useState(false);

  const ratio = up / DOWN;
  const discriminates = ratio >= 1.6 && up <= 125;
  const lockUp = () => {
    if (lock0) return;
    if (discriminates) { setLock0(true); run.add(2, bi(`सही — upstream ${up} A, अनुपात ${ratio.toFixed(1)}:1; केवल downstream ट्रिप करेगा।`, `Correct — upstream ${up} A, ratio ${ratio.toFixed(1)}:1; only downstream will trip.`)); }
    else if (ratio < 1.6) run.miss(bi('अनुपात बहुत कम — दोष पर दोनों ट्रिप हो सकते हैं। upstream रेटिंग बढ़ाएँ।', 'Ratio too low — both may trip on a fault. Raise the upstream rating.'));
    else run.miss(bi('upstream बहुत बड़ा — केबल असुरक्षित। छोटा रखें (अनुपात 1.6–3:1)।', 'Upstream too large — cable unprotected. Keep it smaller (ratio 1.6–3:1).'));
  };
  const reset = () => { run.reset(); setPhase(0); setUp(40); setLock0(false); setD1(false); setD2(false); setRk((k) => k + 1); };
  const canNext = [lock0, d1, d2][phase] ?? false;
  const phases = [bi('चयनात्मकता सेट करें', 'Set up selectivity'), bi('वक्र व रेटिंग', 'Curves and ratings'), bi('निदान', 'Diagnosis')];
  const hints = [bi('upstream रेटिंग downstream (32 A) से लगभग 1.6–3 गुना रखें ताकि वक्र न काटें।', 'Keep the upstream rating about 1.6–3× the downstream (32 A) so curves do not cross.'),
    bi('इनरश = वक्र D; ब्रेकिंग क्षमता ≥ फ़ॉल्ट धारा; C = 5–10×In।', 'Inrush = curve D; breaking capacity ≥ fault current; C = 5–10×In.'),
    bi('डिस्क्रिमिनेशन: केवल downstream ट्रिप; गलत kA खतरनाक।', 'Discrimination: only downstream trips; wrong kA is dangerous.')];
  // schematic L-shaped curves: thermal (slope) then magnetic (vertical) at kmag*In
  const X = (i: number) => 20 + Math.log10(i / 10) * 95;
  const Y = (tms: number) => 20 + (2 - Math.log10(tms)) * 42;
  const curve = (In: number, col: string, tid: string) => {
    const knee = 10 * In; // curve C magnetic
    const pts = `${X(In)},${Y(1000)} ${X(In * 1.3)},${Y(100)} ${X(In * 3)},${Y(8)} ${X(knee)},${Y(0.4)} ${X(knee)},${Y(0.01)}`;
    return <polyline points={pts} fill="none" stroke={col} strokeWidth="2.5" data-testid={tid} />;
  };

  return (
    <SimFrame run={run} phases={phases} phase={phase} canNext={canNext} onNext={() => setPhase(phase + 1)} getHint={() => hints[phase]} onReset={reset}
      title={bi('डिस्क्रिमिनेशन बेंच', 'Discrimination bench')}
      intro={bi('upstream उपकरण की रेटिंग ऐसी चुनें कि वह 32 A downstream MCB से समन्वय करे (केवल downstream ट्रिप हो); फिर वक्र व सुरक्षा।', 'Size the upstream device to coordinate with a 32 A downstream MCB (only downstream trips); then curves and protection.')}>
      {phase === 0 && (
        <div className="grid md:grid-cols-2 gap-4" data-testid="ph-disc">
          <svg viewBox="0 0 240 190" className="w-full rounded-md border border-line bg-bg" role="img" aria-label="trip curves">
            {curve(DOWN, 'rgb(var(--amber))', 'curve-down')}
            {curve(up, 'rgb(var(--cool))', 'curve-up')}
            <text x="40" y="184" fontSize="8" className="fill-mute">{s('धारा →', 'current →')}</text>
            <text x="22" y="30" fontSize="8" className="fill-mute">{s('समय', 'time')}</text>
            <text x={X(DOWN)} y={Y(1000) + 10} fontSize="8" className="fill-amber">32A</text>
          </svg>
          <div className="grid gap-3 content-start">
            <Slide id="up" label={s('upstream (मुख्य) रेटिंग', 'Upstream (main) rating')} min={32} max={160} step={2} value={up} onChange={setUp} unit=" A" disabled={lock0} />
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('रेटिंग अनुपात', 'Rating ratio')}</span><span className="readout" data-testid="ratio">{ratio.toFixed(1)} : 1</span></div>
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('समन्वय', 'Coordination')}</span><span className={`readout ${discriminates ? 'text-ok' : 'text-hot'}`} data-testid="disc">{discriminates ? s('ठीक', 'OK') : s('विफल', 'fails')}</span></div>
            <button className="btn btn-amber" onClick={lockUp} disabled={lock0} data-testid="lock-up">{s('समन्वय लॉक करें', 'Lock coordination')}</button>
          </div>
        </div>
      )}
      {phase === 1 && <QSteps key={'b' + rk} qs={Q1} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD1(true)} />}
      {phase === 2 && <QSteps key={'c' + rk} qs={Q2} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD2(true)} />}
    </SimFrame>
  );
}
