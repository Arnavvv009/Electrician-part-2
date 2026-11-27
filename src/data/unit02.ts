import { bi, type Unit } from './types';

export const unit02: Unit = {
  id: 2, track: 'A', icon: 'phase3',
  title: bi('थ्री-फ़ेज़ सिस्टम: स्टार व डेल्टा', 'Three-Phase Systems: Star and Delta'),
  tagline: bi('तीन कलाएँ, 120° अलग — लाइन व फ़ेज़ का √3 का रिश्ता।', 'Three phases, 120° apart — the √3 link between line and phase.'),
  objectives: [
    bi('थ्री-फ़ेज़ सप्लाई और कला-क्रम (RYB) समझाना', 'Explain a three-phase supply and the RYB phase sequence'),
    bi('स्टार व डेल्टा में लाइन व फ़ेज़ के मानों का संबंध निकालना', 'Relate line and phase values in star and delta'),
    bi('थ्री-फ़ेज़ शक्ति P = √3 VL IL cos φ की गणना करना', 'Calculate three-phase power P = √3 VL IL cos φ'),
    bi('न्यूट्रल व संतुलित/असंतुलित लोड की भूमिका बताना', 'Explain the neutral and balanced/unbalanced loads'),
  ],
  topics: [
    bi('तीन कलाएँ 120° पर; कला-क्रम RYB', 'Three phases at 120°; sequence RYB'),
    bi('स्टार (Y): VL = √3 Vph, IL = Iph', 'Star (Y): VL = √3 Vph, IL = Iph'),
    bi('डेल्टा (Δ): VL = Vph, IL = √3 Iph', 'Delta (Δ): VL = Vph, IL = √3 Iph'),
    bi('थ्री-फ़ेज़ शक्ति व न्यूट्रल धारा', 'Three-phase power and neutral current'),
  ],
  watch: [
    { title: bi('तीन तरंगें, 120° अलग', 'Three waves, 120° apart'), text: bi('थ्री-फ़ेज़ सप्लाई में तीन ज्या-तरंगें होती हैं जो एक-दूसरे से 120° पीछे-आगे रहती हैं। यही लगातार घूमता चुंबकीय क्षेत्र बनाती हैं, जो मोटरों को चलाता है।', 'A three-phase supply has three sine waves each 120° apart. Together they make a steadily rotating magnetic field that drives motors.') },
    { title: bi('स्टार कनेक्शन', 'Star connection'), text: bi('स्टार (Y) में तीनों कलाओं के एक सिरे एक बिंदु (न्यूट्रल) पर मिलते हैं। लाइन वोल्टता फ़ेज़ वोल्टता से √3 गुना होती है: 400 V लाइन = √3 × 230 V फ़ेज़।', 'In star (Y) one end of each phase meets at a common point (neutral). Line voltage is √3 times phase voltage: 400 V line = √3 × 230 V phase.') },
    { title: bi('डेल्टा कनेक्शन', 'Delta connection'), text: bi('डेल्टा (Δ) में कलाएँ एक बंद त्रिकोण बनाती हैं। लाइन वोल्टता फ़ेज़ वोल्टता के बराबर होती है, पर लाइन धारा फ़ेज़ धारा से √3 गुना।', 'In delta (Δ) the phases form a closed triangle. Line voltage equals phase voltage, but line current is √3 times phase current.') },
    { title: bi('संतुलित लोड व न्यूट्रल', 'Balanced load and neutral'), text: bi('यदि तीनों कलाओं पर बराबर लोड हो तो न्यूट्रल में धारा लगभग शून्य रहती है। असंतुलन पर न्यूट्रल धारा बहती है — इसीलिए न्यूट्रल पतला नहीं रखा जाता।', 'If the three phases carry equal load the neutral current is near zero. Imbalance makes neutral current flow — which is why the neutral is not undersized.') },
  ],
  read: {
    sections: [
      { h: bi('थ्री-फ़ेज़ क्यों?', 'Why three-phase?'), p: bi('थ्री-फ़ेज़ सप्लाई समान तांबे में अधिक शक्ति ढोती है, लगातार (निरंतर) शक्ति देती है और स्वतः-घूमता चुंबकीय क्षेत्र बनाती है जिससे मोटर बिना अतिरिक्त स्टार्टिंग व्यवस्था के चलती है। बड़े लोड और सभी औद्योगिक मोटरें थ्री-फ़ेज़ पर चलती हैं।', 'A three-phase supply carries more power in the same copper, delivers smooth continuous power, and creates a self-starting rotating magnetic field so motors run without extra starting arrangements. Large loads and all industrial motors run on three phase.') },
      { h: bi('स्टार (Y) संबंध', 'Star (Y) relationships'), p: bi('स्टार में VL = √3 × Vph और IL = Iph। 230 V फ़ेज़ पर लाइन वोल्टता √3 × 230 ≈ 400 V होती है। न्यूट्रल तार उपलब्ध होने से एक ही सिस्टम से 230 V (फ़ेज़-न्यूट्रल) और 400 V (फ़ेज़-फ़ेज़) दोनों मिलते हैं।', 'In star VL = √3 × Vph and IL = Iph. At 230 V phase the line voltage is √3 × 230 ≈ 400 V. With a neutral available, the same system gives both 230 V (phase-neutral) and 400 V (phase-phase).') },
      { h: bi('डेल्टा (Δ) संबंध', 'Delta (Δ) relationships'), p: bi('डेल्टा में VL = Vph और IL = √3 × Iph। कोई न्यूट्रल बिंदु नहीं होता। बड़ी मोटरें अक्सर स्टार में स्टार्ट होकर डेल्टा में चलती हैं ताकि स्टार्टिंग धारा कम रहे (यूनिट 4 देखें)।', 'In delta VL = Vph and IL = √3 × Iph. There is no neutral point. Large motors often start in star and run in delta to limit starting current (see Unit 4).') },
      { h: bi('थ्री-फ़ेज़ शक्ति', 'Three-phase power'), p: bi('संतुलित लोड के लिए कुल शक्ति P = √3 × VL × IL × cos φ। यह स्टार और डेल्टा दोनों के लिए समान सूत्र है जब लाइन मान उपयोग हों। आभासी शक्ति S = √3 × VL × IL।', 'For a balanced load the total power is P = √3 × VL × IL × cos φ. This formula holds for both star and delta when line values are used. Apparent power S = √3 × VL × IL.'),
        bullets: [bi('P = √3 VL IL cos φ (वाट)', 'P = √3 VL IL cos φ (watts)'), bi('S = √3 VL IL (VA)', 'S = √3 VL IL (VA)'), bi('न्यूट्रल धारा = असंतुलन का वेक्टर योग', 'Neutral current = vector sum of the imbalance')] },
    ],
    terms: [
      { t: bi('लाइन वोल्टता (VL)', 'Line voltage (VL)'), d: bi('दो लाइन तारों के बीच वोल्टता', 'Voltage between two line conductors') },
      { t: bi('फ़ेज़ वोल्टता (Vph)', 'Phase voltage (Vph)'), d: bi('एक कला (लाइन-न्यूट्रल या वाइंडिंग) की वोल्टता', 'Voltage of one phase (line-neutral or winding)') },
      { t: bi('लाइन धारा (IL)', 'Line current (IL)'), d: bi('लाइन तार में बहने वाली धारा', 'Current in a line conductor') },
      { t: bi('कला-क्रम', 'Phase sequence'), d: bi('कलाओं के शिखर आने का क्रम (RYB)', 'Order in which phases peak (RYB)') },
      { t: bi('न्यूट्रल', 'Neutral'), d: bi('स्टार का साझा बिंदु; असंतुलन धारा लौटाता है', 'Common star point; returns imbalance current') },
      { t: bi('संतुलित लोड', 'Balanced load'), d: bi('तीनों कलाओं पर समान लोड', 'Equal load on all three phases') },
      { t: bi('√3 कारक', '√3 factor'), d: bi('लाइन व फ़ेज़ मानों को जोड़ने वाला 1.732', '1.732, linking line and phase values') },
    ],
    facts: [
      { label: bi('मानक लाइन वोल्टता', 'Standard line voltage'), value: '400 V' },
      { label: bi('मानक फ़ेज़ वोल्टता', 'Standard phase voltage'), value: '230 V' },
      { label: bi('√3 कारक', '√3 factor'), value: '1.732' },
      { label: bi('कला-अंतर', 'Phase displacement'), value: '120°' },
    ],
    formulas: [
      { name: bi('स्टार वोल्टता', 'Star voltage'), expr: 'VL = √3 × Vph ; IL = Iph', note: bi('400 = √3 × 230', '400 = √3 × 230') },
      { name: bi('डेल्टा धारा', 'Delta current'), expr: 'IL = √3 × Iph ; VL = Vph', note: bi('डेल्टा में न्यूट्रल नहीं', 'No neutral in delta') },
      { name: bi('थ्री-फ़ेज़ शक्ति', 'Three-phase power'), expr: 'P = √3 × VL × IL × cos φ', note: bi('संतुलित लोड के लिए', 'For a balanced load') },
    ],
  },
  practice: [
    { task: bi('फ़ेज़-सीक्वेंस मीटर से सप्लाई का कला-क्रम (RYB) जाँचें।', 'Check the phase sequence (RYB) of a supply with a phase-sequence meter.'), tools: bi('फ़ेज़-सीक्वेंस मीटर', 'Phase-sequence meter') },
    { task: bi('एक स्टार-कनेक्टेड लोड पर लाइन व फ़ेज़ वोल्टता दोनों मापें और √3 संबंध सत्यापित करें।', 'Measure both line and phase voltage on a star-connected load and verify the √3 relationship.'), tools: bi('मल्टीमीटर', 'Multimeter') },
    { task: bi('एक डेल्टा-कनेक्टेड लोड पर लाइन व फ़ेज़ धारा मापें और √3 संबंध सत्यापित करें।', 'Measure line and phase current on a delta-connected load and verify the √3 relationship.'), tools: bi('क्लैंप मीटर', 'Clamp meter') },
    { task: bi('असंतुलित थ्री-फ़ेज़ लोड पर न्यूट्रल धारा मापें और संतुलन का प्रभाव देखें।', 'Measure the neutral current on an unbalanced three-phase load and observe the effect of balancing.'), tools: bi('क्लैंप मीटर', 'Clamp meter') },
  ],
  quiz: [
    { q: bi('स्टार कनेक्शन में लाइन वोल्टता फ़ेज़ वोल्टता से कितनी गुना होती है?', 'In star, line voltage is how many times phase voltage?'), o: [bi('बराबर', 'equal'), bi('√3 गुना', '√3 times'), bi('3 गुना', '3 times'), bi('1/√3 गुना', '1/√3 times')], a: 1, why: bi('स्टार में VL = √3 × Vph।', 'In star VL = √3 × Vph.') },
    { q: bi('230 V फ़ेज़ वोल्टता पर स्टार लाइन वोल्टता लगभग?', 'At 230 V phase, the star line voltage is about?'), o: [bi('230 V', '230 V'), bi('325 V', '325 V'), bi('400 V', '400 V'), bi('690 V', '690 V')], a: 2, why: bi('√3 × 230 ≈ 400 V।', '√3 × 230 ≈ 400 V.') },
    { q: bi('डेल्टा कनेक्शन में लाइन धारा फ़ेज़ धारा से…', 'In delta, line current compared to phase current is…'), o: [bi('बराबर', 'equal'), bi('√3 गुना', '√3 times'), bi('1/3', 'one third'), bi('3 गुना', '3 times')], a: 1, why: bi('डेल्टा में IL = √3 × Iph।', 'In delta IL = √3 × Iph.') },
    { q: bi('संतुलित स्टार लोड में न्यूट्रल धारा लगभग?', 'In a balanced star load, the neutral current is about?'), o: [bi('शून्य', 'zero'), bi('लाइन धारा के बराबर', 'equal to line current'), bi('√3 × लाइन धारा', '√3 × line current'), bi('अनंत', 'infinite')], a: 0, why: bi('संतुलित होने पर तीनों धाराओं का वेक्टर योग शून्य।', 'When balanced the vector sum of the three currents is zero.') },
    { q: bi('400 V, 10 A, PF 0.85 पर थ्री-फ़ेज़ शक्ति?', 'Three-phase power at 400 V, 10 A, PF 0.85?'), o: [bi('3400 W', '3400 W'), bi('5890 W', '5890 W'), bi('4000 W', '4000 W'), bi('6928 W', '6928 W')], a: 1, why: bi('P = √3 × 400 × 10 × 0.85 ≈ 5890 W।', 'P = √3 × 400 × 10 × 0.85 ≈ 5890 W.') },
  ],
  apply: [
    { title: bi('मोटर उल्टी घूम रही है', 'Motor runs backwards'), situation: bi('एक नई थ्री-फ़ेज़ मोटर गलत दिशा में घूम रही है। सबसे तेज़ व सही सुधार?', 'A newly installed three-phase motor runs the wrong way. The quickest correct fix?'), o: [bi('किन्हीं दो फ़ेज़ तारों को आपस में बदलना', 'Swap any two of the phase conductors'), bi('न्यूट्रल जोड़ना', 'Add a neutral'), bi('वोल्टता बढ़ाना', 'Increase the voltage')], a: 0, why: bi('दो फ़ेज़ बदलने से कला-क्रम उलटता है और घूर्णन दिशा बदल जाती है।', 'Swapping two phases reverses the sequence and the direction of rotation.') },
    { title: bi('न्यूट्रल बहुत गरम', 'Neutral running hot'), situation: bi('एक वितरण बोर्ड में न्यूट्रल तार फ़ेज़ तारों से अधिक गरम है। सबसे संभावित कारण?', 'In a distribution board the neutral is hotter than the phases. Most likely cause?'), o: [bi('लोड तीनों कलाओं पर बुरी तरह असंतुलित है', 'The load is badly unbalanced across the phases'), bi('वोल्टता कम है', 'The voltage is low'), bi('आवृत्ति अधिक है', 'The frequency is high')], a: 0, why: bi('असंतुलन से न्यूट्रल में बड़ी वापसी धारा बहती है; लोड को संतुलित करें।', 'Imbalance drives a large return current in the neutral; balance the load.') },
    { title: bi('230 व 400 दोनों चाहिए', 'Need both 230 and 400'), situation: bi('एक शॉप में लाइटिंग (230 V) और एक थ्री-फ़ेज़ मशीन (400 V) दोनों चाहिए। कौन-सा कनेक्शन?', 'A shop needs both lighting (230 V) and a three-phase machine (400 V). Which connection?'), o: [bi('न्यूट्रल सहित स्टार (चार-तार)', 'Star with neutral (four-wire)'), bi('बिना न्यूट्रल डेल्टा', 'Delta without neutral'), bi('सिंगल-फ़ेज़ ही पर्याप्त', 'Single-phase is enough')], a: 0, why: bi('चार-तार स्टार से फ़ेज़-न्यूट्रल 230 V और फ़ेज़-फ़ेज़ 400 V दोनों मिलते हैं।', 'Four-wire star gives 230 V phase-neutral and 400 V phase-phase.') },
  ],
  safety: [
    bi('थ्री-फ़ेज़ पर काम से पहले तीनों कलाओं को आइसोलेट करें और हर एक को मृत सिद्ध करें।', 'Before working on three-phase, isolate all three phases and prove each one dead.'),
    bi('400 V फ़ेज़-फ़ेज़ 230 V से अधिक ख़तरनाक है — दूरी व इन्सुलेशन बढ़ाएँ।', '400 V phase-to-phase is more dangerous than 230 V — increase clearance and insulation.'),
    bi('न्यूट्रल को कभी आइसोलेटर से नहीं तोड़ें जब फ़ेज़ जीवित हों।', 'Never break the neutral while the phases are live.'),
    bi('कला-क्रम की पुष्टि किए बिना घूर्णन-संवेदनशील उपकरण न चलाएँ।', 'Do not run rotation-sensitive equipment without confirming phase sequence.'),
  ],
  review: [
    bi('थ्री-फ़ेज़ में तीन तरंगें 120° अलग; स्व-घूर्णन क्षेत्र बनाती हैं।', 'Three-phase has three waves 120° apart; it makes a self-rotating field.'),
    bi('स्टार: VL = √3 Vph, IL = Iph (400/230 V)।', 'Star: VL = √3 Vph, IL = Iph (400/230 V).'),
    bi('डेल्टा: VL = Vph, IL = √3 Iph; कोई न्यूट्रल नहीं।', 'Delta: VL = Vph, IL = √3 Iph; no neutral.'),
    bi('P = √3 VL IL cos φ (संतुलित लोड)।', 'P = √3 VL IL cos φ (balanced load).'),
    bi('संतुलित लोड पर न्यूट्रल धारा ≈ 0; दो फ़ेज़ बदलने से दिशा उलटती है।', 'Balanced load → neutral ≈ 0; swap two phases to reverse direction.'),
  ],
};
