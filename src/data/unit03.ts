import { bi, type Unit } from './types';

export const unit03: Unit = {
  id: 3, track: 'A', icon: 'motor',
  title: bi('थ्री-फ़ेज़ इंडक्शन मोटर', 'Three-Phase Induction Motor'),
  tagline: bi('घूमता क्षेत्र, स्लिप और टॉर्क — नेमप्लेट को पढ़ना सीखें।', 'Rotating field, slip and torque — learn to read the nameplate.'),
  objectives: [
    bi('समकालिक गति Ns = 120f/P निकालना', 'Calculate synchronous speed Ns = 120f/P'),
    bi('स्लिप और रोटर आवृत्ति की गणना करना', 'Calculate slip and rotor frequency'),
    bi('टॉर्क-गति वक्र के मुख्य बिंदु पहचानना', 'Identify the key points of the torque-speed curve'),
    bi('मोटर नेमप्लेट और दक्षता पढ़ना', 'Read a motor nameplate and efficiency'),
  ],
  topics: [
    bi('घूमता चुंबकीय क्षेत्र व समकालिक गति', 'Rotating magnetic field and synchronous speed'),
    bi('स्लिप, रोटर आवृत्ति, प्रेरण का सिद्धांत', 'Slip, rotor frequency, principle of induction'),
    bi('टॉर्क-गति वक्र: स्टार्टिंग, पुल-आउट, पूर्ण-लोड', 'Torque-speed curve: starting, pull-out, full-load'),
    bi('नेमप्लेट, दक्षता, पावर फ़ैक्टर', 'Nameplate, efficiency, power factor'),
  ],
  watch: [
    { title: bi('घूमता क्षेत्र', 'The rotating field'), text: bi('स्टेटर की तीन वाइंडिंग थ्री-फ़ेज़ धारा से एक ऐसा चुंबकीय क्षेत्र बनाती हैं जो समकालिक गति से घूमता है। चार-पोल मोटर पर 50 Hz पर यह 1500 rpm होता है।', 'The three stator windings, fed with three-phase current, create a magnetic field that rotates at synchronous speed. On a 4-pole motor at 50 Hz this is 1500 rpm.') },
    { title: bi('स्लिप टॉर्क बनाता है', 'Slip makes torque'), text: bi('रोटर क्षेत्र से थोड़ा धीमा घूमता है — यही अंतर स्लिप है। स्लिप के बिना रोटर में कोई धारा प्रेरित नहीं होती और टॉर्क शून्य हो जाता है। पूर्ण लोड पर स्लिप लगभग 3–5% होती है।', 'The rotor turns slightly slower than the field — that gap is slip. Without slip no current is induced in the rotor and torque falls to zero. At full load slip is about 3–5%.') },
    { title: bi('टॉर्क-गति वक्र', 'The torque-speed curve'), text: bi('मोटर स्टार्टिंग टॉर्क से शुरू होती है, गति बढ़ने पर पुल-आउट (अधिकतम) टॉर्क तक पहुँचती है, फिर पूर्ण-लोड बिंदु पर स्थिर चलती है। पुल-आउट टॉर्क पूर्ण-लोड से लगभग 2–2.5 गुना होता है।', 'The motor starts at starting torque, rises to pull-out (maximum) torque as speed increases, then settles at the full-load point. Pull-out torque is about 2–2.5 times full-load.') },
    { title: bi('नेमप्लेट', 'The nameplate'), text: bi('नेमप्लेट kW, V, A, cos φ, rpm और दक्षता बताती है। इनसे आप धारा, स्टार्टर सेटिंग और केबल का आकार तय करते हैं — मान हमेशा नेमप्लेट से लें, अनुमान से नहीं।', 'The nameplate gives kW, V, A, cos φ, rpm and efficiency. From these you set current, starter settings and cable size — always take values from the nameplate, not a guess.') },
  ],
  read: {
    sections: [
      { h: bi('समकालिक गति', 'Synchronous speed'), p: bi('घूमते क्षेत्र की गति ध्रुवों की संख्या और आवृत्ति से तय होती है: Ns = 120f/P rpm, जहाँ P पोल की संख्या है। 50 Hz पर 2-पोल = 3000, 4-पोल = 1500, 6-पोल = 1000 rpm। यह वह गति है जिस तक रोटर पहुँचना तो चाहता है पर कभी पहुँच नहीं पाता।', 'The field speed is set by the number of poles and the frequency: Ns = 120f/P rpm, where P is the pole count. At 50 Hz, 2-pole = 3000, 4-pole = 1500, 6-pole = 1000 rpm. This is the speed the rotor chases but never reaches.') },
      { h: bi('स्लिप', 'Slip'), p: bi('स्लिप s = (Ns − Nr)/Ns, जहाँ Nr रोटर की वास्तविक गति है। इसे प्रतिशत में भी लिखते हैं। रोटर में प्रेरित धारा की आवृत्ति fr = s × f होती है, इसलिए स्टार्ट पर (s = 1) रोटर आवृत्ति सप्लाई के बराबर होती है और पूर्ण गति पर बहुत कम।', 'Slip s = (Ns − Nr)/Ns, where Nr is the actual rotor speed, often given as a percentage. The induced rotor current has frequency fr = s × f, so at standstill (s = 1) rotor frequency equals the supply, and at full speed it is very small.') },
      { h: bi('टॉर्क और धारा', 'Torque and current'), p: bi('स्टार्ट पर मोटर पूर्ण-लोड धारा से 6–7 गुना धारा खींचती है पर टॉर्क सीमित होता है। जैसे-जैसे गति बढ़ती है, धारा घटती है और टॉर्क पुल-आउट बिंदु तक बढ़ता है। पुल-आउट से आगे लोड बढ़ाने पर मोटर रुक (stall) जाती है।', 'At start the motor draws 6–7 times full-load current but limited torque. As speed rises, current falls and torque climbs to the pull-out point. Loading beyond pull-out stalls the motor.'),
        bullets: [bi('स्टार्टिंग धारा ≈ 6–7 × पूर्ण-लोड धारा', 'Starting current ≈ 6–7 × full-load current'), bi('पुल-आउट टॉर्क ≈ 2–2.5 × पूर्ण-लोड टॉर्क', 'Pull-out torque ≈ 2–2.5 × full-load torque'), bi('पूर्ण-लोड स्लिप ≈ 3–5%', 'Full-load slip ≈ 3–5%')] },
      { h: bi('दक्षता व शक्ति', 'Efficiency and power'), p: bi('मोटर की निर्गत यांत्रिक शक्ति (kW) नेमप्लेट पर होती है; निविष्ट विद्युत शक्ति Pin = √3 VL IL cos φ। दक्षता η = Pout/Pin। खींची गई पूर्ण-लोड धारा IL = Pout / (√3 × VL × cos φ × η)।', 'The motor output mechanical power (kW) is on the nameplate; input electrical power Pin = √3 VL IL cos φ. Efficiency η = Pout/Pin. Full-load current IL = Pout / (√3 × VL × cos φ × η).') },
    ],
    terms: [
      { t: bi('समकालिक गति (Ns)', 'Synchronous speed (Ns)'), d: bi('घूमते क्षेत्र की गति, 120f/P', 'Speed of the rotating field, 120f/P') },
      { t: bi('स्लिप (s)', 'Slip (s)'), d: bi('(Ns − Nr)/Ns; टॉर्क पैदा करने के लिए आवश्यक', '(Ns − Nr)/Ns; needed to make torque') },
      { t: bi('रोटर आवृत्ति', 'Rotor frequency'), d: bi('fr = s × f', 'fr = s × f') },
      { t: bi('स्टार्टिंग टॉर्क', 'Starting torque'), d: bi('खड़ी अवस्था में मोटर का टॉर्क', 'Torque at standstill') },
      { t: bi('पुल-आउट टॉर्क', 'Pull-out torque'), d: bi('अधिकतम टॉर्क; इसके आगे मोटर रुकती है', 'Maximum torque; beyond it the motor stalls') },
      { t: bi('पूर्ण-लोड धारा (FLC)', 'Full-load current (FLC)'), d: bi('रेटेड लोड पर खींची गई धारा', 'Current drawn at rated load') },
      { t: bi('दक्षता (η)', 'Efficiency (η)'), d: bi('निर्गत/निविष्ट शक्ति', 'Output/input power') },
    ],
    facts: [
      { label: bi('Ns, 4-पोल, 50 Hz', 'Ns, 4-pole, 50 Hz'), value: '1500 rpm' },
      { label: bi('पूर्ण-लोड स्लिप (सामान्य)', 'Full-load slip (typical)'), value: '3–5 %' },
      { label: bi('स्टार्टिंग धारा', 'Starting current'), value: '6–7 × FLC' },
      { label: bi('पुल-आउट टॉर्क', 'Pull-out torque'), value: '2–2.5 × FLT' },
    ],
    formulas: [
      { name: bi('समकालिक गति', 'Synchronous speed'), expr: 'Ns = 120 × f / P', note: bi('P = पोल संख्या', 'P = number of poles') },
      { name: bi('स्लिप', 'Slip'), expr: 's = (Ns − Nr) / Ns', note: bi('रोटर आवृत्ति fr = s × f', 'Rotor frequency fr = s × f') },
      { name: bi('पूर्ण-लोड धारा', 'Full-load current'), expr: 'IL = Pout / (√3 × VL × cos φ × η)', note: bi('नेमप्लेट मानों से', 'From nameplate values') },
    ],
  },
  practice: [
    { task: bi('एक मोटर नेमप्लेट से kW, V, A, cos φ, rpm व दक्षता पढ़कर पोल संख्या और स्लिप निकालें।', 'Read kW, V, A, cos φ, rpm and efficiency from a nameplate and work out pole count and slip.'), tools: bi('मोटर, कैलकुलेटर', 'Motor, calculator') },
    { task: bi('टैकोमीटर से चलती मोटर की गति मापें और समकालिक गति से तुलना कर स्लिप निकालें।', 'Measure running speed with a tachometer and compare with synchronous speed to find slip.'), tools: bi('टैकोमीटर', 'Tachometer') },
    { task: bi('क्लैंप मीटर से स्टार्टिंग व पूर्ण-लोड धारा मापें और अनुपात देखें।', 'Measure starting and full-load current with a clamp meter and note the ratio.'), tools: bi('क्लैंप मीटर', 'Clamp meter') },
    { task: bi('मोटर को लोड बढ़ाते हुए चलाएँ और गति-गिरावट (बढ़ती स्लिप) रिकॉर्ड करें।', 'Run the motor under increasing load and record the speed drop (rising slip).'), tools: bi('लोड बेंच, टैकोमीटर', 'Load bench, tachometer') },
  ],
  quiz: [
    { q: bi('6-पोल मोटर की 50 Hz पर समकालिक गति?', 'Synchronous speed of a 6-pole motor at 50 Hz?'), o: [bi('3000 rpm', '3000 rpm'), bi('1500 rpm', '1500 rpm'), bi('1000 rpm', '1000 rpm'), bi('750 rpm', '750 rpm')], a: 2, why: bi('Ns = 120 × 50 / 6 = 1000 rpm।', 'Ns = 120 × 50 / 6 = 1000 rpm.') },
    { q: bi('4-पोल मोटर 1440 rpm पर चल रही है — स्लिप?', 'A 4-pole motor runs at 1440 rpm — slip?'), o: [bi('2 %', '2 %'), bi('4 %', '4 %'), bi('6 %', '6 %'), bi('8 %', '8 %')], a: 1, why: bi('(1500 − 1440)/1500 = 4%।', '(1500 − 1440)/1500 = 4%.') },
    { q: bi('स्लिप शून्य होने पर रोटर टॉर्क…', 'At zero slip the rotor torque is…'), o: [bi('अधिकतम', 'maximum'), bi('शून्य', 'zero'), bi('पूर्ण-लोड के बराबर', 'equal to full-load'), bi('अनंत', 'infinite')], a: 1, why: bi('स्लिप के बिना रोटर में धारा प्रेरित नहीं होती, इसलिए टॉर्क शून्य।', 'Without slip no rotor current is induced, so torque is zero.') },
    { q: bi('सीधे-ऑनलाइन स्टार्ट पर मोटर की धारा लगभग?', 'At a direct-on-line start, motor current is about?'), o: [bi('पूर्ण-लोड के बराबर', 'equal to full-load'), bi('2 गुना', '2 times'), bi('6–7 गुना', '6–7 times'), bi('आधी', 'half')], a: 2, why: bi('स्टार्ट पर स्लिप 1 होती है, धारा FLC से 6–7 गुना।', 'At start slip is 1 and current is 6–7 × FLC.') },
    { q: bi('पुल-आउट टॉर्क से आगे लोड बढ़ाने पर मोटर…', 'Loading beyond pull-out torque makes the motor…'), o: [bi('तेज़ घूमती है', 'speed up'), bi('रुक (stall) जाती है', 'stall'), bi('दक्षता बढ़ाती है', 'become more efficient'), bi('दिशा बदलती है', 'reverse')], a: 1, why: bi('पुल-आउट अधिकतम टॉर्क है; उससे अधिक लोड पर मोटर रुक जाती है।', 'Pull-out is the maximum torque; more load than that stalls the motor.') },
  ],
  apply: [
    { title: bi('मोटर गरम व धीमी', 'Motor hot and slow'), situation: bi('एक मोटर रेटेड से अधिक लोड पर चल रही है: गति गिरी हुई, धारा अधिक, बॉडी गरम। कारण?', 'A motor runs above its rated load: speed has dropped, current is high, the body is hot. Cause?'), o: [bi('अत्यधिक लोड से स्लिप व धारा बढ़ी है', 'Overload has raised slip and current'), bi('आवृत्ति बहुत अधिक है', 'The frequency is too high'), bi('पावर फ़ैक्टर बहुत ऊँचा है', 'The power factor is too high')], a: 0, why: bi('अधिक लोड = अधिक स्लिप = अधिक धारा व ऊष्मा; लोड घटाएँ या बड़ी मोटर लगाएँ।', 'More load = more slip = more current and heat; reduce load or fit a larger motor.') },
    { title: bi('सही केबल आकार', 'Right cable size'), situation: bi('एक 7.5 kW, 400 V, cos φ 0.85, दक्षता 0.9 मोटर के लिए केबल चुननी है। लगभग पूर्ण-लोड धारा?', 'Sizing a cable for a 7.5 kW, 400 V, cos φ 0.85, efficiency 0.9 motor. Approx full-load current?'), o: [bi('≈ 14 A', '≈ 14 A'), bi('≈ 8 A', '≈ 8 A'), bi('≈ 25 A', '≈ 25 A'), bi('≈ 45 A', '≈ 45 A')], a: 0, why: bi('IL = 7500 / (√3 × 400 × 0.85 × 0.9) ≈ 14 A; केबल को स्टार्टिंग धारा भी झेलनी चाहिए।', 'IL = 7500 / (√3 × 400 × 0.85 × 0.9) ≈ 14 A; the cable must also take the starting surge.') },
    { title: bi('रुकी हुई मोटर', 'Jammed motor'), situation: bi('एक मोटर जाम होकर रुक गई है और भारी धारा खींच रही है। तुरंत सबसे ज़रूरी क्या?', 'A motor has jammed and is stalled, drawing heavy current. Most urgent action?'), o: [bi('ओवरलोड सुरक्षा से तुरंत ट्रिप/बंद करना', 'Trip/switch off via the overload protection at once'), bi('वोल्टता बढ़ाना', 'Raise the voltage'), bi('इंतज़ार करना', 'Wait and watch')], a: 0, why: bi('रुकी मोटर स्टार्टिंग धारा खींचती रहती है और जल जाएगी; ओवरलोड को ट्रिप करना चाहिए।', 'A stalled motor keeps drawing locked-rotor current and will burn out; the overload must trip.') },
  ],
  safety: [
    bi('मोटर टर्मिनल बॉक्स खोलने से पहले आइसोलेट करें और मृत सिद्ध करें।', 'Isolate and prove dead before opening the motor terminal box.'),
    bi('घूमते शाफ़्ट, कपलिंग व बेल्ट से दूरी रखें; गार्ड लगाएँ।', 'Keep clear of rotating shafts, couplings and belts; fit guards.'),
    bi('ओवरलोड रिले को नेमप्लेट FLC पर सेट करें — कभी बाईपास न करें।', 'Set the overload relay to the nameplate FLC — never bypass it.'),
    bi('गरम मोटर बॉडी से जलने का ख़तरा; छूने से पहले ठंडा होने दें।', 'A hot motor body can burn; let it cool before touching.'),
  ],
  review: [
    bi('Ns = 120f/P; 4-पोल 50 Hz = 1500 rpm।', 'Ns = 120f/P; 4-pole 50 Hz = 1500 rpm.'),
    bi('स्लिप s = (Ns − Nr)/Ns; टॉर्क के लिए आवश्यक।', 'Slip s = (Ns − Nr)/Ns; needed for torque.'),
    bi('स्टार्टिंग धारा 6–7 × FLC; पुल-आउट टॉर्क 2–2.5 × FLT।', 'Starting current 6–7 × FLC; pull-out torque 2–2.5 × FLT.'),
    bi('नेमप्लेट से धारा, स्टार्टर व केबल तय करें।', 'Set current, starter and cable from the nameplate.'),
    bi('दक्षता η = Pout/Pin; FLC = Pout/(√3 VL cos φ η)।', 'Efficiency η = Pout/Pin; FLC = Pout/(√3 VL cos φ η).'),
  ],
};
