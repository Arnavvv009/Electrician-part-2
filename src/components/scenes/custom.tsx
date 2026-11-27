import type { ReactNode } from 'react';
import { useT } from '@/translations';

const INK = 'rgb(var(--ink))', MUTE = 'rgb(var(--mute))', LINE = 'rgb(var(--line))', COOL = 'rgb(var(--cool))', AMBER = 'rgb(var(--amber))', HOT = 'rgb(var(--hot))', OK = 'rgb(var(--ok))', PANEL = 'rgb(var(--panel))';

function Frame({ children, label, h = 270 }: { children: ReactNode; label: string; h?: number }) {
  return <svg viewBox={`0 0 640 ${h}`} className="w-full h-auto" role="img" aria-label={label} data-testid="custom-scene">{children}</svg>;
}
const T = ({ x, y, children, c = INK, size = 13, anchor = 'start', w = 600 }: { x: number; y: number; children: ReactNode; c?: string; size?: number; anchor?: 'start' | 'middle' | 'end'; w?: number }) =>
  <text x={x} y={y} fontSize={size} fill={c} textAnchor={anchor} fontWeight={w}>{children}</text>;
const Draw = ({ d, c, len = 900, dur = 2.2, wd = 3 }: { d: string; c: string; len?: number; dur?: number; wd?: number }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={wd} strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len}>
    <animate attributeName="stroke-dashoffset" from={len} to="0" dur={`${dur}s`} fill="freeze" />
  </path>
);
const Pulse = ({ children }: { children: ReactNode }) => <g><animate attributeName="opacity" values="1;.45;1" dur="1.4s" repeatCount="indefinite" />{children}</g>;
/** sine path over [x0,x1], vertical centre cy, amplitude a, phase deg, cycles */
function sine(x0: number, x1: number, cy: number, a: number, phaseDeg = 0, cycles = 2) {
  const n = 80, ph = (phaseDeg * Math.PI) / 180; let d = '';
  for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; const y = cy - a * Math.sin((cycles * 2 * Math.PI * i) / n + ph); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1) + ' '; }
  return d;
}

