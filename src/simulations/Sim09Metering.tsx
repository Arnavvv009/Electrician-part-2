import { useState } from 'react';
import { bi } from '@/data/types';
import { useT } from '@/translations';
import { SimFrame } from '@/components/simkit/SimFrame';
import { useRun } from '@/components/simkit/useRun';
import { QSteps, type Q } from '@/components/simkit/QSteps';
import { Slide } from '@/components/simkit/Choices';

const RATIO = 20;                 // 100/5 CT
const Q1: Q[] = [
  { q: bi('100/5 CT पर मीटर 3 A — वास्तविक प्राथमिक धारा?', '100/5 CT shows 3 A — actual primary current?'),
    opts: [bi('3 A', '3 A'), bi('15 A', '15 A'), bi('60 A', '60 A'), bi('100 A', '100 A')], ans: 2,
    ok: bi('अनुपात 20; 3 × 20 = 60 A।', 'Ratio 20; 3 × 20 = 60 A.'), bad: bi('प्राथमिक = सेकंडरी × अनुपात।', 'Primary = secondary × ratio.') },
  { q: bi('जीवित CT की सेकंडरी खुली छोड़ने पर?', 'Leaving a live CT secondary open causes…'),
    opts: [bi('कुछ नहीं', 'nothing'), bi('खतरनाक उच्च वोल्टता', 'dangerous high voltage'), bi('धारा शून्य', 'zero current'), bi('PF सुधार', 'PF correction')], ans: 1,
    ok: bi('कोर संतृप्त होकर घातक स्पाइक वोल्टता देता है।', 'The core saturates and gives lethal spike voltages.'), bad: bi('खुली CT = उच्च वोल्टता।', 'Open CT = high voltage.') },
  { q: bi('अरैखिक (VFD) लोड की सही धारा किस मीटर से?', 'Which meter reads non-linear (VFD) load current correctly?'),
    opts: [bi('औसत-पठन मीटर', 'an averaging meter'), bi('True-RMS मीटर', 'a True-RMS meter'), bi('मेगर', 'a megger'), bi('एनालॉग मीटर', 'an analogue meter')], ans: 1,
    ok: bi('विकृत तरंग का सही RMS केवल True-RMS देता है।', 'Only True-RMS gives the correct RMS of a distorted wave.'), bad: bi('विकृत तरंग → True-RMS।', 'Distorted wave → True-RMS.') },
];
const Q2: Q[] = [
  { q: bi('एनर्जी मीटर किसमें मापता है?', 'An energy meter measures in…'),
    opts: [bi('A', 'A'), bi('V', 'V'), bi('kWh', 'kWh'), bi('Ω', 'Ω')], ans: 2,
    ok: bi('ऊर्जा = शक्ति × समय, kWh में।', 'Energy = power × time, in kWh.'), bad: bi('मीटर यूनिट (kWh) गिनता है।', 'The meter counts units (kWh).') },
  { q: bi('दफ़्तर में फ़ेज़ संतुलित पर न्यूट्रल गरम — कारण?', 'Office phases balanced but neutral hot — cause?'),
    opts: [bi('तीसरी (ट्रिपलन) हार्मोनिक न्यूट्रल में जुड़ रही है', 'third (triplen) harmonics add in the neutral'), bi('वोल्टता कम', 'low voltage'), bi('PF बहुत ऊँचा', 'PF too high'), bi('आवृत्ति अधिक', 'frequency high')], ans: 0,
    ok: bi('ट्रिपलन हार्मोनिक तीनों फ़ेज़ से न्यूट्रल में जुड़ती हैं।', 'Triplen harmonics add in the neutral from all phases.'), bad: bi('इलेक्ट्रॉनिक लोड → ट्रिपलन हार्मोनिक।', 'Electronic loads → triplen harmonics.') },
];

