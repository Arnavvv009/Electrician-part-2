import { useState } from 'react';
import { bi } from '@/data/types';
import { useT } from '@/translations';
import { SimFrame } from '@/components/simkit/SimFrame';
import { useRun } from '@/components/simkit/useRun';
import { QSteps, type Q } from '@/components/simkit/QSteps';
import { Slide } from '@/components/simkit/Choices';

const NS = 1500;                                   // 4-pole, 50 Hz
// torque (per-unit of full-load) vs speed (rpm). Peaks ~1200 rpm (pull-out), FL at 1440.
const torque = (n: number) => {
  const s = (NS - n) / NS;
  if (s <= 0) return 0;
  // simple double-cage-ish shape, pull-out ~2.4 pu near s=0.2
  const sMax = 0.2;
  return (2.4 * 2) / (s / sMax + sMax / s);
};
const Q0: Q[] = [
  { q: bi('4-पोल मोटर 1440 rpm पर — स्लिप?', '4-pole motor at 1440 rpm — slip?'),
    opts: [bi('2 %', '2 %'), bi('4 %', '4 %'), bi('6 %', '6 %'), bi('8 %', '8 %')], ans: 1,
    ok: bi('(1500 − 1440)/1500 = 4%।', '(1500 − 1440)/1500 = 4%.'), bad: bi('s = (Ns − Nr)/Ns।', 's = (Ns − Nr)/Ns.') },
  { q: bi('6-पोल मोटर की 50 Hz पर समकालिक गति?', 'Synchronous speed of a 6-pole motor at 50 Hz?'),
    opts: [bi('3000 rpm', '3000 rpm'), bi('1500 rpm', '1500 rpm'), bi('1000 rpm', '1000 rpm'), bi('750 rpm', '750 rpm')], ans: 2,
    ok: bi('Ns = 120 × 50 / 6 = 1000 rpm।', 'Ns = 120 × 50 / 6 = 1000 rpm.'), bad: bi('Ns = 120f/P।', 'Ns = 120f/P.') },
  { q: bi('7.5 kW, 400 V, cos φ 0.85, η 0.9 — पूर्ण-लोड धारा?', '7.5 kW, 400 V, cos φ 0.85, η 0.9 — full-load current?'),
    opts: [bi('≈ 14 A', '≈ 14 A'), bi('≈ 8 A', '≈ 8 A'), bi('≈ 25 A', '≈ 25 A'), bi('≈ 45 A', '≈ 45 A')], ans: 0,
    ok: bi('IL = 7500/(√3 × 400 × 0.85 × 0.9) ≈ 14 A।', 'IL = 7500/(√3 × 400 × 0.85 × 0.9) ≈ 14 A.'), bad: bi('IL = Pout/(√3 VL cos φ η)।', 'IL = Pout/(√3 VL cos φ η).') },
];
const Q2: Q[] = [
  { q: bi('पुल-आउट टॉर्क से आगे लोड बढ़ाने पर मोटर…', 'Loading beyond pull-out torque makes the motor…'),
    opts: [bi('तेज़ घूमती है', 'speed up'), bi('रुक (stall) जाती है', 'stall'), bi('दक्षता बढ़ाती है', 'gain efficiency'), bi('दिशा बदलती है', 'reverse')], ans: 1,
    ok: bi('पुल-आउट अधिकतम टॉर्क है; अधिक लोड पर मोटर रुक जाती है।', 'Pull-out is the max torque; more load stalls it.'), bad: bi('पुल-आउट के बाद टॉर्क घटता है।', 'Torque falls past pull-out.') },
  { q: bi('स्लिप शून्य होने पर रोटर टॉर्क?', 'At zero slip, rotor torque is?'),
    opts: [bi('अधिकतम', 'maximum'), bi('शून्य', 'zero'), bi('पूर्ण-लोड', 'full-load'), bi('अनंत', 'infinite')], ans: 1,
    ok: bi('स्लिप के बिना रोटर में धारा नहीं, टॉर्क शून्य।', 'No slip, no rotor current, zero torque.'), bad: bi('टॉर्क स्लिप से बनता है।', 'Torque needs slip.') },
];