/* ---------------- Unit 2 — three-phase ---------------- */
export function Scene02({ step }: { step: number }) {
  const { s } = useT();
  return (
    <Frame label="three-phase scene">
      {step === 0 && <g key="s0">
        <T x={20} y={28} size={15}>{s('तीन तरंगें, 120° अलग', 'Three waves, 120° apart')}</T>
        <line x1="30" y1="150" x2="610" y2="150" stroke={LINE} />
        <Draw d={sine(30, 610, 150, 55, 0)} c={HOT} len={1400} dur={2.4} wd={2.5} />
        <Draw d={sine(30, 610, 150, 55, -120)} c={AMBER} len={1400} dur={2.4} wd={2.5} />
        <Draw d={sine(30, 610, 150, 55, 120)} c={COOL} len={1400} dur={2.4} wd={2.5} />
        <T x={30} y={240} c={HOT} size={12}>R</T><T x={70} y={240} c={AMBER} size={12}>Y</T><T x={110} y={240} c={COOL} size={12}>B</T>
        <T x={300} y={240} c={MUTE} size={12} anchor="middle">{s('मिलकर घूमता चुंबकीय क्षेत्र बनाती हैं', 'together they make a rotating field')}</T>
      </g>}
      {step === 1 && <g key="s1">
        <T x={20} y={28} size={15}>{s('स्टार (Y): VL = √3 × Vph', 'Star (Y): VL = √3 × Vph')}</T>
        <g strokeWidth="4" fill="none">
          <line x1="320" y1="150" x2="320" y2="80" stroke={HOT} /><line x1="320" y1="150" x2="250" y2="200" stroke={AMBER} /><line x1="320" y1="150" x2="390" y2="200" stroke={COOL} />
        </g>
        <circle cx="320" cy="150" r="7" fill={INK} /><T x={332} y={170} c={MUTE} size={11}>N</T>
        <T x={320} y={66} c={HOT} size={12} anchor="middle">R</T><T x={238} y={214} c={AMBER} size={12}>Y</T><T x={398} y={214} c={COOL} size={12}>B</T>
        <T x={430} y={120} c={INK} size={14}>400 V = √3 × 230 V</T>
        <T x={430} y={150} c={MUTE} size={12}>{s('लाइन धारा = फ़ेज़ धारा', 'line current = phase current')}</T>
        <T x={430} y={176} c={MUTE} size={12}>{s('न्यूट्रल से 230 V भी मिलता है', 'neutral also gives 230 V')}</T>
      </g>}
      {step === 2 && <g key="s2">
        <T x={20} y={28} size={15}>{s('डेल्टा (Δ): IL = √3 × Iph', 'Delta (Δ): IL = √3 × Iph')}</T>
        <polygon points="320,80 250,200 390,200" fill="none" stroke={COOL} strokeWidth="4" />
        <T x={320} y={72} c={HOT} size={12} anchor="middle">R</T><T x={238} y={214} c={AMBER} size={12}>Y</T><T x={398} y={214} c={COOL} size={12}>B</T>
        <T x={430} y={120} c={INK} size={14}>{s('लाइन V = फ़ेज़ V', 'line V = phase V')}</T>
        <T x={430} y={150} c={MUTE} size={12}>{s('लाइन धारा = √3 × फ़ेज़ धारा', 'line current = √3 × phase current')}</T>
        <T x={430} y={176} c={MUTE} size={12}>{s('कोई न्यूट्रल नहीं', 'no neutral')}</T>
      </g>}
      {step === 3 && <g key="s3">
        <T x={20} y={28} size={15}>{s('संतुलित लोड → न्यूट्रल धारा ≈ 0', 'Balanced load → neutral current ≈ 0')}</T>
        <g transform="translate(180 150)" strokeWidth="4" fill="none">
          <line x1="0" y1="0" x2="0" y2="-70" stroke={HOT} /><line x1="0" y1="0" x2="-61" y2="35" stroke={AMBER} /><line x1="0" y1="0" x2="61" y2="35" stroke={COOL} />
          <circle r="4" fill={INK} />
        </g>
        <T x={180} y={236} c={MUTE} size={12} anchor="middle">{s('तीन बराबर धाराएँ 120° पर — वेक्टर योग शून्य', 'three equal currents at 120° — vector sum zero')}</T>
        <g transform="translate(470 150)">
          <circle r="60" fill="none" stroke={LINE} /><Pulse><circle r="6" fill={OK} /></Pulse>
          <T x={0} y={-74} c={OK} size={13} anchor="middle">In ≈ 0</T>
        </g>
        <T x={470} y={236} c={MUTE} size={11} anchor="middle">{s('असंतुलन न्यूट्रल को गरम करता है', 'imbalance heats the neutral')}</T>
      </g>}
    </Frame>
  );
}