/** Unit 9 — metering bench: read a CT, verify an energy meter by counting impulses, then power-quality. */
export default function Sim09Metering() {
  const { s } = useT();
  const run = useRun(9, 7);
  const [phase, setPhase] = useState(0);
  const [rk, setRk] = useState(0);
  const [sec, setSec] = useState(2.5);       // CT secondary reading (A)
  const [lock0, setLock0] = useState(false);
  const [d1, setD1] = useState(false); const [d2, setD2] = useState(false);
  const TARGET_PRIMARY = 80;                  // target actual load current

  const primary = sec * RATIO;
  const lockCt = () => {
    if (lock0) return;
    if (Math.abs(primary - TARGET_PRIMARY) <= 3) { setLock0(true); run.add(2, bi(`सही — सेकंडरी ${sec.toFixed(1)} A × ${RATIO} = ${Math.round(primary)} A प्राथमिक।`, `Correct — secondary ${sec.toFixed(1)} A × ${RATIO} = ${Math.round(primary)} A primary.`)); }
    else run.miss(bi(`प्राथमिक ${Math.round(primary)} A — लक्ष्य ${TARGET_PRIMARY} A के लिए सेकंडरी समायोजित करें (× अनुपात ${RATIO})।`, `Primary ${Math.round(primary)} A — adjust the secondary for the ${TARGET_PRIMARY} A target (× ratio ${RATIO}).`));
  };
  const reset = () => { run.reset(); setPhase(0); setSec(2.5); setLock0(false); setD1(false); setD2(false); setRk((k) => k + 1); };
  const canNext = [lock0, d1, d2][phase] ?? false;
  const phases = [bi('CT अनुपात लगाएँ', 'Apply the CT ratio'), bi('CT व मीटर', 'CT and meter'), bi('ऊर्जा व पावर क्वालिटी', 'Energy and power quality')];
  const hints = [bi(`वास्तविक धारा = सेकंडरी × ${RATIO}; लक्ष्य ${TARGET_PRIMARY} A के लिए सेकंडरी ${(TARGET_PRIMARY / RATIO).toFixed(1)} A।`, `Actual = secondary × ${RATIO}; for ${TARGET_PRIMARY} A the secondary is ${(TARGET_PRIMARY / RATIO).toFixed(1)} A.`),
    bi('प्राथमिक = सेकंडरी × अनुपात; CT सेकंडरी कभी खुली न छोड़ें।', 'Primary = secondary × ratio; never open a CT secondary.'),
    bi('मीटर kWh मापता है; ट्रिपलन हार्मोनिक न्यूट्रल गरम करती हैं।', 'The meter measures kWh; triplen harmonics heat the neutral.')];

  return (
    <SimFrame run={run} phases={phases} phase={phase} canNext={canNext} onNext={() => setPhase(phase + 1)} getHint={() => hints[phase]} onReset={reset}
      title={bi('मीटरिंग बेंच', 'Metering bench')}
      intro={bi('CT अनुपात से वास्तविक धारा निकालें, फिर CT-सुरक्षा, एनर्जी मीटर व पावर-क्वालिटी समझें।', 'Work out the actual current from a CT ratio, then CT safety, the energy meter and power quality.')}>
      {phase === 0 && (
        <div className="grid md:grid-cols-2 gap-4" data-testid="ph-ct">
          <div className="grid gap-3 content-start">
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">CT</span><span className="readout text-amber">100 / 5 A ({s('अनुपात', 'ratio')} {RATIO})</span></div>
            <Slide id="sec" label={s('CT सेकंडरी पठन', 'CT secondary reading')} min={0} max={5} step={0.1} value={sec} onChange={setSec} unit=" A" disabled={lock0} />
            <button className="btn btn-amber" onClick={lockCt} disabled={lock0} data-testid="lock-ct">{s('वास्तविक धारा लॉक करें', 'Lock the actual current')}</button>
            <p className="text-xs text-mute">{s('लक्ष्य वास्तविक लोड धारा', 'Target actual load current')}: {TARGET_PRIMARY} A</p>
          </div>
          <div className="rounded-md border border-line bg-panel p-3 text-center content-start">
            <div className="text-xs text-mute">{s('वास्तविक प्राथमिक धारा', 'Actual primary current')}</div>
            <div className={`readout text-3xl ${Math.abs(primary - TARGET_PRIMARY) <= 3 ? 'text-ok' : 'text-cool'}`} data-testid="primary">{Math.round(primary)} A</div>
          </div>
        </div>
      )}
      {phase === 1 && <QSteps key={'b' + rk} qs={Q1} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD1(true)} />}
      {phase === 2 && <QSteps key={'c' + rk} qs={Q2} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD2(true)} />}
    </SimFrame>
  );
}
