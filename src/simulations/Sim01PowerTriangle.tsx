import { useState } from 'react';
import { bi } from '@/data/types';
import { useT } from '@/translations';
import { SimFrame } from '@/components/simkit/SimFrame';
import { useRun } from '@/components/simkit/useRun';
import { QSteps, type Q } from '@/components/simkit/QSteps';
import { Slide } from '@/components/simkit/Choices';

const V = 230, P_LOAD = 1840;            // fixed real power (W)
const Q0: Q[] = [
  { q: bi('230 V, 10 A, PF 0.8 — आभासी शक्ति S?', '230 V, 10 A, PF 0.8 — apparent power S?'),
    opts: [bi('1840 VA', '1840 VA'), bi('2300 VA', '2300 VA'), bi('1380 VA', '1380 VA'), bi('2875 VA', '2875 VA')], ans: 1,
    ok: bi('S = V × I = 2300 VA (PF से स्वतंत्र)।', 'S = V × I = 2300 VA (independent of PF).'), bad: bi('S = V × I, PF की ज़रूरत नहीं।', 'S = V × I; PF is not needed.') },
  { q: bi('उसी लोड की वास्तविक शक्ति P?', 'Real power P of that same load?'),
    opts: [bi('1840 W', '1840 W'), bi('2300 W', '2300 W'), bi('1380 W', '1380 W'), bi('460 W', '460 W')], ans: 0,
    ok: bi('P = S × PF = 2300 × 0.8 = 1840 W।', 'P = S × PF = 2300 × 0.8 = 1840 W.'), bad: bi('P = S × cos φ।', 'P = S × cos φ.') },
  { q: bi('और प्रतिघाती शक्ति Q (S² = P² + Q²)?', 'And the reactive power Q (S² = P² + Q²)?'),
    opts: [bi('920 VAR', '920 VAR'), bi('1380 VAR', '1380 VAR'), bi('1840 VAR', '1840 VAR'), bi('2300 VAR', '2300 VAR')], ans: 1,
    ok: bi('Q = √(2300² − 1840²) = 1380 VAR।', 'Q = √(2300² − 1840²) = 1380 VAR.'), bad: bi('Q = √(S² − P²)।', 'Q = √(S² − P²).') },
];
const Q2: Q[] = [
  { q: bi('समान वास्तविक शक्ति पर कम PF का क्या असर?', 'At the same real power, a lower PF means…'),
    opts: [bi('कम धारा', 'less current'), bi('अधिक धारा', 'more current'), bi('कोई असर नहीं', 'no change'), bi('कम वोल्टता', 'less voltage')], ans: 1,
    ok: bi('I = P/(V cos φ); कम cos φ → अधिक धारा।', 'I = P/(V cos φ); lower cos φ → more current.'), bad: bi('धारा PF के व्युत्क्रम पर निर्भर है।', 'Current depends inversely on PF.') },
  { q: bi('प्रतिघाती शक्ति की इकाई?', 'The unit of reactive power?'),
    opts: [bi('W', 'W'), bi('VA', 'VA'), bi('VAR', 'VAR'), bi('Ω', 'Ω')], ans: 2,
    ok: bi('प्रतिघाती शक्ति VAR में; P वाट, S VA।', 'Reactive power is in VAR; P in W, S in VA.'), bad: bi('P → W, S → VA, Q → VAR।', 'P → W, S → VA, Q → VAR.') },
];