/* ---------------- Unit 5 — power-factor correction ---------------- */
export function Scene05({ step }: { step: number }) {
  const { s } = useT();
  const tri = (q: number, col: string) => `M60 190 L300 190 L300 ${190 - q} Z`;
  return (
    <Frame label="pfc scene">
      {step === 0 && <g key="s0">
        <T x={20} y={28} size={15}>{s('प्रेरक लोड: धारा वोल्टता से पीछे', 'Inductive load: current lags voltage')}</T>
        <line x1="30" y1="150" x2="610" y2="150" stroke={LINE} />
        <Draw d={sine(30, 610, 150, 55, 0)} c={COOL} len={1400} dur={2.2} wd={2.5} />
        <Draw d={sine(30, 610, 150, 45, -55)} c={AMBER} len={1400} dur={2.2} wd={2.5} />
        <T x={40} y={92} c={COOL} size={12}>V</T><T x={40} y={210} c={AMBER} size={12}>I ({s('पीछे', 'lags')})</T>
        <T x={320} y={240} c={MUTE} size={12} anchor="middle">{s('कला-अंतर φ → कम पावर फ़ैक्टर', 'phase angle φ → low power factor')}</T>
      </g>}
      {step === 1 && <g key="s1">
        <T x={20} y={28} size={15}>{s('लोड के पास कैपेसिटर प्रतिघाती शक्ति लौटाते हैं', 'Capacitors near the load return reactive power')}</T>
        <rect x="80" y="90" width="120" height="90" rx="8" fill={PANEL} stroke={LINE} strokeWidth="2" /><T x={140} y={142} anchor="middle" size={14}>{s('मोटर', 'Motor')}</T>
        <line x1="300" y1="100" x2="300" y2="170" stroke={COOL} strokeWidth="4" /><line x1="330" y1="100" x2="330" y2="170" stroke={COOL} strokeWidth="4" />
        <T x={315} y={92} anchor="middle" c={COOL} size={12}>C</T>
        <line x1="200" y1="135" x2="300" y2="135" stroke={LINE} strokeWidth="2" />
        <path d="M250 135 q0 -22 40 -22" fill="none" stroke={AMBER} strokeWidth="3" strokeDasharray="7 5" markerEnd="url(#p5)"><animate attributeName="stroke-dashoffset" from="0" to="-24" dur="1s" repeatCount="indefinite" /></path>
        <defs><marker id="p5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill={AMBER} /></marker></defs>
        <T x={430} y={130} c={MUTE} size={12}>{s('प्रतिघाती शक्ति स्थानीय रूप से मिल जाती है', 'reactive power is supplied locally')}</T>
        <T x={430} y={156} c={MUTE} size={12}>{s('सप्लाई से कम धारा खींचती है', 'less current drawn from supply')}</T>
      </g>}
      {step === 2 && <g key="s2">
        <T x={20} y={28} size={15}>{s('पावर-त्रिकोण छोटा होता है', 'The power triangle shrinks')}</T>
        <path d={tri(90, HOT)} fill="rgb(var(--hot) / .12)" stroke={HOT} strokeWidth="2" />
        <path d="M60 190 L300 190 L300 145 Z" fill="rgb(var(--ok) / .18)" stroke={OK} strokeWidth="2.5" />
        <T x={170} y={205} c={OK} size={12} anchor="middle">P ({s('वही', 'same')})</T>
        <T x={308} y={120} c={HOT} size={11}>Q ↓</T><T x={308} y={168} c={OK} size={11}>Q'</T>
        <T x={430} y={130} c={MUTE} size={12}>{s('Q घटने से S घटता है', 'as Q falls, S falls')}</T>
        <T x={430} y={156} c={MUTE} size={12}>cos φ → 1 {s('के करीब', '(near unity)')}</T>
      </g>}
      {step === 3 && <g key="s3">
        <T x={20} y={28} size={15}>{s('कितना kVAR?', 'How much kVAR?')}</T>
        <T x={60} y={100} c={INK} size={16}>Qc = P × (tanφ1 − tanφ2)</T>
        <T x={60} y={140} c={MUTE} size={13}>{s('उदाहरण: 50 kW, 0.75 → 0.95', 'Example: 50 kW, 0.75 → 0.95')}</T>
        <T x={60} y={168} c={OK} size={14}>Qc ≈ 27.6 kVAR</T>
        <Pulse><T x={60} y={210} c={HOT} size={13}>{s('बहुत अधिक = लीडिंग PF (हानिकारक)', 'too much = leading PF (harmful)')}</T></Pulse>
      </g>}
    </Frame>
  );
}

