import { bi, type Unit } from './types';

export const unit09: Unit = {
  id: 9, track: 'B', icon: 'meter',
  title: bi('मापन व मीटरिंग', 'Instrumentation and Metering'),
  tagline: bi('CT/PT अनुपात, एनर्जी मीटर और पावर क्वालिटी।', 'CT/PT ratios, the energy meter and power quality.'),
  objectives: [
    bi('CT व PT का उद्देश्य और अनुपात समझना', 'Understand the purpose and ratio of CTs and PTs'),
    bi('CT सेकंडरी को कभी खुला न छोड़ने का कारण जानना', 'Know why a CT secondary must never be open-circuited'),
    bi('एनर्जी मीटर से kWh और मीटर-स्थिरांक पढ़ना', 'Read kWh and the meter constant from an energy meter'),
    bi('हार्मोनिक्स व THD की मूल बात समझना', 'Understand the basics of harmonics and THD'),
  ],
  topics: [
    bi('करंट ट्रांसफ़ॉर्मर (CT) व पोटेंशियल ट्रांसफ़ॉर्मर (PT)', 'Current transformer (CT) and potential transformer (PT)'),
    bi('एनर्जी मीटर: kWh, मीटर-स्थिरांक', 'Energy meter: kWh, meter constant'),
    bi('थ्री-फ़ेज़ ऊर्जा मापन', 'Three-phase energy measurement'),
    bi('पावर क्वालिटी: हार्मोनिक्स, THD', 'Power quality: harmonics, THD'),
  ],
  watch: [
    { title: bi('बड़ी धारा को छोटा करना', 'Scaling a large current down'), text: bi('करंट ट्रांसफ़ॉर्मर (CT) प्राथमिक की बड़ी धारा को एक छोटे, मानक सेकंडरी (आमतौर पर 5 A या 1 A) में बदल देता है, जिसे मीटर सुरक्षित रूप से पढ़ सकता है। 100/5 CT 100 A को 5 A में बदलता है।', 'A current transformer (CT) scales a large primary current down to a small, standard secondary (usually 5 A or 1 A) that a meter can safely read. A 100/5 CT turns 100 A into 5 A.') },
    { title: bi('CT सेकंडरी कभी खुला नहीं', 'Never open a CT secondary'), text: bi('यदि CT की सेकंडरी खुली रह जाए जबकि प्राथमिक में धारा बह रही हो, तो सेकंडरी में बहुत ऊँची, खतरनाक वोल्टता उभर आती है। काम से पहले सेकंडरी को शॉर्ट करें।', 'If a CT secondary is left open while primary current flows, a very high, dangerous voltage appears across it. Short the secondary before working on it.') },
    { title: bi('एनर्जी मीटर', 'The energy meter'), text: bi('एनर्जी मीटर समय के साथ शक्ति को जोड़कर kWh (यूनिट) मापता है। उसका मीटर-स्थिरांक (impulses/kWh) बताता है कि हर यूनिट पर LED कितनी बार झपकती है — इससे खपत सत्यापित होती है।', 'An energy meter adds up power over time to measure kWh (units). Its meter constant (impulses/kWh) tells how many times the LED flashes per unit — letting you verify consumption.') },
    { title: bi('पावर क्वालिटी', 'Power quality'), text: bi('VFD व इलेक्ट्रॉनिक लोड हार्मोनिक्स बनाते हैं — आधार आवृत्ति के गुणक। कुल हार्मोनिक विकृति (THD) बताती है तरंग कितनी विकृत है; अधिक THD ऊष्मा, न्यूट्रल अधिभार व मीटरिंग त्रुटि देता है।', 'VFDs and electronic loads create harmonics — multiples of the fundamental. Total harmonic distortion (THD) tells how distorted the wave is; high THD causes heating, neutral overload and metering error.') },
  ],
  read: {
    sections: [
      { h: bi('इंस्ट्रूमेंट ट्रांसफ़ॉर्मर', 'Instrument transformers'), p: bi('उच्च धारा व वोल्टता को सीधे मीटर में डालना असुरक्षित है। करंट ट्रांसफ़ॉर्मर (CT) धारा को और पोटेंशियल ट्रांसफ़ॉर्मर (PT) वोल्टता को मानक, सुरक्षित मान में घटाते हैं और मीटर को जीवित भाग से अलग (isolate) रखते हैं। वास्तविक मान = मापा मान × अनुपात।', 'Feeding high current and voltage straight into a meter is unsafe. A current transformer (CT) scales current and a potential transformer (PT) scales voltage down to standard, safe values, and isolates the meter from live parts. Actual value = measured value × ratio.') },
      { h: bi('CT अनुपात व सुरक्षा', 'CT ratio and safety'), p: bi('CT अनुपात प्राथमिक/सेकंडरी होता है, जैसे 100/5 (अनुपात 20)। मीटर पर पढ़ी 3 A का अर्थ है वास्तविक 3 × 20 = 60 A। CT सेकंडरी को कभी खुला न छोड़ें — खुला रहने पर कोर संतृप्त होकर स्पाइक वोल्टता देता है जो घातक हो सकती है; काम से पहले शॉर्टिंग लिंक लगाएँ।', 'A CT ratio is primary/secondary, e.g. 100/5 (ratio 20). A 3 A reading means an actual 3 × 20 = 60 A. Never leave a CT secondary open — the core saturates and produces spike voltages that can be lethal; fit a shorting link before working.'),
        bullets: [bi('वास्तविक धारा = सेकंडरी × CT अनुपात', 'Actual current = secondary × CT ratio'), bi('CT सेकंडरी हमेशा लोड या शॉर्ट पर', 'CT secondary always on a burden or short'), bi('PT वोल्टता को घटाकर मीटर तक लाता है', 'PT scales voltage down to the meter')] },
      { h: bi('ऊर्जा मापन', 'Energy measurement'), p: bi('शक्ति P = V × I × cos φ (थ्री-फ़ेज़ में √3 सहित); ऊर्जा = शक्ति × समय, kWh में। मीटर इसे लगातार जोड़ता है। मीटर-स्थिरांक (जैसे 1600 imp/kWh) से आप मापी LED-झपक गिनकर खपत की जाँच कर सकते हैं: kWh = गिनी झपक / स्थिरांक।', 'Power P = V × I × cos φ (with √3 in three-phase); energy = power × time, in kWh. The meter continuously accumulates this. From the meter constant (e.g. 1600 imp/kWh) you can verify consumption by counting LED flashes: kWh = flashes counted / constant.') },
      { h: bi('हार्मोनिक्स व THD', 'Harmonics and THD'), p: bi('अरैखिक लोड (VFD, SMPS, LED ड्राइवर) धारा को विकृत करते हैं, जिससे आधार के गुणक (3री, 5वीं, 7वीं हार्मोनिक) बनते हैं। THD इन सबका आधार से अनुपात है। उच्च हार्मोनिक्स न्यूट्रल व ट्रांसफ़ॉर्मर को गरम करते हैं और साधारण मीटर में त्रुटि लाते हैं — इसलिए True-RMS मीटर उपयोग करें।', 'Non-linear loads (VFDs, SMPS, LED drivers) distort current, creating multiples of the fundamental (3rd, 5th, 7th harmonics). THD is their ratio to the fundamental. High harmonics heat the neutral and transformer and cause error in ordinary meters — so use a True-RMS meter.') },
    ],
    terms: [
      { t: bi('CT', 'CT'), d: bi('करंट ट्रांसफ़ॉर्मर; धारा को घटाता है', 'Current transformer; scales current down') },
      { t: bi('PT', 'PT'), d: bi('पोटेंशियल ट्रांसफ़ॉर्मर; वोल्टता को घटाता है', 'Potential transformer; scales voltage down') },
      { t: bi('CT अनुपात', 'CT ratio'), d: bi('प्राथमिक/सेकंडरी, जैसे 100/5', 'Primary/secondary, e.g. 100/5') },
      { t: bi('मीटर-स्थिरांक', 'Meter constant'), d: bi('impulses प्रति kWh', 'Impulses per kWh') },
      { t: bi('kWh', 'kWh'), d: bi('ऊर्जा की यूनिट (शक्ति × समय)', 'Unit of energy (power × time)') },
      { t: bi('हार्मोनिक्स', 'Harmonics'), d: bi('आधार आवृत्ति के पूर्णांक गुणक', 'Integer multiples of the fundamental') },
      { t: bi('THD', 'THD'), d: bi('कुल हार्मोनिक विकृति (%)', 'Total harmonic distortion (%)') },
    ],
    facts: [
      { label: bi('CT मानक सेकंडरी', 'CT standard secondary'), value: '5 A या 1 A' },
      { label: bi('वास्तविक धारा', 'Actual current'), value: bi('सेकंडरी × अनुपात', 'secondary × ratio') },
      { label: bi('विशिष्ट मीटर-स्थिरांक', 'Typical meter constant'), value: '1600 imp/kWh' },
      { label: bi('CT सेकंडरी नियम', 'CT secondary rule'), value: bi('कभी खुला न छोड़ें', 'never leave open') },
    ],
    formulas: [
      { name: bi('वास्तविक धारा', 'Actual current'), expr: 'I(primary) = I(secondary) × CT ratio', note: bi('100/5 → अनुपात 20', '100/5 → ratio 20') },
      { name: bi('ऊर्जा', 'Energy'), expr: 'kWh = kW × hours', note: bi('मीटर समय पर जोड़ता है', 'The meter integrates over time') },
      { name: bi('मीटर-जाँच', 'Meter check'), expr: 'kWh = impulses counted / constant', note: bi('impulses/kWh से', 'From impulses/kWh') },
    ],
  },
  practice: [
    { task: bi('एक CT की नेमप्लेट से अनुपात पढ़ें और सेकंडरी धारा से प्राथमिक धारा निकालें।', 'Read the ratio from a CT nameplate and work out primary current from the secondary current.'), tools: bi('CT, क्लैंप मीटर', 'CT, clamp meter') },
    { task: bi('एनर्जी मीटर की LED-झपक गिनकर और मीटर-स्थिरांक से एक मिनट की खपत सत्यापित करें।', 'Verify one minute’s consumption by counting the energy-meter LED flashes and using the meter constant.'), tools: bi('एनर्जी मीटर, स्टॉपवॉच', 'Energy meter, stopwatch') },
    { task: bi('एक रैखिक और एक अरैखिक (VFD) लोड पर True-RMS मीटर से धारा मापें और अंतर देखें।', 'Measure current on a linear and a non-linear (VFD) load with a True-RMS meter and note the difference.'), tools: bi('True-RMS मीटर', 'True-RMS meter') },
    { task: bi('पावर-क्वालिटी एनालाइज़र पर एक लोड का THD पढ़ें और प्रमुख हार्मोनिक पहचानें।', 'Read a load’s THD on a power-quality analyser and identify the dominant harmonic.'), tools: bi('पावर-क्वालिटी एनालाइज़र', 'Power-quality analyser') },
  ],
  quiz: [
    { q: bi('100/5 CT पर मीटर 3 A दिखा रहा है — वास्तविक प्राथमिक धारा?', 'A 100/5 CT shows 3 A on the meter — actual primary current?'), o: [bi('3 A', '3 A'), bi('15 A', '15 A'), bi('60 A', '60 A'), bi('100 A', '100 A')], a: 2, why: bi('अनुपात 100/5 = 20; 3 × 20 = 60 A।', 'Ratio 100/5 = 20; 3 × 20 = 60 A.') },
    { q: bi('CT की सेकंडरी को प्राथमिक जीवित रहते खुला छोड़ने पर क्या होता है?', 'Leaving a CT secondary open with the primary live causes…'), o: [bi('कुछ नहीं', 'nothing'), bi('खतरनाक उच्च वोल्टता', 'dangerous high voltage'), bi('धारा शून्य', 'zero current'), bi('PF सुधार', 'PF correction')], a: 1, why: bi('कोर संतृप्त होकर उच्च स्पाइक वोल्टता देता है — घातक हो सकता है।', 'The core saturates and produces high spike voltages — potentially lethal.') },
    { q: bi('एनर्जी मीटर किसमें मापता है?', 'An energy meter measures in…'), o: [bi('A', 'A'), bi('V', 'V'), bi('kWh', 'kWh'), bi('Ω', 'Ω')], a: 2, why: bi('ऊर्जा = शक्ति × समय, kWh में।', 'Energy = power × time, in kWh.') },
    { q: bi('मीटर-स्थिरांक किस इकाई में होता है?', 'The meter constant is in…'), o: [bi('impulses/kWh', 'impulses/kWh'), bi('A/V', 'A/V'), bi('Hz', 'Hz'), bi('kVAR', 'kVAR')], a: 0, why: bi('यह प्रति यूनिट LED-झपक की संख्या है।', 'It is the number of LED flashes per unit.') },
    { q: bi('अरैखिक लोड की सही धारा मापने के लिए कौन-सा मीटर?', 'Which meter reads non-linear load current correctly?'), o: [bi('औसत-पठन मीटर', 'an averaging meter'), bi('True-RMS मीटर', 'a True-RMS meter'), bi('एनालॉग मीटर', 'an analogue meter'), bi('मेगर', 'a megger')], a: 1, why: bi('विकृत तरंग का सही RMS केवल True-RMS मीटर देता है।', 'Only a True-RMS meter gives the correct RMS of a distorted wave.') },
  ],
  apply: [
    { title: bi('CT पर काम', 'Working on a CT'), situation: bi('एक जीवित फ़ीडर के CT सेकंडरी से मीटर हटाना है जबकि लोड चल रहा है। पहला कदम?', 'You must remove a meter from a live feeder’s CT secondary while load is running. First step?'), o: [bi('सेकंडरी पर शॉर्टिंग लिंक लगाना', 'Fit a shorting link across the secondary'), bi('सीधे मीटर हटा देना', 'Just remove the meter'), bi('वोल्टता बढ़ाना', 'Raise the voltage')], a: 0, why: bi('शॉर्टिंग लिंक खतरनाक खुली-सर्किट वोल्टता रोकता है।', 'A shorting link prevents the dangerous open-circuit voltage.') },
    { title: bi('बिल सत्यापन', 'Checking a bill'), situation: bi('एक ग्राहक को शक है कि उसका एनर्जी मीटर अधिक पढ़ रहा है। मौके पर सत्यापन का सबसे अच्छा तरीका?', 'A customer suspects the energy meter over-reads. Best on-site way to verify?'), o: [bi('मीटर-स्थिरांक से LED-झपक गिनकर ज्ञात लोड से मिलाना', 'Count LED flashes against the meter constant for a known load'), bi('मीटर हिलाना', 'Tap the meter'), bi('सप्लाई बंद करना', 'Switch off the supply')], a: 0, why: bi('ज्ञात लोड पर impulses/kWh से गणना कर वास्तविक पठन सत्यापित होता है।', 'For a known load, impulses/kWh lets you verify the reading.') },
    { title: bi('गरम न्यूट्रल, इलेक्ट्रॉनिक लोड', 'Hot neutral, electronic loads'), situation: bi('एक दफ़्तर में बहुत से कंप्यूटर/LED हैं और न्यूट्रल असामान्य रूप से गरम है, जबकि फ़ेज़ संतुलित हैं। कारण?', 'An office has many computers/LEDs and the neutral is unusually hot, though phases are balanced. Cause?'), o: [bi('तीसरी हार्मोनिक न्यूट्रल में जुड़ रही है', 'Third-harmonic currents add in the neutral'), bi('वोल्टता कम है', 'the voltage is low'), bi('PF बहुत ऊँचा है', 'the PF is too high')], a: 0, why: bi('ट्रिपलन (3री) हार्मोनिक तीनों फ़ेज़ से न्यूट्रल में जुड़ती हैं; THD घटाएँ या न्यूट्रल मोटा करें।', 'Triplen (3rd) harmonics add in the neutral from all phases; reduce THD or upsize the neutral.') },
  ],
  safety: [
    bi('जीवित CT की सेकंडरी कभी खुली न छोड़ें; शॉर्टिंग लिंक लगाएँ।', 'Never open a live CT secondary; fit a shorting link.'),
    bi('मीटरिंग उपकरण व लीड हमेशा सही CAT रेटिंग के हों।', 'Metering instruments and leads must be of the correct CAT rating.'),
    bi('इंस्ट्रूमेंट ट्रांसफ़ॉर्मर के अर्थ कनेक्शन बनाए रखें।', 'Maintain the earth connections on instrument transformers.'),
    bi('पावर-क्वालिटी माप जीवित सर्किट पर उपयुक्त PPE व प्रक्रिया से करें।', 'Do power-quality measurements on live circuits with proper PPE and procedure.'),
  ],
  review: [
    bi('CT धारा घटाता है, PT वोल्टता; वास्तविक = मापा × अनुपात।', 'CT scales current, PT scales voltage; actual = measured × ratio.'),
    bi('CT सेकंडरी कभी खुला न छोड़ें।', 'Never leave a CT secondary open.'),
    bi('एनर्जी मीटर kWh मापता है; मीटर-स्थिरांक = imp/kWh।', 'Energy meter measures kWh; meter constant = imp/kWh.'),
    bi('अरैखिक लोड हार्मोनिक्स व THD बनाते हैं; True-RMS मीटर उपयोग करें।', 'Non-linear loads make harmonics and THD; use a True-RMS meter.'),
    bi('ट्रिपलन हार्मोनिक न्यूट्रल में जुड़ती हैं।', 'Triplen harmonics add in the neutral.'),
  ],
};
