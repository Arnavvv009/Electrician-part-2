import { bi, type Unit } from './types';

export const unit05: Unit = {
  id: 5, track: 'A', icon: 'capacitor',
  title: bi('पावर-फ़ैक्टर सुधार', 'Power-Factor Correction'),
  tagline: bi('कैपेसिटर से प्रतिघाती शक्ति की पूर्ति — धारा व बिल घटाएँ।', 'Supply reactive power locally with capacitors — cut current and the bill.'),
  objectives: [
    bi('कम पावर फ़ैक्टर के प्रभाव व लागत समझाना', 'Explain the effects and cost of a low power factor'),
    bi('आवश्यक kVAR की गणना करना: Qc = P(tanφ1 − tanφ2)', 'Calculate the kVAR needed: Qc = P(tanφ1 − tanφ2)'),
    bi('कैपेसिटर का आकार व धारा-कमी निकालना', 'Size the capacitor and find the current saving'),
    bi('स्थिर, स्वचालित (APFC) व सुरक्षा पहलुओं को पहचानना', 'Identify fixed, automatic (APFC) and safety aspects'),
  ],
  topics: [
    bi('लैगिंग PF का कारण व लागत', 'Cause and cost of lagging PF'),
    bi('kVAR गणना व कैपेसिटर साइज़िंग', 'kVAR calculation and capacitor sizing'),
    bi('स्थिर बनाम स्वचालित PF सुधार (APFC)', 'Fixed versus automatic PF correction (APFC)'),
    bi('धारा-कमी, हानि-कमी व सुरक्षा', 'Current saving, loss reduction and safety'),
  ],
  watch: [
    { title: bi('समस्या: लैगिंग धारा', 'The problem: lagging current'), text: bi('मोटर और चोक चुंबकीय क्षेत्र बनाने के लिए प्रतिघाती शक्ति खींचते हैं, जिससे धारा वोल्टता से पीछे रह जाती है। उतनी ही उपयोगी शक्ति के लिए सप्लाई को अधिक धारा भेजनी पड़ती है।', 'Motors and chokes draw reactive power to build magnetic fields, so current lags voltage. The supply must send more current for the same useful power.') },
    { title: bi('समाधान: स्थानीय कैपेसिटर', 'The fix: local capacitors'), text: bi('कैपेसिटर प्रतिघाती शक्ति लौटाते हैं, इसलिए लोड के पास कैपेसिटर लगाने से वह प्रतिघाती शक्ति स्थानीय रूप से मिल जाती है और सप्लाई से कम धारा खींचनी पड़ती है।', 'Capacitors return reactive power, so fitting them near the load supplies that reactive power locally, and less current is drawn from the supply.') },
    { title: bi('पावर-त्रिकोण छोटा होता है', 'The power triangle shrinks'), text: bi('कैपेसिटर Q घटाते हैं, इसलिए आभासी शक्ति S घटती है और कोण φ छोटा होकर cos φ 1 के करीब आता है। P वही रहता है — काम उतना ही होता है।', 'Capacitors reduce Q, so apparent power S falls and the angle φ shrinks, bringing cos φ closer to 1. P is unchanged — the work done is the same.') },
    { title: bi('कितना kVAR?', 'How much kVAR?'), text: bi('आवश्यक कैपेसिटर kVAR = P × (tanφ1 − tanφ2), जहाँ φ1 सुधार से पहले और φ2 बाद का कोण है। बहुत अधिक कैपेसिटर लगाने से PF लीडिंग हो जाता है, जो भी हानिकारक है।', 'The capacitor kVAR needed = P × (tanφ1 − tanφ2), where φ1 is the angle before and φ2 after correction. Too much capacitance makes the PF leading, which is also harmful.') },
  ],
  read: {
    sections: [
      { h: bi('कम PF की कीमत', 'The cost of low PF'), p: bi('कम पावर फ़ैक्टर पर उतनी ही kW के लिए अधिक धारा बहती है। इससे केबल व ट्रांसफ़ॉर्मर में I²R हानि बढ़ती है, वोल्टता-गिरावट बढ़ती है, उपकरण की क्षमता कम उपयोग होती है और बिजली कंपनी जुर्माना लगाती है। इसलिए औद्योगिक लोड पर PF सुधार आवश्यक है।', 'At a low power factor more current flows for the same kW. This raises I²R losses in cables and transformers, increases voltage drop, wastes equipment capacity and attracts a utility penalty. So PF correction is essential on industrial loads.') },
      { h: bi('kVAR की गणना', 'Calculating the kVAR'), p: bi('मान लें लोड P kW पर PF cos φ1 है और इसे cos φ2 तक सुधारना है। पहले tanφ1 व tanφ2 निकालें, फिर आवश्यक कैपेसिटर Qc = P(tanφ1 − tanφ2) kVAR। उदाहरण: 50 kW, PF 0.75 → 0.95। tanφ1 = 0.882, tanφ2 = 0.329; Qc = 50 × (0.882 − 0.329) ≈ 27.6 kVAR।', 'Suppose a load is P kW at PF cos φ1 and must reach cos φ2. First find tanφ1 and tanφ2, then the capacitor Qc = P(tanφ1 − tanφ2) kVAR. Example: 50 kW, PF 0.75 → 0.95. tanφ1 = 0.882, tanφ2 = 0.329; Qc = 50 × (0.882 − 0.329) ≈ 27.6 kVAR.') },
      { h: bi('धारा की बचत', 'The current saving'), p: bi('सुधार से पहले धारा I1 = P/(√3 VL cosφ1); बाद में I2 = P/(√3 VL cosφ2)। चूँकि cosφ2 > cosφ1, धारा घटती है। 50 kW पर 400 V पर PF 0.75 → 0.95 से लाइन धारा लगभग 96 A से 76 A हो जाती है — लगभग 20% कमी।', 'Before correction I1 = P/(√3 VL cosφ1); after, I2 = P/(√3 VL cosφ2). Since cosφ2 > cosφ1, current falls. At 50 kW, 400 V, PF 0.75 → 0.95 the line current drops from about 96 A to 76 A — roughly a 20% cut.'),
        bullets: [bi('कम धारा = कम I²R हानि व वोल्टता-गिरावट', 'Lower current = lower I²R loss and voltage drop'), bi('अधिक उपलब्ध ट्रांसफ़ॉर्मर/केबल क्षमता', 'More available transformer/cable capacity'), bi('कोई PF जुर्माना नहीं', 'No PF penalty')] },
      { h: bi('स्थिर बनाम स्वचालित (APFC)', 'Fixed versus automatic (APFC)'), p: bi('स्थिर कैपेसिटर स्थिर लोड के लिए अच्छा है। जहाँ लोड बदलता है वहाँ स्वचालित पावर-फ़ैक्टर सुधार (APFC) पैनल PF को मापकर चरणों में कैपेसिटर जोड़ता/हटाता है, ताकि लीडिंग PF न हो। हर कैपेसिटर में डिस्चार्ज रेसिस्टर और उपयुक्त सुरक्षा ज़रूरी है।', 'A fixed capacitor suits a steady load. Where load varies, an automatic power-factor correction (APFC) panel measures PF and switches capacitor steps in and out to avoid a leading PF. Each capacitor needs a discharge resistor and suitable protection.') },
    ],
    terms: [
      { t: bi('प्रतिघाती शक्ति (Q)', 'Reactive power (Q)'), d: bi('kVAR में; चुंबकीय क्षेत्र के लिए', 'In kVAR; for magnetic fields') },
      { t: bi('कैपेसिटर kVAR', 'Capacitor kVAR'), d: bi('कैपेसिटर द्वारा दी गई प्रतिघाती शक्ति', 'Reactive power supplied by the capacitor') },
      { t: bi('लैगिंग PF', 'Lagging PF'), d: bi('धारा वोल्टता से पीछे (प्रेरक लोड)', 'Current lags voltage (inductive load)') },
      { t: bi('लीडिंग PF', 'Leading PF'), d: bi('धारा वोल्टता से आगे (अधिक कैपेसिटर)', 'Current leads voltage (over-capacitance)') },
      { t: bi('APFC पैनल', 'APFC panel'), d: bi('स्वचालित पावर-फ़ैक्टर सुधार पैनल', 'Automatic power-factor correction panel') },
      { t: bi('डिस्चार्ज रेसिस्टर', 'Discharge resistor'), d: bi('बंद होने पर कैपेसिटर का चार्ज सुरक्षित निकालता है', 'Safely bleeds capacitor charge when off') },
    ],
    facts: [
      { label: bi('लक्ष्य PF (सामान्य)', 'Target PF (typical)'), value: '0.95–0.99' },
      { label: bi('सूत्र', 'Formula'), value: 'Qc = P (tanφ1 − tanφ2)' },
      { label: bi('50 kW 0.75→0.95 के लिए', 'For 50 kW 0.75→0.95'), value: '≈ 27.6 kVAR' },
      { label: bi('अति-सुधार का ख़तरा', 'Risk of over-correction'), value: bi('लीडिंग PF', 'Leading PF') },
    ],
    formulas: [
      { name: bi('कैपेसिटर kVAR', 'Capacitor kVAR'), expr: 'Qc = P × (tanφ1 − tanφ2)', note: bi('φ = cos⁻¹(PF)', 'φ = cos⁻¹(PF)') },
      { name: bi('कैपेसिटेंस', 'Capacitance'), expr: 'C = Qc / (2πf × V²)', note: bi('प्रति-फ़ेज़, उपयुक्त V से', 'Per phase, with the right V') },
      { name: bi('लाइन धारा', 'Line current'), expr: 'I = P / (√3 × VL × cos φ)', note: bi('सुधार से पहले व बाद', 'Before and after correction') },
    ],
  },
  practice: [
    { task: bi('पावर एनालाइज़र से एक मोटर लोड का PF मापें और लक्ष्य PF तक आवश्यक kVAR निकालें।', 'Measure a motor load’s PF on a power analyser and work out the kVAR needed to reach a target PF.'), tools: bi('पावर एनालाइज़र', 'Power analyser') },
    { task: bi('कैपेसिटर जोड़ने से पहले और बाद में लाइन धारा मापें और कमी की पुष्टि करें।', 'Measure line current before and after adding a capacitor and confirm the reduction.'), tools: bi('क्लैंप मीटर, कैपेसिटर बैंक', 'Clamp meter, capacitor bank') },
    { task: bi('APFC पैनल पर स्टेज जुड़ते-हटते देखें और PF 0.99 के पास स्थिर होना रिकॉर्ड करें।', 'Watch the stages switch on an APFC panel and record the PF settling near 0.99.'), tools: bi('APFC पैनल', 'APFC panel') },
    { task: bi('बंद कैपेसिटर के टर्मिनलों पर अवशिष्ट वोल्टता मापें और डिस्चार्ज समय देखें।', 'Measure residual voltage at a switched-off capacitor’s terminals and observe the discharge time.'), tools: bi('मल्टीमीटर', 'Multimeter') },
  ],
  quiz: [
    { q: bi('पावर-फ़ैक्टर सुधार के लिए क्या जोड़ा जाता है?', 'What is added to correct power factor?'), o: [bi('इंडक्टर', 'Inductors'), bi('कैपेसिटर', 'Capacitors'), bi('रेसिस्टर', 'Resistors'), bi('डायोड', 'Diodes')], a: 1, why: bi('कैपेसिटर प्रतिघाती शक्ति लौटाकर लैगिंग PF सुधारते हैं।', 'Capacitors return reactive power and correct a lagging PF.') },
    { q: bi('PF सुधार से मुख्यतः क्या घटता है?', 'PF correction mainly reduces…'), o: [bi('वास्तविक शक्ति P', 'real power P'), bi('लाइन धारा', 'line current'), bi('वोल्टता', 'voltage'), bi('आवृत्ति', 'frequency')], a: 1, why: bi('P वही रहता है; धारा और आभासी शक्ति घटती है।', 'P is unchanged; current and apparent power fall.') },
    { q: bi('100 kW लोड को PF 0.7 से 0.95 करने के लिए (tanφ1=1.02, tanφ2=0.33) kVAR?', 'To take 100 kW from PF 0.7 to 0.95 (tanφ1=1.02, tanφ2=0.33), kVAR?'), o: [bi('≈ 69', '≈ 69'), bi('≈ 135', '≈ 135'), bi('≈ 33', '≈ 33'), bi('≈ 102', '≈ 102')], a: 0, why: bi('Qc = 100 × (1.02 − 0.33) = 69 kVAR।', 'Qc = 100 × (1.02 − 0.33) = 69 kVAR.') },
    { q: bi('बहुत अधिक कैपेसिटर लगाने से PF…', 'Fitting too much capacitance makes the PF…'), o: [bi('यूनिटी पर स्थिर', 'stay at unity'), bi('लीडिंग (हानिकारक)', 'leading (harmful)'), bi('शून्य', 'zero'), bi('अप्रभावित', 'unchanged')], a: 1, why: bi('अति-सुधार धारा को आगे कर देता है, जिससे लीडिंग PF की समस्या होती है।', 'Over-correction pushes current to lead, causing a leading-PF problem.') },
    { q: bi('कैपेसिटर में डिस्चार्ज रेसिस्टर क्यों?', 'Why a discharge resistor in a capacitor?'), o: [bi('PF बढ़ाने', 'to raise PF'), bi('बंद होने पर सुरक्षित रूप से चार्ज निकालने', 'to bleed charge safely when switched off'), bi('धारा बढ़ाने', 'to raise current'), bi('शोर कम करने', 'to cut noise')], a: 1, why: bi('यह अवशिष्ट चार्ज निकालता है ताकि टर्मिनल सुरक्षित रहें।', 'It bleeds residual charge so the terminals are safe to touch.') },
  ],
  apply: [
    { title: bi('जुर्माना हटाना', 'Removing the penalty'), situation: bi('एक फ़ैक्टरी का औसत PF 0.78 है और बिल में जुर्माना है। लोड ज़्यादातर मोटरें हैं जो बदलती रहती हैं। सबसे अच्छा समाधान?', 'A factory averages PF 0.78 with a penalty on the bill. The load is mostly motors that vary. Best solution?'), o: [bi('स्वचालित APFC पैनल लगाना', 'Fit an automatic APFC panel'), bi('एक बड़ा स्थिर कैपेसिटर स्थायी रूप से जोड़ना', 'Add one large fixed capacitor permanently'), bi('सप्लाई वोल्टता बढ़वाना', 'Ask for higher supply voltage')], a: 0, why: bi('बदलते लोड पर स्थिर कैपेसिटर लीडिंग PF दे सकता है; APFC स्टेज में सुधार करता है।', 'A fixed capacitor on varying load can cause leading PF; APFC corrects in steps.') },
    { title: bi('ट्रांसफ़ॉर्मर भर गया', 'Transformer maxed out'), situation: bi('एक ट्रांसफ़ॉर्मर पूरी क्षमता पर है और PF 0.8 है। बिना नया ट्रांसफ़ॉर्मर लगाए अधिक लोड कैसे जोड़ें?', 'A transformer is at full capacity at PF 0.8. How to add more load without a new transformer?'), o: [bi('PF सुधार कर खींची गई धारा घटाना', 'Correct the PF to cut the current drawn'), bi('वोल्टता घटाना', 'Lower the voltage'), bi('आवृत्ति बढ़ाना', 'Raise the frequency')], a: 0, why: bi('PF सुधारने से समान kW के लिए kVA (धारा) घटती है, जिससे ट्रांसफ़ॉर्मर में जगह बनती है।', 'Correcting PF cuts kVA (current) for the same kW, freeing transformer headroom.') },
    { title: bi('कैपेसिटर बंद, पर ख़तरा', 'Capacitor off, still dangerous'), situation: bi('अभी-अभी बंद किए कैपेसिटर बैंक पर काम करना है। पहला कदम?', 'You must work on a capacitor bank just switched off. First step?'), o: [bi('डिस्चार्ज की पुष्टि कर शून्य वोल्टता सिद्ध करना', 'Confirm discharge and prove zero volts'), bi('तुरंत टर्मिनल छूना', 'Touch the terminals straight away'), bi('पानी डालना', 'Pour water on it')], a: 0, why: bi('कैपेसिटर चार्ज रोके रखते हैं; डिस्चार्ज व मृत-सिद्धि के बाद ही काम करें।', 'Capacitors hold charge; only work after discharge and proving dead.') },
  ],
  safety: [
    bi('कैपेसिटर बंद होने के बाद भी चार्ज रखते हैं — डिस्चार्ज करें और मृत सिद्ध करें।', 'Capacitors hold charge after switch-off — discharge and prove dead.'),
    bi('अति-सुधार से बचें; लीडिंग PF भी उपकरण के लिए हानिकारक है।', 'Avoid over-correction; a leading PF also harms equipment.'),
    bi('कैपेसिटर को उपयुक्त फ़्यूज़/सुरक्षा व डिस्चार्ज रेसिस्टर के साथ ही लगाएँ।', 'Fit capacitors only with suitable fusing/protection and a discharge resistor.'),
    bi('APFC पैनल पर काम से पहले स्टेज-स्विचिंग रोकें और आइसोलेट करें।', 'Before working on an APFC panel, stop stage switching and isolate.'),
  ],
  review: [
    bi('लैगिंग PF अधिक धारा, हानि व जुर्माना देता है।', 'Lagging PF means more current, loss and penalty.'),
    bi('कैपेसिटर प्रतिघाती शक्ति स्थानीय रूप से देते हैं।', 'Capacitors supply reactive power locally.'),
    bi('Qc = P(tanφ1 − tanφ2); 50 kW 0.75→0.95 ≈ 27.6 kVAR।', 'Qc = P(tanφ1 − tanφ2); 50 kW 0.75→0.95 ≈ 27.6 kVAR.'),
    bi('सुधार से धारा व S घटती है, P वही रहता है।', 'Correction cuts current and S; P is unchanged.'),
    bi('बदलते लोड पर APFC; अति-सुधार (लीडिंग PF) से बचें।', 'Use APFC on varying load; avoid over-correction (leading PF).'),
  ],
};