/* ---------------- Unit 6 — VFD ---------------- */
export function Scene06({ step }: { step: number }) {
  const { s } = useT();
  const box = (x: number, label: string, col = LINE) => <g><rect x={x} y="100" width="120" height="70" rx="8" fill={PANEL} stroke={col} strokeWidth="2" /><T x={x + 60} y={140} anchor="middle" size={13}>{label}</T></g>;
  return (
    <Frame label="vfd scene">
      {step === 0 && <g key="s0">
        <T x={20} y={28} size={15}>{s('तीन खंड: रेक्टिफ़ायर → DC बस → इन्वर्टर', 'Three stages: rectifier → DC bus → inverter')}</T>
        {box(40, s('रेक्टिफ़ायर', 'Rectifier'), AMBER)}
        {box(260, s('DC बस', 'DC bus'), COOL)}
        {box(480, s('इन्वर्टर', 'Inverter'), OK)}
        {[160, 380].map((x) => <line key={x} x1={x} y1="135" x2={x + 48} y2="135" stroke={MUTE} strokeWidth="3" markerEnd="url(#v6)" />)}
        <defs><marker id="v6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill={MUTE} /></marker></defs>
        <T x={100} y={200} c={MUTE} size={11} anchor="middle">AC→DC</T><T x={320} y={200} c={MUTE} size={11} anchor="middle">{s('चिकना DC', 'smooth DC')}</T><T x={540} y={200} c={MUTE} size={11} anchor="middle">DC→{s('चर AC', 'variable AC')}</T>
      </g>}
      {step === 1 && <g key="s1">
        <T x={20} y={28} size={15}>{s('PWM दालों की औसत ज्या-तरंग बनाती है', 'PWM: pulse averages make a sine')}</T>
        <line x1="30" y1="150" x2="610" y2="150" stroke={LINE} />
        {Array.from({ length: 28 }).map((_, i) => { const x = 40 + i * 20; const h = 70 * Math.sin((i / 28) * 2 * Math.PI); return <rect key={i} x={x} y={h >= 0 ? 150 - h : 150} width="9" height={Math.abs(h)} fill="rgb(var(--cool) / .35)" />; })}
        <Draw d={sine(40, 600, 150, 70, 0, 1)} c={OK} len={1200} dur={2.4} wd={3} />
        <T x={320} y={240} c={MUTE} size={12} anchor="middle">{s('चौड़ाई बदलकर वोल्टता व आवृत्ति नियंत्रित', 'varying width controls voltage and frequency')}</T>
      </g>}
      {step === 2 && <g key="s2">
        <T x={20} y={28} size={15}>{s('गति ∝ आवृत्ति', 'Speed ∝ frequency')}</T>
        <g transform="translate(170 140)"><circle r="55" fill={PANEL} stroke={COOL} strokeWidth="3" />{[0, 120, 240].map((a) => <line key={a} x1="-38" y1="0" x2="38" y2="0" stroke={COOL} strokeWidth="4" transform={`rotate(${a})`} />)}<animateTransform attributeName="transform" type="rotate" from="0 170 140" to="360 170 140" dur="2.4s" repeatCount="indefinite" additive="sum" /></g>
        <T x={170} y={222} anchor="middle" c={MUTE} size={12}>25 Hz → {s('आधी गति', 'half speed')}</T>
        <g transform="translate(470 140)"><circle r="55" fill={PANEL} stroke={OK} strokeWidth="3" />{[0, 120, 240].map((a) => <line key={a} x1="-38" y1="0" x2="38" y2="0" stroke={OK} strokeWidth="4" transform={`rotate(${a})`} />)}<animateTransform attributeName="transform" type="rotate" from="0 470 140" to="360 470 140" dur="1.2s" repeatCount="indefinite" additive="sum" /></g>
        <T x={470} y={222} anchor="middle" c={MUTE} size={12}>50 Hz → {s('पूरी गति', 'full speed')}</T>
      </g>}
      {step === 3 && <g key="s3">
        <T x={20} y={28} size={15}>{s('V/f स्थिर रखें (फ़्लक्स स्थिर)', 'Keep V/f constant (constant flux)')}</T>
        <line x1="50" y1="200" x2="600" y2="200" stroke={LINE} /><line x1="50" y1="60" x2="50" y2="200" stroke={LINE} />
        <Draw d="M50 200 L350 80 L600 80" c={COOL} len={700} dur={2} />
        <line x1="350" y1="80" x2="350" y2="200" stroke={LINE} strokeDasharray="4 4" />
        <T x={200} y={150} c={COOL} size={12}>8 V/Hz</T>
        <T x={350} y={218} c={MUTE} size={11} anchor="middle">50 Hz</T>
        <T x={470} y={72} c={MUTE} size={11}>{s('आधार से ऊपर: V सीमित', 'above base: V capped')}</T>
        <T x={55} y={74} c={MUTE} size={11}>400 V</T>
      </g>}
    </Frame>
  );
}

