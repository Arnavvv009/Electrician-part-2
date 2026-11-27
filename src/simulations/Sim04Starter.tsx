import { useState } from 'react';
import { bi, type Bi } from '@/data/types';
import { useT } from '@/translations';
import { SimFrame } from '@/components/simkit/SimFrame';
import { useRun } from '@/components/simkit/useRun';
import { QSteps, MultiPick, type Q } from '@/components/simkit/QSteps';
import { Seq } from '@/components/simkit/Seq';

// control-circuit wiring order (hold-in latch with stop, overload, coil)
const WIRE: Bi[] = [
  bi('सप्लाई लाइन से ओवरलोड का NC संपर्क', 'From the supply line to the overload NC contact'),
  bi('ओवरलोड से स्टॉप बटन (NC)', 'Overload to the stop button (NC)'),
  bi('स्टॉप से स्टार्ट बटन (NO) — समानांतर में होल्ड-इन संपर्क', 'Stop to the start button (NO) — with the hold-in contact in parallel'),
  bi('स्टार्ट/होल्ड-इन से कॉन्टैक्टर कॉइल', 'Start/hold-in to the contactor coil'),
  bi('कॉइल से वापस न्यूट्रल/दूसरी लाइन', 'Coil back to neutral/the other line'),
];
const KIT: Bi[] = [
  bi('सही FLC रेटिंग का ओवरलोड रिले', 'Overload relay of the correct FLC rating'),
  bi('कॉन्टैक्टर (मुख्य + सहायक संपर्क)', 'Contactor (main + auxiliary contacts)'),
  bi('स्टार्ट (NO) व स्टॉप (NC) बटन', 'Start (NO) and stop (NC) buttons'),
  bi('ओवरलोड को बाईपास करने की तार', 'A link to bypass the overload'),
  bi('कॉइल रेटिंग से भिन्न वोल्टता की सप्लाई', 'A supply of the wrong voltage for the coil'),
];
const Q2: Q[] = [
  { q: bi('स्टार-डेल्टा स्टार्टिंग धारा DOL की लगभग?', 'Star-delta starting current is about this fraction of DOL?'),
    opts: [bi('बराबर', 'the same'), bi('आधी', 'half'), bi('एक-तिहाई', 'one third'), bi('दोगुनी', 'double')], ans: 2,
    ok: bi('स्टार में प्रति-वाइंडिंग वोल्टता 1/√3; धारा व टॉर्क ≈ 1/3।', 'Star per-winding voltage 1/√3; current and torque ≈ 1/3.'), bad: bi('स्टार में धारा व टॉर्क एक-तिहाई।', 'In star current and torque are one third.') },
  { q: bi('स्टॉप दबाने पर मोटर नहीं रुकी, कॉइल डी-एनर्जाइज़ है — कारण?', 'Stop pressed but motor keeps running, coil de-energized — cause?'),
    opts: [bi('कॉन्टैक्टर के मुख्य संपर्क वेल्ड हो गए', 'The contactor main contacts have welded'), bi('वोल्टता कम है', 'low voltage'), bi('ओवरलोड ऊँचा सेट', 'overload set high'), bi('PF कम है', 'low PF')], ans: 0,
    ok: bi('वेल्डेड संपर्क कॉइल बंद होने पर भी पावर जोड़े रखते हैं।', 'Welded contacts keep power connected even with the coil off.'), bad: bi('कॉइल बंद पर भी पावर = यांत्रिक वेल्डिंग।', 'Power with coil off = mechanical welding.') },
];

