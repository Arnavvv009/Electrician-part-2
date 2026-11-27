import { bi, type Unit } from './types';

export const unit08: Unit = {
  id: 8, track: 'B', icon: 'rcd',
  title: bi('अर्थ-फ़ॉल्ट लूप व RCD', 'Earth-Fault Loop and the RCD'),
  tagline: bi('Zs, फ़ॉल्ट धारा, डिस्कनेक्शन समय और 30 mA RCD।', 'Zs, fault current, disconnection time and the 30 mA RCD.'),
  objectives: [
    bi('अर्थ-फ़ॉल्ट लूप प्रतिबाधा Zs के घटक पहचानना', 'Identify the parts of earth-fault loop impedance Zs'),
    bi('फ़ॉल्ट धारा If = Uo/Zs की गणना करना', 'Calculate fault current If = Uo/Zs'),
    bi('डिस्कनेक्शन समय (0.4 s / 5 s) और अधिकतम Zs समझना', 'Understand disconnection time (0.4 s / 5 s) and maximum Zs'),
    bi('RCD (30 mA) की भूमिका और परीक्षण जानना', 'Know the role and testing of an RCD (30 mA)'),
  ],
  topics: [
    bi('अर्थिंग प्रणालियाँ: TN-S, TN-C-S, TT', 'Earthing systems: TN-S, TN-C-S, TT'),
    bi('लूप प्रतिबाधा Zs = Ze + (R1+R2)', 'Loop impedance Zs = Ze + (R1+R2)'),
    bi('फ़ॉल्ट धारा व डिस्कनेक्शन समय', 'Fault current and disconnection time'),
    bi('RCD: अतिरिक्त सुरक्षा 30 mA', 'RCD: additional protection at 30 mA'),
  ],
  watch: [
    { title: bi('अर्थ फ़ॉल्ट का रास्ता', 'The earth-fault path'), text: bi('जब कोई लाइव तार धातु की बॉडी से टकराता है, फ़ॉल्ट धारा फ़ेज़ से बॉडी होकर अर्थ और वापस स्रोत तक एक लूप में बहती है। इस पूरे लूप की प्रतिबाधा Zs फ़ॉल्ट धारा तय करती है।', 'When a live wire touches a metal body, fault current flows in a loop from phase through the body to earth and back to the source. The impedance of this whole loop, Zs, sets the fault current.') },
    { title: bi('Zs के टुकड़े', 'The parts of Zs'), text: bi('Zs = Ze + (R1 + R2)। Ze स्रोत से बाहरी लूप प्रतिबाधा है; R1 फ़ेज़ कंडक्टर का प्रतिरोध और R2 सुरक्षात्मक (अर्थ) कंडक्टर का। लंबी, पतली केबल R1+R2 बढ़ाती है।', 'Zs = Ze + (R1 + R2). Ze is the external loop impedance from the source; R1 is the phase conductor resistance and R2 the protective (earth) conductor. Long, thin cables raise R1+R2.') },
    { title: bi('तेज़ी से काटना', 'Disconnect fast'), text: bi('फ़ॉल्ट धारा If = Uo/Zs (Uo = 230 V)। यह इतनी बड़ी होनी चाहिए कि सुरक्षा उपकरण निर्धारित समय में ट्रिप करे — सॉकेट सर्किट में 0.4 s, स्थिर उपकरण में 5 s। इसलिए Zs एक अधिकतम मान से कम रहना चाहिए।', 'Fault current If = Uo/Zs (Uo = 230 V). It must be large enough to trip the protective device within the set time — 0.4 s on socket circuits, 5 s on fixed equipment. So Zs must stay below a maximum value.') },
    { title: bi('RCD — जान बचाने वाला', 'The RCD — a life-saver'), text: bi('RCD फ़ेज़ और न्यूट्रल की धारा की तुलना करता है; अंतर (लीकेज) 30 mA होते ही मिलीसेकंड में काट देता है। यह तब भी बचाता है जब फ़ॉल्ट धारा MCB ट्रिप कराने जितनी बड़ी न हो।', 'An RCD compares phase and neutral currents; the moment the difference (leakage) reaches 30 mA it disconnects in milliseconds. It protects even when the fault current is too small to trip an MCB.') },
  ],
  read: {
    sections: [
      { h: bi('अर्थिंग प्रणालियाँ', 'Earthing systems'), p: bi('TN-S में अलग सुरक्षात्मक अर्थ कंडक्टर स्रोत तक जाता है; TN-C-S (PME) में सप्लाई न्यूट्रल को अर्थ के रूप में भी उपयोग करता है; TT में स्थानीय अर्थ इलेक्ट्रोड पर निर्भर करते हैं (उच्च Ze)। प्रणाली तय करती है कि Ze कितना होगा और RCD कब अनिवार्य है।', 'In TN-S a separate protective earth runs back to the source; in TN-C-S (PME) the supply neutral doubles as earth; in TT you rely on a local earth electrode (high Ze). The system sets how large Ze is and when an RCD is mandatory.') },
      { h: bi('लूप प्रतिबाधा मापना', 'Measuring loop impedance'), p: bi('लूप टेस्टर मापी गई Zs देता है। स्थापना के सबसे दूर बिंदु पर Zs सबसे अधिक होता है (सबसे लंबी केबल), इसलिए वहीं मापें। मापा Zs अधिकतम अनुमत Zs से कम होना चाहिए, जो उपकरण की रेटिंग व वक्र पर निर्भर करता है।', 'A loop tester reads measured Zs. Zs is highest at the furthest point of the installation (longest cable), so test there. Measured Zs must be below the maximum permitted Zs, which depends on the device rating and curve.'),
        bullets: [bi('Zs = Ze + (R1 + R2)', 'Zs = Ze + (R1 + R2)'), bi('सबसे दूर बिंदु पर Zs सबसे अधिक', 'Zs is highest at the furthest point'), bi('मापा Zs ≤ अधिकतम अनुमत Zs', 'Measured Zs ≤ maximum permitted Zs')] },
      { h: bi('फ़ॉल्ट धारा व समय', 'Fault current and time'), p: bi('फ़ॉल्ट धारा If = Uo/Zs। सुरक्षा उपकरण को निर्धारित समय में काटने के लिए If उसकी ट्रिप-धारा Ia से अधिक होनी चाहिए, इसलिए अधिकतम Zs = Uo/Ia। उदाहरण: 32 A वक्र C MCB पर Ia = 10 × 32 = 320 A; Zs(max) = 230/320 ≈ 0.72 Ω।', 'Fault current If = Uo/Zs. To disconnect in the set time, If must exceed the device trip current Ia, so maximum Zs = Uo/Ia. Example: a 32 A curve-C MCB has Ia = 10 × 32 = 320 A; Zs(max) = 230/320 ≈ 0.72 Ω.') },
      { h: bi('RCD सुरक्षा', 'RCD protection'), p: bi('30 mA RCD व्यक्तिगत (अतिरिक्त) सुरक्षा देता है: यदि कोई व्यक्ति लाइव को छूता है तो छोटी लीकेज धारा पर भी यह तुरंत काट देता है। सॉकेट, नम स्थानों और TT प्रणालियों में यह अनिवार्य है। टेस्ट बटन व इंस्ट्रूमेंट से इसका ट्रिप-समय नियमित जाँचें।', 'A 30 mA RCD gives personal (additional) protection: if someone touches live, it disconnects at once even at a small leakage. It is mandatory on sockets, damp locations and TT systems. Check its trip time regularly with the test button and an instrument.') },
    ],
    terms: [
      { t: bi('Zs', 'Zs'), d: bi('अर्थ-फ़ॉल्ट लूप प्रतिबाधा', 'Earth-fault loop impedance') },
      { t: bi('Ze', 'Ze'), d: bi('स्रोत तक बाहरी लूप प्रतिबाधा', 'External loop impedance to the source') },
      { t: bi('R1 + R2', 'R1 + R2'), d: bi('फ़ेज़ + सुरक्षात्मक कंडक्टर प्रतिरोध', 'Phase + protective conductor resistance') },
      { t: bi('Uo', 'Uo'), d: bi('नॉमिनल फ़ेज़-अर्थ वोल्टता (230 V)', 'Nominal phase-earth voltage (230 V)') },
      { t: bi('डिस्कनेक्शन समय', 'Disconnection time'), d: bi('दोष काटने का अधिकतम अनुमत समय', 'Max permitted time to clear a fault') },
      { t: bi('RCD', 'RCD'), d: bi('अवशिष्ट-धारा उपकरण (30 mA अतिरिक्त सुरक्षा)', 'Residual-current device (30 mA additional protection)') },
      { t: bi('TT / TN', 'TT / TN'), d: bi('अर्थिंग प्रणाली के प्रकार', 'Types of earthing system') },
    ],
    facts: [
      { label: bi('नॉमिनल Uo', 'Nominal Uo'), value: '230 V' },
      { label: bi('सॉकेट सर्किट डिस्कनेक्शन', 'Socket-circuit disconnection'), value: '0.4 s' },
      { label: bi('स्थिर उपकरण डिस्कनेक्शन', 'Fixed-equipment disconnection'), value: '5 s' },
      { label: bi('अतिरिक्त-सुरक्षा RCD', 'Additional-protection RCD'), value: '30 mA' },
    ],
    formulas: [
      { name: bi('लूप प्रतिबाधा', 'Loop impedance'), expr: 'Zs = Ze + (R1 + R2)', note: bi('सबसे दूर बिंदु पर मापें', 'Measure at the furthest point') },
      { name: bi('फ़ॉल्ट धारा', 'Fault current'), expr: 'If = Uo / Zs', note: bi('Uo = 230 V', 'Uo = 230 V') },
      { name: bi('अधिकतम Zs', 'Maximum Zs'), expr: 'Zs(max) = Uo / Ia', note: bi('Ia = उपकरण की ट्रिप धारा', 'Ia = device trip current') },
    ],
  },
  practice: [
    { task: bi('एक स्थापना की अर्थिंग प्रणाली (TN-S/TN-C-S/TT) पहचानें और Ze का स्रोत समझें।', 'Identify an installation’s earthing system (TN-S/TN-C-S/TT) and the source of Ze.'), tools: bi('स्थापना, डायग्राम', 'Installation, diagram') },
    { task: bi('लूप टेस्टर से सबसे दूर सॉकेट पर Zs मापें और अधिकतम अनुमत Zs से तुलना करें।', 'Measure Zs at the furthest socket with a loop tester and compare with the maximum permitted Zs.'), tools: bi('लूप टेस्टर', 'Loop tester') },
    { task: bi('मापे गए Zs से फ़ॉल्ट धारा If = Uo/Zs की गणना करें और ट्रिप-समय वक्र से पुष्टि करें।', 'Calculate fault current If = Uo/Zs from measured Zs and confirm with the trip-time curve.'), tools: bi('कैलकुलेटर, वक्र चार्ट', 'Calculator, curve chart') },
    { task: bi('RCD टेस्टर से 30 mA RCD का ट्रिप-समय मापें और सीमा के भीतर होना जाँचें।', 'Measure the trip time of a 30 mA RCD with an RCD tester and check it is within limits.'), tools: bi('RCD टेस्टर', 'RCD tester') },
  ],
  quiz: [
    { q: bi('अर्थ-फ़ॉल्ट लूप प्रतिबाधा का सूत्र?', 'The earth-fault loop impedance formula is?'), o: [bi('Zs = Ze − R1', 'Zs = Ze − R1'), bi('Zs = Ze + (R1 + R2)', 'Zs = Ze + (R1 + R2)'), bi('Zs = R1 × R2', 'Zs = R1 × R2'), bi('Zs = Uo × Ia', 'Zs = Uo × Ia')], a: 1, why: bi('लूप = बाहरी Ze + भीतरी (R1 फ़ेज़ + R2 अर्थ)।', 'Loop = external Ze + internal (R1 phase + R2 earth).') },
    { q: bi('Zs = 0.5 Ω, Uo = 230 V पर फ़ॉल्ट धारा?', 'With Zs = 0.5 Ω, Uo = 230 V, the fault current is?'), o: [bi('115 A', '115 A'), bi('230 A', '230 A'), bi('460 A', '460 A'), bi('46 A', '46 A')], a: 2, why: bi('If = 230 / 0.5 = 460 A।', 'If = 230 / 0.5 = 460 A.') },
    { q: bi('सॉकेट सर्किट पर अधिकतम डिस्कनेक्शन समय?', 'Maximum disconnection time on a socket circuit?'), o: [bi('0.1 s', '0.1 s'), bi('0.4 s', '0.4 s'), bi('5 s', '5 s'), bi('30 s', '30 s')], a: 1, why: bi('सॉकेट (अंतिम) सर्किट पर 0.4 s; स्थिर उपकरण पर 5 s।', '0.4 s on socket (final) circuits; 5 s on fixed equipment.') },
    { q: bi('व्यक्तिगत (अतिरिक्त) सुरक्षा के लिए RCD की रेटिंग?', 'RCD rating for personal (additional) protection?'), o: [bi('300 mA', '300 mA'), bi('100 mA', '100 mA'), bi('30 mA', '30 mA'), bi('500 mA', '500 mA')], a: 2, why: bi('30 mA RCD व्यक्ति को विद्युत-आघात से बचाता है।', 'A 30 mA RCD protects a person from electric shock.') },
    { q: bi('Zs बहुत अधिक होने पर क्या ख़तरा है?', 'What is the danger if Zs is too high?'), o: [bi('फ़ॉल्ट धारा कम, उपकरण समय पर नहीं काटता', 'fault current too low, device fails to clear in time'), bi('वोल्टता बढ़ जाती है', 'voltage rises'), bi('PF गिर जाता है', 'PF falls'), bi('आवृत्ति बढ़ती है', 'frequency rises')], a: 0, why: bi('उच्च Zs → कम If → देर से/असफल डिस्कनेक्शन → आघात का ख़तरा।', 'High Zs → low If → slow/failed disconnection → shock risk.') },
  ],
  apply: [
    { title: bi('लंबी केबल, उच्च Zs', 'Long cable, high Zs'), situation: bi('एक दूर के शेड में मापा Zs अधिकतम अनुमत से अधिक है। डिस्कनेक्शन समय पूरा नहीं हो रहा। सबसे सही उपाय?', 'At a distant shed the measured Zs exceeds the maximum permitted. Disconnection time is not met. Best action?'), o: [bi('मोटा CPC/केबल या 30 mA RCD लगाना', 'Use a larger CPC/cable or fit a 30 mA RCD'), bi('MCB बड़ा करना', 'Fit a larger MCB'), bi('वोल्टता बढ़वाना', 'Ask for higher voltage')], a: 0, why: bi('R2 घटाना या RCD लगाना डिस्कनेक्शन सुनिश्चित करता है; बड़ा MCB Zs(max) घटाकर स्थिति बिगाड़ता है।', 'Lowering R2 or adding an RCD ensures disconnection; a larger MCB lowers Zs(max) and worsens it.') },
    { title: bi('TT प्रणाली', 'A TT system'), situation: bi('एक ग्रामीण स्थापना TT प्रणाली पर है जहाँ Ze बहुत अधिक है। मुख्य सुरक्षा किस पर निर्भर करेगी?', 'A rural installation is on a TT system where Ze is very high. Main protection must rely on…'), o: [bi('RCD पर', 'an RCD'), bi('केवल MCB पर', 'an MCB alone'), bi('फ़्यूज़ पर', 'a fuse alone')], a: 0, why: bi('उच्च Ze पर फ़ॉल्ट धारा MCB ट्रिप कराने जितनी नहीं होती; RCD अनिवार्य है।', 'High Ze means fault current is too low to trip an MCB; an RCD is essential.') },
    { title: bi('RCD बार-बार ट्रिप', 'RCD keeps tripping'), situation: bi('एक 30 mA RCD कई सर्किट पर है और बार-बार ट्रिप करता है, पर कोई एक सर्किट दोषपूर्ण नहीं दिखता। संभावित कारण?', 'A 30 mA RCD covers several circuits and trips often, though no single circuit looks faulty. Likely cause?'), o: [bi('कई सर्किटों की सामान्य लीकेज धाराएँ जुड़ रही हैं', 'cumulative normal leakage from several circuits adds up'), bi('वोल्टता कम है', 'the voltage is low'), bi('आवृत्ति अधिक है', 'the frequency is high')], a: 0, why: bi('संचित लीकेज 30 mA के पास पहुँच जाती है; लोड को अलग RCD में बाँटें।', 'Combined leakage approaches 30 mA; split loads across separate RCDs.') },
  ],
  safety: [
    bi('अर्थ कनेक्शन कभी न तोड़ें जब सर्किट जीवित हो; CPC की निरंतरता सुनिश्चित करें।', 'Never break the earth while live; ensure CPC continuity.'),
    bi('RCD का टेस्ट बटन व इंस्ट्रूमेंट से नियमित परीक्षण करें — यह जान बचाता है।', 'Test the RCD regularly with the test button and an instrument — it saves lives.'),
    bi('मापा Zs हमेशा अधिकतम अनुमत से कम रखें, वरना डिस्कनेक्शन विफल होगा।', 'Keep measured Zs below the maximum permitted, or disconnection will fail.'),
    bi('लाइव परीक्षण केवल प्रशिक्षित व्यक्ति, उपयुक्त PPE व प्रक्रिया के साथ करें।', 'Do live testing only when trained, with correct PPE and procedure.'),
  ],
  review: [
    bi('Zs = Ze + (R1 + R2); सबसे दूर बिंदु पर अधिकतम।', 'Zs = Ze + (R1 + R2); highest at the furthest point.'),
    bi('If = Uo/Zs; Uo = 230 V।', 'If = Uo/Zs; Uo = 230 V.'),
    bi('डिस्कनेक्शन: सॉकेट 0.4 s, स्थिर 5 s।', 'Disconnection: sockets 0.4 s, fixed 5 s.'),
    bi('Zs(max) = Uo/Ia; मापा Zs इससे कम हो।', 'Zs(max) = Uo/Ia; measured Zs must be below it.'),
    bi('30 mA RCD व्यक्तिगत सुरक्षा; TT में अनिवार्य।', '30 mA RCD gives personal protection; essential on TT.'),
  ],
};