/* ---------------- Unit 7 — protection ---------------- */
export function Scene07({ step }: { step: number }) {
  const { s } = useT();
  const Lcurve = (x: number, col: string, dash?: string) => <polyline points={`${x},60 ${x + 20},110 ${x + 45},150 ${x + 60},150 ${x + 60},210`} fill="none" stroke={col} strokeWidth="2.5" strokeDasharray={dash} />;
  return (
    <Frame label="protection scene">
      {step === 0 && <g key="s0">
        <T x={20} y={28} size={15}>{s('दो तरह के दोष', 'Two kinds of fault')}</T>
        <rect x="60" y="90" width="200" height="40" rx="6" fill="rgb(var(--amber) / .25)" stroke={AMBER} /><T x={160} y={116} anchor="middle" size={13}>{s('ओवरलोड — धीमा, मध्यम', 'Overload — slow, moderate')}</T>
        <rect x="60" y="160" width="340" height="40" rx="6" fill="rgb(var(--hot) / .25)" stroke={HOT} /><Pulse><T x={230} y={186} anchor="middle" size={13}>{s('शॉर्ट-सर्किट — तुरंत, बहुत बड़ा', 'Short circuit — instant, very large')}</T></Pulse>
        <T x={430} y={116} c={MUTE} size={12}>{s('देर से काटें', 'clear slowly')}</T>
        <T x={430} y={186} c={MUTE} size={12}>{s('मिलीसेकंड में काटें', 'clear in ms')}</T>
      </g>}
      {step === 1 && <g key="s1">
        <T x={20} y={28} size={15}>{s('MCB के दो तत्व', 'Two elements in an MCB')}</T>
        <rect x="90" y="70" width="90" height="140" rx="8" fill={PANEL} stroke={LINE} strokeWidth="2" />
        <path d="M110 90 q10 10 0 20 q-10 10 0 20 q10 10 0 20" fill="none" stroke={AMBER} strokeWidth="3" />
        <T x={135} y={200} c={AMBER} size={11} anchor="middle">{s('थर्मल', 'thermal')}</T>
        <g transform="translate(150 110)">{[0, 8, 16].map((y) => <ellipse key={y} cx="0" cy={y} rx="14" ry="4" fill="none" stroke={COOL} strokeWidth="2.5" />)}</g>
        <T x={150} y={200} c={COOL} size={11} anchor="middle">{s('चुंबकीय', 'magnetic')}</T>
        <T x={300} y={120} c={MUTE} size={12}>{s('थर्मल → ओवरलोड (धीमा)', 'thermal → overload (slow)')}</T>
        <T x={300} y={150} c={MUTE} size={12}>{s('चुंबकीय → शॉर्ट-सर्किट (तुरंत)', 'magnetic → short circuit (instant)')}</T>
      </g>}
      {step === 2 && <g key="s2">
        <T x={20} y={28} size={15}>{s('वक्र B, C, D', 'Curves B, C, D')}</T>
        <line x1="40" y1="210" x2="600" y2="210" stroke={LINE} /><line x1="40" y1="50" x2="40" y2="210" stroke={LINE} />
        {Lcurve(70, OK)}{Lcurve(210, COOL)}{Lcurve(360, HOT)}
        <T x={110} y={235} c={OK} size={12}>B 3–5×</T><T x={250} y={235} c={COOL} size={12}>C 5–10×</T><T x={400} y={235} c={HOT} size={12}>D 10–20×</T>
        <T x={480} y={120} c={MUTE} size={12}>{s('उच्च इनरश →', 'high inrush →')}</T><T x={480} y={146} c={MUTE} size={12}>{s('C या D', 'C or D')}</T>
      </g>}
      {step === 3 && <g key="s3">
        <T x={20} y={28} size={15}>{s('डिस्क्रिमिनेशन: केवल पास वाला ट्रिप हो', 'Discrimination: only the nearest trips')}</T>
        <line x1="40" y1="210" x2="600" y2="210" stroke={LINE} /><line x1="40" y1="50" x2="40" y2="210" stroke={LINE} />
        {Lcurve(90, AMBER)}{Lcurve(300, COOL)}
        <T x={150} y={235} c={AMBER} size={12}>{s('downstream (पास)', 'downstream (near)')}</T>
        <T x={380} y={235} c={COOL} size={12}>upstream ({s('मुख्य', 'main')})</T>
        <T x={300} y={70} c={MUTE} size={12} anchor="middle">{s('वक्र न काटें → चयनात्मकता', 'curves do not cross → selectivity')}</T>
      </g>}
    </Frame>
  );
}