/** Unit 4 — motor starter bench: wire the control latch, pick the right kit, compare DOL vs star-delta. */
export default function Sim04Starter() {
  const { s } = useT();
  const run = useRun(4, 7);
  const [phase, setPhase] = useState(0);
  const [rk, setRk] = useState(0);
  const [wired, setWired] = useState(false);
  const [kit, setKit] = useState<number[]>([]);
  const [kitOk, setKitOk] = useState(false);
  const [d2, setD2] = useState(false);
  const tog = (i: number) => setKit((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]));

  const submitKit = () => {
    if (kitOk) return;
    const want = [0, 1, 2];
    const ok = want.every((i) => kit.includes(i)) && !kit.includes(3) && !kit.includes(4) && kit.length === 3;
    if (ok) { setKitOk(true); run.add(2, bi('सही किट — रेटेड ओवरलोड, कॉन्टैक्टर, सही बटन।', 'Correct kit — rated overload, contactor, correct buttons.')); }
    else run.miss(bi('किट सही नहीं: बाईपास-तार व ग़लत-वोल्टता सप्लाई नहीं चाहिए; तीन सही मदें चुनें।', 'Kit is wrong: no bypass link or wrong-voltage supply; choose the three correct items.'));
  };
  const reset = () => { run.reset(); setPhase(0); setWired(false); setKit([]); setKitOk(false); setD2(false); setRk((k) => k + 1); };
  const canNext = [wired, kitOk, d2][phase] ?? false;
  const phases = [bi('नियंत्रण लैच वायर करें', 'Wire the control latch'), bi('सही किट चुनें', 'Pick the right kit'), bi('DOL बनाम स्टार-डेल्टा', 'DOL vs star-delta')];
  const hints = [bi('लाइन → ओवरलोड NC → स्टॉप NC → स्टार्ट NO (होल्ड-इन समानांतर) → कॉइल → न्यूट्रल।', 'Line → overload NC → stop NC → start NO (hold-in parallel) → coil → neutral.'),
    bi('रेटेड ओवरलोड, कॉन्टैक्टर व सही बटन चाहिए; बाईपास व ग़लत वोल्टता कभी नहीं।', 'You need a rated overload, contactor and correct buttons; never a bypass or wrong voltage.'),
    bi('स्टार-डेल्टा धारा व टॉर्क ≈ 1/3; वेल्डेड संपर्क मोटर चालू रखते हैं।', 'Star-delta current/torque ≈ 1/3; welded contacts keep the motor on.')];

  return (
    <SimFrame run={run} phases={phases} phase={phase} canNext={canNext} onNext={() => setPhase(phase + 1)} getHint={() => hints[phase]} onReset={reset}
      title={bi('मोटर स्टार्टर बेंच', 'Motor-starter bench')}
      intro={bi('होल्ड-इन नियंत्रण सर्किट सही क्रम में जोड़ें, उपयुक्त किट चुनें और DOL बनाम स्टार-डेल्टा समझें।', 'Wire the hold-in control circuit in the right order, pick the right kit, and compare DOL with star-delta.')}>
      {phase === 0 && (
        <div className="grid gap-3" data-testid="ph-wire">
          <p className="text-sm text-mute">{s('नियंत्रण सर्किट को लाइन से कॉइल तक सही क्रम में दबाएँ।', 'Tap the control circuit from line to coil in the correct order.')}</p>
          <Seq items={WIRE} correct={[0, 1, 2, 3, 4]} locked={wired}
            onWrong={() => run.miss(bi('क्रम ग़लत — सुरक्षा (ओवरलोड) व स्टॉप पहले, फिर स्टार्ट/होल्ड-इन, फिर कॉइल।', 'Wrong order — protection (overload) and stop first, then start/hold-in, then coil.'))}
            onDone={() => { setWired(true); run.add(3, bi('सही लैच — होल्ड-इन संपर्क कॉइल को ऊर्जित रखता है।', 'Correct latch — the hold-in contact keeps the coil energized.')); }} />
        </div>
      )}
      {phase === 1 && (
        <div className="grid gap-3" data-testid="ph-kit">
          <p className="text-sm text-mute">{s('स्टार्टर के लिए सही मदें चुनें (तीन):', 'Choose the correct items for the starter (three):')}</p>
          <MultiPick items={KIT} sel={kit} onToggle={tog} locked={kitOk} />
          <div><button className="btn btn-amber" onClick={submitKit} disabled={kitOk || kit.length === 0} data-testid="submit-kit">{s('किट जमा करें', 'Submit kit')}</button></div>
        </div>
      )}
      {phase === 2 && <QSteps key={'c' + rk} qs={Q2} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD2(true)} />}
    </SimFrame>
  );
}