/** Unit 1 — power triangle lab: compute P/Q/S, then see current rise as PF falls for the same work. */
export default function Sim01PowerTriangle() {
  const { s } = useT();
  const run = useRun(1, 7);
  const [phase, setPhase] = useState(0);
  const [rk, setRk] = useState(0);
  const [d0, setD0] = useState(false); const [d2, setD2] = useState(false);
  const [pf, setPf] = useState(0.6);
  const [lock1, setLock1] = useState(false);

  const I = P_LOAD / (V * pf);
  const S = V * I;
  const Qr = Math.sqrt(Math.max(0, S * S - P_LOAD * P_LOAD));
  const lockPf = () => {
    if (lock1) return;
    if (pf >= 0.9 && pf <= 0.99) { setLock1(true); run.add(2, bi('सही — उच्च PF पर समान कार्य के लिए धारा न्यूनतम।', 'Correct — at high PF the current for the same work is minimal.')); }
    else if (pf < 0.9) run.miss(bi(`PF अभी कम है — धारा ${I.toFixed(1)} A तक ऊँची है। PF बढ़ाएँ।`, `PF is still low — current is as high as ${I.toFixed(1)} A. Raise the PF.`));
    else run.miss(bi('यूनिटी के बहुत पास अति-सुधार का जोखिम; 0.90–0.99 में रखें।', 'Very near unity risks over-correction; keep it 0.90–0.99.'));
  };
  const reset = () => { run.reset(); setPhase(0); setD0(false); setD2(false); setPf(0.6); setLock1(false); setRk((k) => k + 1); };
  const canNext = [d0, lock1, d2][phase] ?? false;
  const phases = [bi('P, Q, S की गणना', 'Calculate P, Q, S'), bi('समान कार्य, बदलता PF', 'Same work, changing PF'), bi('निष्कर्ष', 'Conclusions')];
  const hints = [bi('S = V×I; P = S×PF; Q = √(S²−P²)।', 'S = V×I; P = S×PF; Q = √(S²−P²).'),
    bi(`वास्तविक शक्ति ${P_LOAD} W स्थिर है; PF 0.90–0.99 तक बढ़ाएँ ताकि धारा घटे, फिर लॉक करें।`, `Real power is fixed at ${P_LOAD} W; raise PF to 0.90–0.99 so current falls, then lock.`),
    bi('कम PF = अधिक धारा; Q की इकाई VAR।', 'Low PF = more current; Q is in VAR.')];
  // triangle geometry
  const sc = 0.09;
  const bx = 40, by = 150;

  return (
    <SimFrame run={run} phases={phases} phase={phase} canNext={canNext} onNext={() => setPhase(phase + 1)} getHint={() => hints[phase]} onReset={reset}
      title={bi('पावर-त्रिकोण लैब', 'Power-triangle lab')}
      intro={bi('P, Q व S की गणना करें, फिर देखें कि समान वास्तविक शक्ति के लिए पावर फ़ैक्टर घटते ही धारा कैसे बढ़ती है।', 'Calculate P, Q and S, then watch how current rises as power factor falls for the same real power.')}>
      {phase === 0 && <QSteps key={'a' + rk} qs={Q0} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD0(true)} />}
      {phase === 1 && (
        <div className="grid md:grid-cols-2 gap-4" data-testid="ph-pf">
          <svg viewBox="0 0 320 180" className="w-full rounded-md border border-line bg-bg" role="img" aria-label="power triangle">
            <line x1={bx} y1={by} x2={bx + P_LOAD * sc * 0.08} y2={by} stroke="rgb(var(--ok))" strokeWidth="3" />
            <line x1={bx + P_LOAD * sc * 0.08} y1={by} x2={bx + P_LOAD * sc * 0.08} y2={by - Qr * sc * 0.08} stroke="rgb(var(--amber))" strokeWidth="3" />
            <line x1={bx} y1={by} x2={bx + P_LOAD * sc * 0.08} y2={by - Qr * sc * 0.08} stroke="rgb(var(--cool))" strokeWidth="3" />
            <text x={bx + 60} y={by + 16} className="fill-ok" fontSize="11">P {Math.round(P_LOAD)} W</text>
            <text x={bx + P_LOAD * sc * 0.08 + 4} y={by - 30} className="fill-amber" fontSize="11">Q {Math.round(Qr)}</text>
            <text x={bx + 20} y={by - 44} className="fill-cool" fontSize="11">S {Math.round(S)} VA</text>
          </svg>
          <div className="grid gap-3 content-start">
            <Slide id="pf" label={s('पावर फ़ैक्टर (cos φ)', 'Power factor (cos φ)')} min={0.5} max={1} step={0.01} value={pf} onChange={setPf} disabled={lock1} />
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('खींची गई धारा', 'Current drawn')}</span><span className="readout text-cool" data-testid="current">{I.toFixed(1)} A</span></div>
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('आभासी शक्ति S', 'Apparent power S')}</span><span className="readout" data-testid="sva">{Math.round(S)} VA</span></div>
            <button className="btn btn-amber" onClick={lockPf} disabled={lock1} data-testid="lock-pf">{s('यह PF लॉक करें', 'Lock this PF')}</button>
            <p className="text-xs text-mute">{s('वास्तविक शक्ति स्थिर 1840 W — केवल PF व धारा बदलती है।', 'Real power fixed at 1840 W — only PF and current change.')}</p>
          </div>
        </div>
      )}
      {phase === 2 && <QSteps key={'c' + rk} qs={Q2} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD2(true)} />}
    </SimFrame>
  );
}
