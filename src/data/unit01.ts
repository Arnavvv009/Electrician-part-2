import { bi, type Unit } from './types';

export const unit01: Unit = {
  id: 1, track: 'A', icon: 'ac',
  title: bi('एसी मूल बातें व पावर-त्रिकोण', 'AC Fundamentals and the Power Triangle'),
  tagline: bi('हर AC लोड तीन शक्तियाँ खींचता है — उन्हें अलग करना सीखें।', 'Every AC load pulls three powers — learn to separate them.'),
  objectives: [
    bi('RMS, शिखर (peak), आवृत्ति व आवर्तकाल में अंतर बताना', 'Distinguish RMS, peak, frequency and period'),
    bi('प्रतिघात (reactance) व प्रतिबाधा (impedance) की गणना करना', 'Calculate reactance and impedance'),
    bi('वास्तविक (P), प्रतिघाती (Q) व आभासी (S) शक्ति को पावर-त्रिकोण से जोड़ना', 'Relate real (P), reactive (Q) and apparent (S) power through the power triangle'),
    bi('पावर फ़ैक्टर का अर्थ और उसका महत्व समझाना', 'Explain power factor and why it matters'),
  ],
  topics: [
    bi('ज्या-तरंग (sine wave): RMS, शिखर, आवृत्ति, कला (phase)', 'The sine wave: RMS, peak, frequency, phase'),
    bi('R, L, C का AC में व्यवहार; XL, XC, Z', 'R, L, C behaviour in AC; XL, XC, Z'),
    bi('पावर-त्रिकोण: P, Q, S और cos φ', 'The power triangle: P, Q, S and cos φ'),
    bi('पावर फ़ैक्टर: लैगिंग, लीडिंग व यूनिटी', 'Power factor: lagging, leading and unity'),
  ],
  watch: [
    { title: bi('ज्या-तरंग व RMS', 'The sine wave and RMS'), text: bi('घरेलू सप्लाई 50 Hz पर हर 20 ms में एक पूरा चक्र बनाती है। हम जिसे 230 V कहते हैं वह RMS (प्रभावी) मान है; शिखर मान उससे √2 गुना ≈ 325 V होता है।', 'The mains makes one full cycle every 20 ms at 50 Hz. The 230 V we quote is the RMS (effective) value; the peak is √2 times that ≈ 325 V.') },
    { title: bi('R, L, C अलग तरह बर्ताव करते हैं', 'R, L and C behave differently'), text: bi('शुद्ध प्रतिरोध में धारा व वोल्टता एक कला में रहती हैं। इंडक्टर धारा को पीछे (lag) करता है, कैपेसिटर आगे (lead)। यही कला-अंतर पावर फ़ैक्टर बनाता है।', 'In pure resistance current and voltage stay in step. An inductor makes current lag, a capacitor makes it lead. This phase shift is what creates power factor.') },
    { title: bi('तीन शक्तियाँ', 'Three powers'), text: bi('वास्तविक शक्ति P (W) काम करती है; प्रतिघाती शक्ति Q (VAR) चुंबकीय क्षेत्र बनाती है पर काम नहीं करती; आभासी शक्ति S (VA) वह है जो सप्लाई वास्तव में ढोती है।', 'Real power P (W) does work; reactive power Q (VAR) builds magnetic fields but does no work; apparent power S (VA) is what the supply actually carries.') },
    { title: bi('पावर-त्रिकोण', 'The power triangle'), text: bi('P आधार, Q ऊर्ध्वाधर और S कर्ण है: S² = P² + Q²। इनके बीच का कोण φ है और cos φ ही पावर फ़ैक्टर है।', 'P is the base, Q the vertical and S the hypotenuse: S² = P² + Q². The angle between them is φ, and cos φ is the power factor.') },
  ],
  read: {
    sections: [
      { h: bi('प्रत्यावर्ती धारा क्या है?', 'What is alternating current?'), p: bi('प्रत्यावर्ती धारा (AC) समय के साथ दिशा और मान बदलती रहती है और ज्या-तरंग बनाती है। भारत में सप्लाई 50 Hz की है, यानी हर सेकंड 50 चक्र। एक चक्र का आवर्तकाल T = 1/f = 20 ms है। कोणीय आवृत्ति ω = 2πf।', 'Alternating current (AC) changes direction and magnitude over time, tracing a sine wave. In India the supply is 50 Hz — 50 cycles per second. The period of one cycle is T = 1/f = 20 ms. Angular frequency ω = 2πf.') },
      { h: bi('RMS व शिखर मान', 'RMS and peak values'), p: bi('RMS (मूल-माध्य-वर्ग) मान वह DC मान है जो उतनी ही ऊष्मा देगा। ज्या-तरंग के लिए Vrms = Vpeak / √2। इसलिए 230 V RMS का शिखर लगभग 325 V होता है — इन्सुलेशन और उपकरण इसी शिखर को झेलते हैं।', 'The RMS (root-mean-square) value is the DC value that would give the same heating. For a sine wave Vrms = Vpeak / √2. So 230 V RMS peaks at about 325 V — insulation and devices must withstand that peak.') },
      { h: bi('प्रतिघात व प्रतिबाधा', 'Reactance and impedance'), p: bi('इंडक्टर का प्रतिघात XL = 2πfL बढ़ती आवृत्ति के साथ बढ़ता है; कैपेसिटर का XC = 1/(2πfC) घटता है। प्रतिरोध और प्रतिघात मिलकर प्रतिबाधा Z = √(R² + X²) बनाते हैं, जो AC में धारा को सीमित करती है: I = V/Z।', 'Inductive reactance XL = 2πfL rises with frequency; capacitive reactance XC = 1/(2πfC) falls. Resistance and reactance combine into impedance Z = √(R² + X²), which limits current in AC: I = V/Z.') },
      { h: bi('पावर फ़ैक्टर क्यों मायने रखता है', 'Why power factor matters'), p: bi('कम पावर फ़ैक्टर पर उतनी ही वास्तविक शक्ति के लिए अधिक धारा चाहिए, जिससे केबल व ट्रांसफ़ॉर्मर में हानि बढ़ती है और बिजली बिल में जुर्माना लगता है। मोटर व चोक जैसे प्रेरक लोड PF को लैगिंग बनाते हैं; कैपेसिटर इसे सुधारते हैं।', 'At a low power factor the same real power needs more current, raising losses in cables and transformers and attracting a penalty on the bill. Inductive loads like motors and chokes make the PF lagging; capacitors correct it.'),
        bullets: [bi('लैगिंग PF — प्रेरक लोड (मोटर, चोक)', 'Lagging PF — inductive loads (motors, chokes)'), bi('लीडिंग PF — धारितीय लोड (कैपेसिटर)', 'Leading PF — capacitive loads (capacitors)'), bi('यूनिटी PF = 1 — शुद्ध प्रतिरोधी लोड (हीटर)', 'Unity PF = 1 — purely resistive loads (heaters)')] },
    ],
    terms: [
      { t: bi('RMS मान', 'RMS value'), d: bi('प्रभावी मान; ज्या-तरंग के लिए शिखर/√2', 'Effective value; peak/√2 for a sine wave') },
      { t: bi('आवृत्ति (f)', 'Frequency (f)'), d: bi('प्रति सेकंड चक्र, हर्ट्ज़ (Hz) में; भारत में 50 Hz', 'Cycles per second in hertz (Hz); 50 Hz in India') },
      { t: bi('प्रतिघात (X)', 'Reactance (X)'), d: bi('इंडक्टर/कैपेसिटर का AC विरोध, ओम में', 'AC opposition of an inductor/capacitor, in ohms') },
      { t: bi('प्रतिबाधा (Z)', 'Impedance (Z)'), d: bi('R व X का संयुक्त AC विरोध', 'Combined AC opposition of R and X') },
      { t: bi('वास्तविक शक्ति (P)', 'Real power (P)'), d: bi('वाट में वह शक्ति जो वास्तव में काम करती है', 'Power in watts that actually does work') },
      { t: bi('प्रतिघाती शक्ति (Q)', 'Reactive power (Q)'), d: bi('VAR में; चुंबकीय/विद्युत क्षेत्र बनाती है, काम नहीं', 'In VAR; builds fields but does no net work') },
      { t: bi('आभासी शक्ति (S)', 'Apparent power (S)'), d: bi('VA में; V × I, जो सप्लाई ढोती है', 'In VA; V × I, what the supply carries') },
      { t: bi('पावर फ़ैक्टर', 'Power factor'), d: bi('cos φ = P/S; 0 से 1 के बीच', 'cos φ = P/S; between 0 and 1') },
    ],
    facts: [
      { label: bi('सप्लाई आवृत्ति (भारत)', 'Supply frequency (India)'), value: '50 Hz' },
      { label: bi('एक चक्र का आवर्तकाल', 'Period of one cycle'), value: '20 ms' },
      { label: bi('230 V RMS का शिखर', 'Peak of 230 V RMS'), value: '≈ 325 V' },
      { label: bi('यूनिटी पावर फ़ैक्टर', 'Unity power factor'), value: 'cos φ = 1.0' },
    ],
    formulas: [
      { name: bi('शिखर व RMS', 'Peak and RMS'), expr: 'Vpeak = √2 × Vrms', note: bi('ज्या-तरंग के लिए', 'For a sine wave') },
      { name: bi('प्रेरण प्रतिघात', 'Inductive reactance'), expr: 'XL = 2πfL', note: bi('आवृत्ति के साथ बढ़ता है', 'Rises with frequency') },
      { name: bi('धारितीय प्रतिघात', 'Capacitive reactance'), expr: 'XC = 1 / (2πfC)', note: bi('आवृत्ति के साथ घटता है', 'Falls with frequency') },
      { name: bi('प्रतिबाधा', 'Impedance'), expr: 'Z = √(R² + X²)', note: bi('I = V / Z', 'I = V / Z') },
      { name: bi('पावर-त्रिकोण', 'Power triangle'), expr: 'S² = P² + Q² ; PF = P / S', note: bi('P = VI cos φ, Q = VI sin φ', 'P = VI cos φ, Q = VI sin φ') },
    ],
  },
  practice: [
    { task: bi('मल्टीमीटर से एक सिंगल-फ़ेज़ सप्लाई की RMS वोल्टता मापें और शिखर मान की गणना करें।', 'Measure the RMS voltage of a single-phase supply with a multimeter and calculate the peak value.'), tools: bi('डिजिटल मल्टीमीटर', 'Digital multimeter') },
    { task: bi('एक प्रतिरोधी लोड और एक प्रेरक लोड पर क्लैंप-मीटर से धारा मापें और cos φ का अंतर देखें।', 'Measure current with a clamp meter on a resistive load and an inductive load, and note the difference in cos φ.'), tools: bi('क्लैंप मीटर, पावर मीटर', 'Clamp meter, power meter') },
    { task: bi('पावर-एनालाइज़र से एक मोटर का P, Q, S व PF पढ़ें और पावर-त्रिकोण बनाएँ।', 'Read P, Q, S and PF of a motor on a power analyser and draw the power triangle.'), tools: bi('पावर एनालाइज़र', 'Power analyser') },
    { task: bi('दिए गए R व L के लिए 50 Hz पर Z व धारा की गणना करें, फिर मापकर मिलान करें।', 'Calculate Z and current at 50 Hz for a given R and L, then measure and compare.'), tools: bi('कैलकुलेटर, मल्टीमीटर', 'Calculator, multimeter') },
  ],
  quiz: [
    { q: bi('230 V RMS का लगभग शिखर मान क्या है?', 'What is the approximate peak value of 230 V RMS?'), o: [bi('163 V', '163 V'), bi('230 V', '230 V'), bi('325 V', '325 V'), bi('460 V', '460 V')], a: 2, why: bi('Vpeak = √2 × 230 ≈ 325 V।', 'Vpeak = √2 × 230 ≈ 325 V.') },
    { q: bi('आवृत्ति बढ़ने पर इंडक्टर का प्रतिघात XL…', 'As frequency rises, inductive reactance XL…'), o: [bi('घटता है', 'falls'), bi('बढ़ता है', 'rises'), bi('अपरिवर्तित रहता है', 'stays the same'), bi('शून्य हो जाता है', 'becomes zero')], a: 1, why: bi('XL = 2πfL, इसलिए f के साथ बढ़ता है।', 'XL = 2πfL, so it rises with f.') },
    { q: bi('वास्तविक शक्ति किस इकाई में मापी जाती है?', 'Real power is measured in…'), o: [bi('VA', 'VA'), bi('VAR', 'VAR'), bi('W', 'W'), bi('Ω', 'Ω')], a: 2, why: bi('वास्तविक शक्ति वाट (W) में; S VA में, Q VAR में।', 'Real power is in watts (W); S in VA, Q in VAR.') },
    { q: bi('230 V पर 10 A धारा और PF 0.8 — आभासी शक्ति S?', '230 V, 10 A current, PF 0.8 — apparent power S?'), o: [bi('1840 VA', '1840 VA'), bi('2300 VA', '2300 VA'), bi('1380 VA', '1380 VA'), bi('2875 VA', '2875 VA')], a: 1, why: bi('S = V × I = 230 × 10 = 2300 VA (PF से स्वतंत्र)।', 'S = V × I = 230 × 10 = 2300 VA (independent of PF).') },
    { q: bi('शुद्ध प्रतिरोधी लोड का पावर फ़ैक्टर कितना होता है?', 'What is the power factor of a purely resistive load?'), o: [bi('0', '0'), bi('0.5', '0.5'), bi('0.8 लैगिंग', '0.8 lagging'), bi('1.0', '1.0')], a: 3, why: bi('प्रतिरोध में कला-अंतर शून्य, cos 0° = 1।', 'No phase shift in resistance, cos 0° = 1.') },
  ],
  apply: [
    { title: bi('बिल पर PF जुर्माना', 'PF penalty on the bill'), situation: bi('एक छोटी वर्कशॉप के बिल में कम पावर फ़ैक्टर का जुर्माना आ रहा है। लोड में कई मोटरें हैं। सबसे सही कदम?', 'A small workshop is being charged a low-power-factor penalty. The load is several motors. Best action?'), o: [bi('सप्लाई वोल्टता बढ़वाना', 'Ask for higher supply voltage'), bi('उपयुक्त आकार के कैपेसिटर बैंक से PF सुधारना', 'Correct the PF with a suitably sized capacitor bank'), bi('सभी मोटरें बदल देना', 'Replace all the motors')], a: 1, why: bi('प्रेरक लोड का लैगिंग PF कैपेसिटर से सुधरता है — धारा व जुर्माना दोनों घटते हैं।', 'The lagging PF of inductive load is corrected by capacitors — both current and penalty drop.') },
    { title: bi('केबल गरम हो रही है', 'Cable running hot'), situation: bi('एक लोड को उतनी ही वास्तविक शक्ति चाहिए, पर PF 0.6 है। केबल अपेक्षा से अधिक गरम है। कारण?', 'A load needs the same real power but runs at PF 0.6. The cable is hotter than expected. Why?'), o: [bi('कम PF पर अधिक धारा बहती है', 'Low PF draws more current'), bi('वोल्टता बहुत अधिक है', 'The voltage is too high'), bi('आवृत्ति गिर गई है', 'The frequency has dropped')], a: 0, why: bi('I = P/(V cos φ); कम cos φ पर धारा बढ़ती है, जिससे I²R ऊष्मा बढ़ती है।', 'I = P/(V cos φ); lower cos φ raises current, so I²R heating rises.') },
    { title: bi('हीटर बनाम मोटर', 'Heater versus motor'), situation: bi('एक 2 kW हीटर और एक 2 kW मोटर एक ही सप्लाई पर हैं। किसका आभासी शक्ति (VA) अधिक है?', 'A 2 kW heater and a 2 kW motor are on the same supply. Which draws more apparent power (VA)?'), o: [bi('हीटर', 'The heater'), bi('मोटर', 'The motor'), bi('दोनों बराबर', 'Both the same')], a: 1, why: bi('मोटर का PF < 1, इसलिए समान W के लिए S = P/PF अधिक है।', 'The motor PF < 1, so for the same W its S = P/PF is larger.') },
  ],
  safety: [
    bi('मापने से पहले सप्लाई को आइसोलेट करें और सिद्ध करें कि वह मृत है, फिर जीवित-कार्य ही करें जब अनिवार्य हो।', 'Isolate and prove dead before working; only work live when unavoidable.'),
    bi('शिखर वोल्टता RMS से अधिक होती है — इन्सुलेशन व उपकरण की रेटिंग शिखर के अनुसार चुनें।', 'Peak voltage exceeds RMS — rate insulation and instruments for the peak.'),
    bi('कैपेसिटर चार्ज रोके रख सकते हैं; छूने से पहले डिस्चार्ज करें।', 'Capacitors can hold charge; discharge before touching.'),
    bi('CAT-रेटेड मीटर व लीड का ही उपयोग करें।', 'Use only CAT-rated meters and leads.'),
  ],
  review: [
    bi('AC 50 Hz पर ज्या-तरंग है; आवर्तकाल 20 ms।', 'AC is a 50 Hz sine wave; period 20 ms.'),
    bi('Vrms = Vpeak/√2; 230 V RMS का शिखर ≈ 325 V।', 'Vrms = Vpeak/√2; 230 V RMS peaks at ≈ 325 V.'),
    bi('XL = 2πfL, XC = 1/(2πfC), Z = √(R²+X²)।', 'XL = 2πfL, XC = 1/(2πfC), Z = √(R²+X²).'),
    bi('पावर-त्रिकोण: S² = P² + Q², PF = P/S।', 'Power triangle: S² = P² + Q², PF = P/S.'),
    bi('कम PF = अधिक धारा, अधिक हानि, संभावित जुर्माना।', 'Low PF = more current, more loss, possible penalty.'),
  ],
};