/** Unit 3 — motor torque-speed bench: read the curve and find the full-load operating point by setting load. */
export default function Sim03MotorCurve() {
  const { s } = useT();
  const run = useRun(3, 7);
  const [phase, setPhase] = useState(0);
  const [rk, setRk] = useState(0);
  const [d0, setD0] = useState(false); const [d2, setD2] = useState(false);
  const [load, setLoad] = useState(0.4);           // load torque in pu
  const [lock1, setLock1] = useState(false);

  // operating point: lowest-slip speed where torque = load (on the stable branch n>1200)
  const opSpeed = (() => {
    for (let n = NS - 1; n > 1180; n -= 1) if (torque(n) >= load) return n;
    return 1180;
  })();
  const slip = ((NS - opSpeed) / NS) * 100;
  const stalled = load > 2.4;
  const lockOp = () => {
    if (lock1) return;
    if (stalled) { run.miss(bi('लोड पुल-आउट (2.4 pu) से अधिक — मोटर रुक जाएगी। लोड घटाएँ।', 'Load exceeds pull-out (2.4 pu) — the motor stalls. Reduce load.')); return; }
    if (load >= 0.9 && load <= 1.1) { setLock1(true); run.add(2, bi(`सही पूर्ण-लोड बिंदु: गति ≈ ${Math.round(opSpeed)} rpm, स्लिप ≈ ${slip.toFixed(1)}%।`, `Correct full-load point: speed ≈ ${Math.round(opSpeed)} rpm, slip ≈ ${slip.toFixed(1)}%.`)); }
    else run.miss(bi('पूर्ण-लोड (1.0 pu) पर सेट करें — वहीं नेमप्लेट गति व स्लिप मिलते हैं।', 'Set to full-load (1.0 pu) — that is where nameplate speed and slip occur.'));
  };
  const reset = () => { run.reset(); setPhase(0); setD0(false); setD2(false); setLoad(0.4); setLock1(false); setRk((k) => k + 1); };
  const canNext = [d0, lock1, d2][phase] ?? false;
  const phases = [bi('गति व स्लिप गणित', 'Speed and slip maths'), bi('टॉर्क-गति वक्र', 'Torque-speed curve'), bi('निदान', 'Diagnosis')];
  const hints = [bi('Ns = 120f/P; s = (Ns−Nr)/Ns; FLC = Pout/(√3 VL cos φ η)।', 'Ns = 120f/P; s = (Ns−Nr)/Ns; FLC = Pout/(√3 VL cos φ η).'),
    bi('लोड को पूर्ण-लोड (1.0 pu) पर रखें; पुल-आउट 2.4 pu से ऊपर मोटर रुकती है।', 'Set load to full-load (1.0 pu); above pull-out 2.4 pu the motor stalls.'),
    bi('पुल-आउट के आगे मोटर रुकती है; शून्य स्लिप पर टॉर्क शून्य।', 'Beyond pull-out the motor stalls; zero slip = zero torque.')];
  const X = (n: number) => 20 + (n / 1500) * 280, Y = (tq: number) => 150 - (tq / 2.8) * 130;
  const pts = Array.from({ length: 60 }, (_, i) => 1500 - (i / 59) * 320).map((n) => `${X(n)},${Y(torque(n))}`).join(' ');

  return (
    <SimFrame run={run} phases={phases} phase={phase} canNext={canNext} onNext={() => setPhase(phase + 1)} getHint={() => hints[phase]} onReset={reset}
      title={bi('मोटर टॉर्क-गति बेंच', 'Motor torque-speed bench')}
      intro={bi('गति, स्लिप व पूर्ण-लोड धारा की गणना करें, फिर टॉर्क-गति वक्र पर पूर्ण-लोड बिंदु खोजें।', 'Calculate speed, slip and full-load current, then find the full-load point on the torque-speed curve.')}>
      {phase === 0 && <QSteps key={'a' + rk} qs={Q0} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD0(true)} />}
      {phase === 1 && (
        <div className="grid md:grid-cols-2 gap-4" data-testid="ph-curve">
          <svg viewBox="0 0 320 170" className="w-full rounded-md border border-line bg-bg" role="img" aria-label="torque-speed curve">
            <line x1="20" y1="150" x2="300" y2="150" stroke="rgb(var(--line))" /><line x1="20" y1="20" x2="20" y2="150" stroke="rgb(var(--line))" />
            <polyline points={pts} fill="none" stroke="rgb(var(--cool))" strokeWidth="2.5" />
            <line x1="20" x2="300" y1={Y(load)} y2={Y(load)} stroke="rgb(var(--amber))" strokeDasharray="5 3" />
            {!stalled && <circle cx={X(opSpeed)} cy={Y(load)} r="5" fill="rgb(var(--hot))" data-testid="op-dot" />}
            <text x="150" y="165" textAnchor="middle" fontSize="9" className="fill-mute">{s('गति (rpm) →', 'Speed (rpm) →')}</text>
            <text x="26" y="30" fontSize="9" className="fill-mute">{s('टॉर्क (pu)', 'Torque (pu)')}</text>
          </svg>
          <div className="grid gap-3 content-start">
            <Slide id="load" label={s('लोड टॉर्क', 'Load torque')} min={0.2} max={2.8} step={0.1} value={load} onChange={setLoad} unit=" pu" disabled={lock1} />
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('चालन गति', 'Running speed')}</span><span className="readout text-cool" data-testid="op-speed">{stalled ? s('रुकी', 'stalled') : `${Math.round(opSpeed)} rpm`}</span></div>
            <div className="rounded-md border border-line bg-panel p-2 text-sm flex justify-between"><span className="text-mute">{s('स्लिप', 'Slip')}</span><span className="readout" data-testid="op-slip">{stalled ? '—' : `${slip.toFixed(1)} %`}</span></div>
            <button className="btn btn-amber" onClick={lockOp} disabled={lock1} data-testid="lock-op">{s('पूर्ण-लोड बिंदु लॉक करें', 'Lock the full-load point')}</button>
          </div>
        </div>
      )}
      {phase === 2 && <QSteps key={'c' + rk} qs={Q2} onRight={(t) => run.add(1, t)} onWrong={(t) => run.miss(t)} onDone={() => setD2(true)} />}
    </SimFrame>
  );
}
