import { bi, type Unit } from './types';

export const unit10: Unit = {
  id: 10, track: 'B', icon: 'solar',
  title: bi('सोलर PV व बैटरी सिस्टम', 'Solar PV and Battery Systems'),
  tagline: bi('सीरीज़ से वोल्टता, पैरलल से धारा — स्ट्रिंग व बैंक साइज़ करें।', 'Series adds voltage, parallel adds current — size the string and the bank.'),
  objectives: [
    bi('सोलर मॉड्यूल के Voc, Vmp, Imp, Pmp पढ़ना', 'Read a module’s Voc, Vmp, Imp, Pmp'),
    bi('सीरीज़/पैरलल जोड़ से ऐरे की वोल्टता व धारा निकालना', 'Work out array voltage and current from series/parallel'),
    bi('स्ट्रिंग को इन्वर्टर की MPPT विंडो में रखना', 'Keep a string within the inverter MPPT window'),
    bi('बैटरी बैंक का Ah आवश्यकता के अनुसार साइज़ करना', 'Size a battery bank in Ah for the requirement'),
  ],
  topics: [
    bi('PV मॉड्यूल पैरामीटर व STC', 'PV module parameters and STC'),
    bi('सीरीज़ व पैरलल ऐरे; MPPT विंडो', 'Series and parallel arrays; MPPT window'),
    bi('बैटरी बैंक: Ah, DoD, स्वायत्तता', 'Battery bank: Ah, DoD, autonomy'),
    bi('तापमान-डिरेट व सुरक्षा', 'Temperature derate and safety'),
  ],
  watch: [
    { title: bi('मॉड्यूल के मान', 'The module ratings'), text: bi('हर सोलर मॉड्यूल पर मानक परीक्षण दशा (STC) पर Voc (खुला-सर्किट वोल्टता), Vmp व Imp (अधिकतम-शक्ति बिंदु) और Pmp (= Vmp × Imp) दिए होते हैं। ये ऐरे डिज़ाइन का आधार हैं।', 'Every solar module is marked at standard test conditions (STC) with Voc (open-circuit voltage), Vmp and Imp (maximum-power point) and Pmp (= Vmp × Imp). These are the basis of array design.') },
    { title: bi('सीरीज़ बनाम पैरलल', 'Series versus parallel'), text: bi('मॉड्यूल सीरीज़ में जोड़ने पर वोल्टता जुड़ती है, धारा वही रहती है; पैरलल में धारा जुड़ती है, वोल्टता वही। सीरीज़ का समूह "स्ट्रिंग" कहलाता है।', 'Connecting modules in series adds voltage with current unchanged; in parallel current adds with voltage unchanged. A series group is called a "string".') },
    { title: bi('MPPT विंडो', 'The MPPT window'), text: bi('इन्वर्टर एक वोल्टता-परास (MPPT विंडो) में ही अधिकतम शक्ति निकाल पाता है। स्ट्रिंग की वोल्टता ठंड में बढ़े Voc पर भी अधिकतम से नीचे और गर्मी में Vmp पर भी न्यूनतम से ऊपर रहनी चाहिए।', 'An inverter extracts maximum power only within a voltage range (the MPPT window). The string voltage must stay below the maximum even at cold-boosted Voc, and above the minimum even at hot Vmp.') },
    { title: bi('बैटरी बैंक', 'The battery bank'), text: bi('ऑफ़-ग्रिड में बैटरी रात व बादल के लिए ऊर्जा रखती है। आवश्यक Ah = (दैनिक Wh × स्वायत्तता दिन) ÷ (बैंक वोल्टता × उपयोग-योग्य DoD)। गहरे डिस्चार्ज से बैटरी जल्दी ख़राब होती है।', 'Off-grid, the battery stores energy for night and cloud. Required Ah = (daily Wh × days of autonomy) ÷ (bank voltage × usable DoD). Deep discharge shortens battery life.') },
  ],
  read: {
    sections: [
      { h: bi('मॉड्यूल को समझना', 'Understanding the module'), p: bi('मानक परीक्षण दशा (STC: 1000 W/m², 25°C) पर मॉड्यूल के मान दिए होते हैं। Voc वह वोल्टता है जब कोई लोड न हो; Isc शॉर्ट-सर्किट धारा; Vmp व Imp वह बिंदु जहाँ शक्ति अधिकतम है; Pmp = Vmp × Imp। वास्तविक उत्पादन धूप, कोण और तापमान पर निर्भर करता है।', 'Module ratings are given at standard test conditions (STC: 1000 W/m², 25°C). Voc is the voltage with no load; Isc the short-circuit current; Vmp and Imp the point of maximum power; Pmp = Vmp × Imp. Actual output depends on sunlight, angle and temperature.') },
      { h: bi('ऐरे जोड़ना', 'Wiring the array'), p: bi('सीरीज़ स्ट्रिंग में n मॉड्यूल की वोल्टता = n × Vmp और धारा = Imp। कई स्ट्रिंग पैरलल में जोड़ने पर कुल धारा = स्ट्रिंगों की संख्या × Imp, वोल्टता वही। कुल ऐरे शक्ति = मॉड्यूल संख्या × Pmp।', 'In a series string of n modules the voltage = n × Vmp and current = Imp. Several strings in parallel give total current = number of strings × Imp, at the same voltage. Total array power = number of modules × Pmp.'),
        bullets: [bi('सीरीज़: वोल्टता जुड़ती, धारा वही', 'Series: voltage adds, current unchanged'), bi('पैरलल: धारा जुड़ती, वोल्टता वही', 'Parallel: current adds, voltage unchanged'), bi('ऐरे शक्ति = मॉड्यूल × Pmp', 'Array power = modules × Pmp')] },
      { h: bi('MPPT विंडो व तापमान', 'MPPT window and temperature'), p: bi('ठंड में सेल की वोल्टता बढ़ती है, इसलिए सबसे ठंडे दिन का Voc इन्वर्टर की अधिकतम DC वोल्टता से कम होना चाहिए; गर्मी में Vmp घटती है, इसलिए सबसे गर्म स्थिति का स्ट्रिंग Vmp MPPT विंडो की न्यूनतम से ऊपर रहे। इन दोनों सीमाओं से स्ट्रिंग में मॉड्यूलों की संख्या तय होती है।', 'In the cold the cell voltage rises, so the coldest-day Voc must stay below the inverter’s maximum DC voltage; in the heat Vmp falls, so the hottest-case string Vmp must stay above the MPPT window minimum. These two limits set how many modules a string may have.') },
      { h: bi('बैटरी बैंक साइज़िंग', 'Sizing the battery bank'), p: bi('दैनिक ऊर्जा Wh = लोड W × घंटे। आवश्यक बैंक Ah = (Wh × स्वायत्तता दिन) ÷ (बैंक वोल्टता × उपयोग-योग्य DoD)। उदाहरण: 1200 Wh/दिन, 2 दिन स्वायत्तता, 48 V बैंक, DoD 0.5 → Ah = (1200 × 2)/(48 × 0.5) = 100 Ah। लेड-एसिड का DoD 50%, लिथियम का 80–90% तक लिया जाता है।', 'Daily energy Wh = load W × hours. Required bank Ah = (Wh × days of autonomy) ÷ (bank voltage × usable DoD). Example: 1200 Wh/day, 2 days autonomy, 48 V bank, DoD 0.5 → Ah = (1200 × 2)/(48 × 0.5) = 100 Ah. Lead-acid is taken at 50% DoD, lithium at 80–90%.') },
    ],
    terms: [
      { t: bi('Voc', 'Voc'), d: bi('खुला-सर्किट वोल्टता (कोई लोड नहीं)', 'Open-circuit voltage (no load)') },
      { t: bi('Vmp / Imp', 'Vmp / Imp'), d: bi('अधिकतम-शक्ति बिंदु की वोल्टता/धारा', 'Voltage/current at the maximum-power point') },
      { t: bi('Pmp', 'Pmp'), d: bi('अधिकतम शक्ति = Vmp × Imp', 'Maximum power = Vmp × Imp') },
      { t: bi('स्ट्रिंग', 'String'), d: bi('सीरीज़ में जुड़े मॉड्यूलों का समूह', 'A series group of modules') },
      { t: bi('MPPT', 'MPPT'), d: bi('अधिकतम-शक्ति-बिंदु ट्रैकिंग; इसकी वोल्टता-विंडो', 'Maximum-power-point tracking; its voltage window') },
      { t: bi('DoD', 'DoD'), d: bi('डिस्चार्ज की गहराई (उपयोग-योग्य अंश)', 'Depth of discharge (usable fraction)') },
      { t: bi('स्वायत्तता', 'Autonomy'), d: bi('बिना चार्ज चलने के दिन', 'Days of running without charge') },
    ],
    facts: [
      { label: bi('STC शर्तें', 'STC conditions'), value: '1000 W/m², 25°C' },
      { label: bi('सीरीज़ जोड़', 'Series combine'), value: bi('वोल्टता जुड़ती है', 'voltages add') },
      { label: bi('पैरलल जोड़', 'Parallel combine'), value: bi('धाराएँ जुड़ती हैं', 'currents add') },
      { label: bi('लेड-एसिड DoD', 'Lead-acid DoD'), value: '≈ 50 %' },
    ],
    formulas: [
      { name: bi('स्ट्रिंग वोल्टता', 'String voltage'), expr: 'V(string) = n × Vmp', note: bi('n = सीरीज़ मॉड्यूल', 'n = series modules') },
      { name: bi('ऐरे शक्ति', 'Array power'), expr: 'P = (no. of modules) × Pmp', note: bi('Pmp = Vmp × Imp', 'Pmp = Vmp × Imp') },
      { name: bi('बैटरी बैंक', 'Battery bank'), expr: 'Ah = (Wh × days) / (V × DoD)', note: bi('उपयोग-योग्य DoD से', 'With usable DoD') },
    ],
  },
  practice: [
    { task: bi('एक सोलर मॉड्यूल की डेटा-शीट से Voc, Vmp, Imp, Pmp पढ़ें और Pmp = Vmp × Imp सत्यापित करें।', 'Read Voc, Vmp, Imp, Pmp from a module datasheet and verify Pmp = Vmp × Imp.'), tools: bi('डेटा-शीट, कैलकुलेटर', 'Datasheet, calculator') },
    { task: bi('मल्टीमीटर से एक स्ट्रिंग की Voc मापें और मॉड्यूल-संख्या × Voc से मिलान करें।', 'Measure a string’s Voc with a multimeter and compare with modules × Voc.'), tools: bi('मल्टीमीटर', 'Multimeter') },
    { task: bi('दिए गए इन्वर्टर की MPPT विंडो के भीतर स्ट्रिंग में अधिकतम मॉड्यूल-संख्या निकालें।', 'Work out the maximum modules per string within a given inverter’s MPPT window.'), tools: bi('इन्वर्टर डेटा, कैलकुलेटर', 'Inverter data, calculator') },
    { task: bi('दिए गए दैनिक लोड व स्वायत्तता के लिए बैटरी बैंक Ah की गणना करें।', 'Calculate the battery-bank Ah for a given daily load and autonomy.'), tools: bi('कैलकुलेटर', 'Calculator') },
  ],
  quiz: [
    { q: bi('दो समान मॉड्यूल सीरीज़ में जोड़ने पर क्या जुड़ता है?', 'Two identical modules in series add their…'), o: [bi('धारा', 'current'), bi('वोल्टता', 'voltage'), bi('शक्ति घटती है', 'power falls'), bi('कुछ नहीं', 'nothing')], a: 1, why: bi('सीरीज़ में वोल्टता जुड़ती है, धारा वही रहती है।', 'In series voltage adds, current stays the same.') },
    { q: bi('Vmp 30 V, Imp 10 A मॉड्यूल का Pmp?', 'A module with Vmp 30 V, Imp 10 A has Pmp?'), o: [bi('3 W', '3 W'), bi('40 W', '40 W'), bi('300 W', '300 W'), bi('330 W', '330 W')], a: 2, why: bi('Pmp = Vmp × Imp = 30 × 10 = 300 W।', 'Pmp = Vmp × Imp = 30 × 10 = 300 W.') },
    { q: bi('दो स्ट्रिंग पैरलल में जोड़ने पर…', 'Two strings in parallel give…'), o: [bi('वोल्टता दोगुनी', 'double the voltage'), bi('धारा दोगुनी', 'double the current'), bi('दोनों दोगुने', 'both double'), bi('कुछ नहीं बदलता', 'no change')], a: 1, why: bi('पैरलल में धारा जुड़ती है, वोल्टता वही।', 'In parallel current adds, voltage stays the same.') },
    { q: bi('ठंडे मौसम में किस सीमा की जाँच ज़रूरी है?', 'In cold weather, which limit must be checked?'), o: [bi('स्ट्रिंग Voc इन्वर्टर की अधिकतम DC वोल्टता से नीचे', 'string Voc below the inverter max DC voltage'), bi('धारा दोगुनी', 'current doubles'), bi('बैटरी DoD', 'battery DoD'), bi('आवृत्ति', 'frequency')], a: 0, why: bi('ठंड में Voc बढ़ता है; इन्वर्टर की अधिकतम वोल्टता पार नहीं होनी चाहिए।', 'Cold boosts Voc; it must not exceed the inverter maximum.') },
    { q: bi('1000 Wh/दिन, 1 दिन स्वायत्तता, 24 V, DoD 0.5 — बैंक Ah?', '1000 Wh/day, 1 day autonomy, 24 V, DoD 0.5 — bank Ah?'), o: [bi('≈ 42 Ah', '≈ 42 Ah'), bi('≈ 83 Ah', '≈ 83 Ah'), bi('≈ 21 Ah', '≈ 21 Ah'), bi('≈ 125 Ah', '≈ 125 Ah')], a: 1, why: bi('Ah = (1000 × 1)/(24 × 0.5) ≈ 83 Ah।', 'Ah = (1000 × 1)/(24 × 0.5) ≈ 83 Ah.') },
  ],
  apply: [
    { title: bi('ठंड में इन्वर्टर ट्रिप', 'Inverter trips in the cold'), situation: bi('एक PV स्ट्रिंग सर्दी की ठंडी सुबह इन्वर्टर को ओवर-वोल्टेज पर बंद कर देती है। कारण व उपाय?', 'A PV string shuts the inverter on over-voltage on a cold winter morning. Cause and fix?'), o: [bi('ठंड में Voc बढ़ा — स्ट्रिंग में एक मॉड्यूल कम करें', 'Cold boosted Voc — remove a module from the string'), bi('बैटरी छोटी है', 'the battery is small'), bi('PF कम है', 'the PF is low')], a: 0, why: bi('ठंड में बढ़ा Voc इन्वर्टर की अधिकतम DC वोल्टता पार कर गया; स्ट्रिंग छोटी करें।', 'Cold-boosted Voc exceeded the inverter max DC voltage; shorten the string.') },
    { title: bi('बैटरी जल्दी ख़राब', 'Battery wears out fast'), situation: bi('एक ऑफ़-ग्रिड लेड-एसिड बैंक हर रात लगभग पूरा खाली हो जाता है और जल्दी ख़राब हो रहा है। सबसे अच्छा सुधार?', 'An off-grid lead-acid bank is drained almost fully each night and is failing early. Best fix?'), o: [bi('बैंक की Ah बढ़ाकर DoD ~50% तक सीमित करना', 'Increase bank Ah so DoD stays around 50%'), bi('वोल्टता बढ़ाना', 'raise the voltage'), bi('रोज़ और गहरा डिस्चार्ज करना', 'discharge deeper each day')], a: 0, why: bi('गहरा डिस्चार्ज लेड-एसिड जीवन घटाता है; बड़ा बैंक DoD सीमित रखता है।', 'Deep discharge shortens lead-acid life; a bigger bank limits DoD.') },
    { title: bi('दोपहर में कम उत्पादन', 'Low output at midday'), situation: bi('एक छत का ऐरे गर्म दोपहर में अपेक्षा से कम शक्ति देता है, जबकि धूप तेज़ है। सबसे संभावित कारण?', 'A roof array gives less than expected power on a hot midday, though the sun is strong. Most likely cause?'), o: [bi('उच्च तापमान से Vmp/दक्षता घटना (तापमान-डिरेट)', 'High temperature lowers Vmp/efficiency (temperature derate)'), bi('बहुत अधिक धूप हानिकारक है', 'too much sun is harmful'), bi('MPPT बंद हो गया', 'MPPT switched off')], a: 0, why: bi('सेल तापमान बढ़ने पर वोल्टता व शक्ति घटती है; यह सामान्य तापमान-डिरेट है।', 'As cell temperature rises, voltage and power fall; this is normal temperature derate.') },
  ],
  safety: [
    bi('PV ऐरे धूप में हमेशा जीवित रहता है — उसे "बंद" नहीं किया जा सकता; DC आइसोलेटर व सावधानी से काम करें।', 'A PV array is always live in daylight — it cannot be "switched off"; use the DC isolator and work with care.'),
    bi('DC आर्क बुझता नहीं; सही DC-रेटेड आइसोलेटर, फ़्यूज़ व कनेक्टर उपयोग करें।', 'DC arcs do not self-extinguish; use proper DC-rated isolators, fuses and connectors.'),
    bi('बैटरियाँ भारी शॉर्ट-सर्किट धारा व (लेड-एसिड में) विस्फोटक गैस दे सकती हैं — हवादार रखें, औज़ार इन्सुलेट करें।', 'Batteries can deliver huge short-circuit current and (lead-acid) explosive gas — ventilate and insulate tools.'),
    bi('छत पर काम में गिरने से बचाव व उपयुक्त PPE अनिवार्य।', 'Roof work needs fall protection and proper PPE.'),
  ],
  review: [
    bi('मॉड्यूल STC पर Voc, Vmp, Imp, Pmp देता है; Pmp = Vmp × Imp।', 'A module gives Voc, Vmp, Imp, Pmp at STC; Pmp = Vmp × Imp.'),
    bi('सीरीज़ = वोल्टता जुड़ती; पैरलल = धारा जुड़ती।', 'Series = voltages add; parallel = currents add.'),
    bi('स्ट्रिंग को इन्वर्टर की MPPT विंडो में रखें; ठंड में Voc जाँचें।', 'Keep the string in the inverter MPPT window; check Voc in the cold.'),
    bi('बैंक Ah = (Wh × दिन)/(V × DoD)।', 'Bank Ah = (Wh × days)/(V × DoD).'),
    bi('PV दिन में हमेशा जीवित; DC आर्क खतरनाक।', 'PV is always live in daylight; DC arcs are dangerous.'),
  ],
};