/* ---------------- Unit 9 — metering ---------------- */
export function Scene09({ step }: { step: number }) {
  const { s } = useT();
  return (
    <Frame label="metering scene">
      {step === 0 && <g key="s0">
        <T x={20} y={28} size={15}>{s('करंट ट्रांसफ़ॉर्मर बड़ी धारा को छोटा करता है', 'The CT scales a large current down')}</T>
        <line x1="40" y1="130" x2="600" y2="130" stroke={AMBER} strokeWidth="6" />
        <T x={60} y={118} c={AMBER} size={13}>100 A</T>
        <circle cx="320" cy="130" r="40" fill="none" stroke={COOL} strokeWidth="4" />
        <line x1="320" y1="170" x2="320" y2="215" stroke={COOL} strokeWidth="3" /><line x1="340" y1="170" x2="360" y2="215" stroke={COOL} strokeWidth="3" />
        <rect x="380" y="195" width="90" height="40" rx="6" fill={PANEL} stroke={LINE} /><T x={425} y={220} anchor="middle" size={12}>5 A</T>
        <T x={430} y={120} c={MUTE} size={12}>100 / 5 → {s('अनुपात', 'ratio')} 20</T>
      </g>}
      {step === 1 && <g key="s1">
        <T x={20} y={28} size={15}>{s('CT सेकंडरी कभी खुली नहीं', 'Never open a CT secondary')}</T>
        <circle cx="200" cy="140" r="45" fill="none" stroke={COOL} strokeWidth="4" />
        <line x1="200" y1="185" x2="200" y2="225" stroke={COOL} strokeWidth="3" /><line x1="220" y1="185" x2="220" y2="225" stroke={COOL} strokeWidth="3" />
        <Pulse><path d="M200 225 L210 215 L204 225 L214 218" stroke={HOT} strokeWidth="3" fill="none" /></Pulse>
        <T x={200} y={245} c={HOT} size={12} anchor="middle">{s('खुली = खतरनाक HV', 'open = dangerous HV')}</T>
        <circle cx="440" cy="140" r="45" fill="none" stroke={COOL} strokeWidth="4" />
        <line x1="440" y1="185" x2="460" y2="185" stroke={OK} strokeWidth="4" /><line x1="440" y1="185" x2="440" y2="225" stroke={COOL} strokeWidth="3" /><line x1="460" y1="185" x2="460" y2="225" stroke={COOL} strokeWidth="3" />
        <T x={450} y={245} c={OK} size={12} anchor="middle">{s('शॉर्ट/लोड = सुरक्षित', 'shorted/burden = safe')}</T>
      </g>}
      {step === 2 && <g key="s2">
        <T x={20} y={28} size={15}>{s('एनर्जी मीटर kWh मापता है', 'The energy meter measures kWh')}</T>
        <rect x="220" y="70" width="200" height="130" rx="10" fill={PANEL} stroke={LINE} strokeWidth="2" />
        <rect x="240" y="90" width="160" height="40" rx="4" fill={INK} /><T x={320} y={118} anchor="middle" c={'rgb(var(--bg))'} size={18}>04827 kWh</T>
        <circle cx="260" cy="165" r="7" fill={HOT}><animate attributeName="opacity" values="1;.1;1" dur="0.9s" repeatCount="indefinite" /></circle>
        <T x={300} y={170} c={MUTE} size={12}>{s('LED-झपक = खपत', 'LED pulse = consumption')}</T>
        <T x={450} y={130} c={MUTE} size={12}>{s('स्थिरांक: imp/kWh', 'constant: imp/kWh')}</T>
        <T x={450} y={156} c={MUTE} size={12}>{s('झपक गिनकर बिल जाँचें', 'count flashes to check the bill')}</T>
      </g>}
      {step === 3 && <g key="s3">
        <T x={20} y={28} size={15}>{s('पावर क्वालिटी: हार्मोनिक्स व THD', 'Power quality: harmonics and THD')}</T>
        <line x1="30" y1="150" x2="610" y2="150" stroke={LINE} />
        <Draw d={sine(30, 320, 150, 55, 0, 2)} c={OK} len={800} dur={2} wd={2.5} />
        <g><path d={(() => { const n = 80; let d = ''; for (let i = 0; i <= n; i++) { const x = 330 + (280 * i) / n; const t = (i / n) * 2 * Math.PI * 2; const y = 150 - (50 * Math.sin(t) + 16 * Math.sin(3 * t) + 9 * Math.sin(5 * t)); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1) + ' '; } return d; })()} fill="none" stroke={HOT} strokeWidth="2.5" strokeDasharray="900" strokeDashoffset="900"><animate attributeName="stroke-dashoffset" from="900" to="0" dur="2s" fill="freeze" /></path></g>
        <T x={120} y={234} c={OK} size={12} anchor="middle">{s('रैखिक लोड (साफ़)', 'linear load (clean)')}</T>
        <T x={470} y={234} c={HOT} size={12} anchor="middle">{s('अरैखिक लोड (विकृत)', 'non-linear load (distorted)')}</T>
      </g>}
    </Frame>
  );
}
