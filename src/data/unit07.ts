import { bi, type Unit } from './types';

export const unit07: Unit = {
  id: 7, track: 'B', icon: 'breaker',
  title: bi('सुरक्षा व डिस्क्रिमिनेशन', 'Protection and Discrimination'),
  tagline: bi('फ़्यूज़, MCB वक्र, ब्रेकिंग क्षमता और चयनात्मकता।', 'Fuses, MCB curves, breaking capacity and selectivity.'),
  objectives: [
    bi('ओवरलोड व शॉर्ट-सर्किट सुरक्षा में अंतर करना', 'Distinguish overload and short-circuit protection'),
    bi('MCB वक्र B, C, D और उनकी ट्रिप-परास पहचानना', 'Identify MCB curves B, C, D and their trip ranges'),
    bi('ब्रेकिंग क्षमता (kA) का महत्व समझाना', 'Explain the importance of breaking capacity (kA)'),
    bi('डिस्क्रिमिनेशन (चयनात्मकता) का सिद्धांत लागू करना', 'Apply the principle of discrimination (selectivity)'),
  ],
  topics: [
    bi('फ़्यूज़, MCB, MCCB, RCBO', 'Fuse, MCB, MCCB, RCBO'),
    bi('ट्रिप वक्र: थर्मल व चुंबकीय तत्व', 'Trip curves: thermal and magnetic elements'),
    bi('ब्रेकिंग क्षमता व संभावित फ़ॉल्ट धारा', 'Breaking capacity and prospective fault current'),
    bi('डिस्क्रिमिनेशन / चयनात्मकता', 'Discrimination / selectivity'),
  ],
  watch: [
    { title: bi('दो तरह के दोष', 'Two kinds of fault'), text: bi('ओवरलोड धीमी, मध्यम अधिक-धारा है (जैसे ज़्यादा लोड); शॉर्ट-सर्किट बहुत बड़ी, तुरंत धारा है। सुरक्षा उपकरण को दोनों को अलग-अलग ढंग से काटना होता है।', 'An overload is a slow, moderate overcurrent (too much load); a short circuit is a very large, instant current. A protective device must clear each in a different way.') },
    { title: bi('MCB के दो तत्व', 'Two elements in an MCB'), text: bi('MCB में एक थर्मल (बाइमेटल) तत्व ओवरलोड को देर से काटता है और एक चुंबकीय तत्व शॉर्ट-सर्किट को तुरंत। इसी से ट्रिप वक्र का आकार बनता है।', 'An MCB has a thermal (bimetal) element that clears overloads slowly and a magnetic element that clears short circuits instantly. Together they shape the trip curve.') },
    { title: bi('B, C, D वक्र', 'B, C, D curves'), text: bi('चुंबकीय ट्रिप किस धारा पर होता है, यह वक्र तय करता है: B वक्र 3–5×In, C वक्र 5–10×In, D वक्र 10–20×In। उच्च स्टार्टिंग धारा वाले लोड के लिए C या D चुनते हैं।', 'The curve sets at what current the magnetic trip acts: curve B 3–5×In, curve C 5–10×In, curve D 10–20×In. For loads with high inrush you choose C or D.') },
    { title: bi('डिस्क्रिमिनेशन', 'Discrimination'), text: bi('दोष के समय केवल दोष के सबसे पास वाला (downstream) उपकरण ट्रिप हो, ऊपर वाला (upstream) नहीं — ताकि पूरा बोर्ड बंद न हो। इसे डिस्क्रिमिनेशन या चयनात्मकता कहते हैं।', 'On a fault only the device nearest the fault (downstream) should trip, not the one above (upstream) — so the whole board does not go off. This is discrimination or selectivity.') },
  ],
  read: {
    sections: [
      { h: bi('सुरक्षा उपकरण क्या करते हैं', 'What protective devices do'), p: bi('सुरक्षा उपकरण अधिक-धारा से केबल व उपकरण की रक्षा करते हैं। फ़्यूज़ एक पिघलने वाला तार है; MCB पुनः-सेट होने वाला यांत्रिक स्विच है; MCCB बड़ी धाराओं के लिए; RCBO में अर्थ-लीकेज सुरक्षा भी होती है। हर उपकरण की एक रेटेड धारा In होती है जिस तक वह बिना ट्रिप चलता है।', 'Protective devices guard cables and equipment against overcurrent. A fuse is a melting wire; an MCB is a resettable mechanical switch; an MCCB is for larger currents; an RCBO also has earth-leakage protection. Each has a rated current In it carries without tripping.') },
      { h: bi('ट्रिप वक्र', 'The trip curve'), p: bi('ट्रिप वक्र धारा बनाम ट्रिप-समय दिखाता है। कम अधिक-धारा पर थर्मल तत्व कई सेकंड/मिनट में काटता है; बड़ी शॉर्ट-सर्किट धारा पर चुंबकीय तत्व मिलीसेकंड में। B/C/D वक्र चुंबकीय ट्रिप की सीमा (गुणक) बदलते हैं: B 3–5, C 5–10, D 10–20 × In।', 'The trip curve plots current against trip time. At a small overcurrent the thermal element clears in seconds/minutes; at a large short-circuit current the magnetic element clears in milliseconds. B/C/D curves change the magnetic trip band (multiplier): B 3–5, C 5–10, D 10–20 × In.'),
        bullets: [bi('वक्र B — प्रतिरोधी/प्रकाश लोड', 'Curve B — resistive/lighting loads'), bi('वक्र C — मोटर/सामान्य (इनरश सहित)', 'Curve C — motors/general (some inrush)'), bi('वक्र D — उच्च-इनरश (ट्रांसफ़ॉर्मर, बड़ी मोटर)', 'Curve D — high-inrush (transformers, large motors)')] },
      { h: bi('ब्रेकिंग क्षमता', 'Breaking capacity'), p: bi('ब्रेकिंग क्षमता (kA) वह सबसे बड़ी फ़ॉल्ट धारा है जिसे उपकरण सुरक्षित रूप से काट सकता है। स्थापना की संभावित शॉर्ट-सर्किट धारा (prospective fault current) इस रेटिंग से कम होनी चाहिए, वरना उपकरण फट सकता है। घरेलू बोर्ड में 6 kA, औद्योगिक में 10 kA या अधिक आम है।', 'Breaking capacity (kA) is the largest fault current a device can safely interrupt. The installation’s prospective fault current must be below this rating, or the device can explode. Domestic boards use 6 kA, industrial 10 kA or more.') },
      { h: bi('डिस्क्रिमिनेशन लागू करना', 'Achieving discrimination'), p: bi('चयनात्मकता के लिए upstream (मुख्य) उपकरण downstream से अधिक रेटिंग और देरी वाला होना चाहिए, ताकि दोष पर पहले downstream ट्रिप हो। इसे वक्रों को आपस में न काटने देकर और उपयुक्त रेटिंग-अनुपात (अक्सर ≥ 1.6:1) रखकर सुनिश्चित किया जाता है।', 'For selectivity the upstream (main) device must be higher rated and slower than the downstream one, so the downstream trips first on a fault. This is ensured by keeping the curves from crossing and by a suitable rating ratio (often ≥ 1.6:1).') },
    ],
    terms: [
      { t: bi('रेटेड धारा (In)', 'Rated current (In)'), d: bi('वह धारा जो उपकरण बिना ट्रिप चलाता है', 'Current the device carries without tripping') },
      { t: bi('ओवरलोड', 'Overload'), d: bi('मध्यम, दीर्घकालिक अधिक-धारा', 'Moderate, sustained overcurrent') },
      { t: bi('शॉर्ट-सर्किट', 'Short circuit'), d: bi('बहुत बड़ी, तुरंत फ़ॉल्ट धारा', 'Very large, instant fault current') },
      { t: bi('ट्रिप वक्र (B/C/D)', 'Trip curve (B/C/D)'), d: bi('चुंबकीय ट्रिप की धारा-सीमा', 'Magnetic trip current band') },
      { t: bi('ब्रेकिंग क्षमता', 'Breaking capacity'), d: bi('सुरक्षित रूप से काटने योग्य अधिकतम फ़ॉल्ट धारा (kA)', 'Max fault current safely interrupted (kA)') },
      { t: bi('डिस्क्रिमिनेशन', 'Discrimination'), d: bi('केवल दोष के पास वाला उपकरण ट्रिप हो', 'Only the device nearest the fault trips') },
      { t: bi('RCBO', 'RCBO'), d: bi('MCB + अर्थ-लीकेज सुरक्षा एक में', 'MCB + earth-leakage protection in one') },
    ],
    facts: [
      { label: bi('MCB वक्र B', 'MCB curve B'), value: '3–5 × In' },
      { label: bi('MCB वक्र C', 'MCB curve C'), value: '5–10 × In' },
      { label: bi('MCB वक्र D', 'MCB curve D'), value: '10–20 × In' },
      { label: bi('घरेलू ब्रेकिंग क्षमता', 'Domestic breaking capacity'), value: '6 kA' },
    ],
    formulas: [
      { name: bi('चुंबकीय ट्रिप धारा', 'Magnetic trip current'), expr: 'I(trip) = k × In', note: bi('k: B 3–5, C 5–10, D 10–20', 'k: B 3–5, C 5–10, D 10–20') },
      { name: bi('संभावित फ़ॉल्ट धारा', 'Prospective fault current'), expr: 'Ipf = Uo / Zs', note: bi('≤ उपकरण की kA रेटिंग', '≤ device kA rating') },
    ],
  },
  practice: [
    { task: bi('एक वितरण बोर्ड में MCB की रेटिंग (In) और वक्र-प्रकार (B/C/D) पढ़ें और लोड से मिलाएँ।', 'Read the MCB rating (In) and curve type (B/C/D) in a board and match them to the loads.'), tools: bi('वितरण बोर्ड', 'Distribution board') },
    { task: bi('एक MCB का ट्रिप वक्र चार्ट देखकर दी गई फ़ॉल्ट धारा पर ट्रिप-समय पढ़ें।', 'Read the trip time at a given fault current from an MCB trip-curve chart.'), tools: bi('वक्र चार्ट', 'Trip-curve chart') },
    { task: bi('उपकरणों की ब्रेकिंग क्षमता (kA) पढ़ें और स्थापना की संभावित फ़ॉल्ट धारा से तुलना करें।', 'Read the breaking capacity (kA) of devices and compare with the installation’s prospective fault current.'), tools: bi('नेमप्लेट, लूप टेस्टर', 'Nameplate, loop tester') },
    { task: bi('upstream व downstream उपकरणों के वक्र आरेख पर डिस्क्रिमिनेशन जाँचें।', 'Check discrimination between upstream and downstream devices on a curve diagram.'), tools: bi('वक्र आरेख', 'Curve diagram') },
  ],
  quiz: [
    { q: bi('MCB में शॉर्ट-सर्किट को तुरंत कौन काटता है?', 'In an MCB, what clears a short circuit instantly?'), o: [bi('थर्मल (बाइमेटल) तत्व', 'the thermal (bimetal) element'), bi('चुंबकीय तत्व', 'the magnetic element'), bi('डिस्चार्ज रेसिस्टर', 'a discharge resistor'), bi('कैपेसिटर', 'a capacitor')], a: 1, why: bi('चुंबकीय तत्व बड़ी धारा पर मिलीसेकंड में ट्रिप करता है।', 'The magnetic element trips in milliseconds on a large current.') },
    { q: bi('उच्च-इनरश वाले बड़े मोटर/ट्रांसफ़ॉर्मर लोड के लिए कौन-सा वक्र?', 'Which curve suits high-inrush large motor/transformer loads?'), o: [bi('वक्र B', 'Curve B'), bi('वक्र C', 'Curve C'), bi('वक्र D', 'Curve D'), bi('कोई भी', 'any')], a: 2, why: bi('D वक्र 10–20×In पर ट्रिप करता है, इनरश को झूठे ट्रिप से बचाता है।', 'Curve D trips at 10–20×In, avoiding nuisance trips from inrush.') },
    { q: bi('ब्रेकिंग क्षमता किससे अधिक होनी चाहिए?', 'Breaking capacity must exceed…'), o: [bi('रेटेड धारा In', 'the rated current In'), bi('स्थापना की संभावित फ़ॉल्ट धारा', 'the prospective fault current'), bi('लोड धारा', 'the load current'), bi('वोल्टता', 'the voltage')], a: 1, why: bi('उपकरण को संभावित फ़ॉल्ट धारा सुरक्षित रूप से काटनी चाहिए।', 'The device must safely interrupt the prospective fault current.') },
    { q: bi('डिस्क्रिमिनेशन का अर्थ है…', 'Discrimination means…'), o: [bi('पूरा बोर्ड ट्रिप हो', 'the whole board trips'), bi('केवल दोष के पास वाला उपकरण ट्रिप हो', 'only the device nearest the fault trips'), bi('कोई उपकरण ट्रिप न हो', 'no device trips'), bi('सब फ़्यूज़ उड़ें', 'all fuses blow')], a: 1, why: bi('चयनात्मकता से केवल downstream ट्रिप होता है, सप्लाई बनी रहती है।', 'Selectivity trips only the downstream device, keeping supply on.') },
    { q: bi('32 A, वक्र C MCB पर चुंबकीय ट्रिप लगभग किस धारा-परास में?', 'A 32 A curve-C MCB’s magnetic trip is in roughly what range?'), o: [bi('96–160 A', '96–160 A'), bi('160–320 A', '160–320 A'), bi('320–640 A', '320–640 A'), bi('32–64 A', '32–64 A')], a: 1, why: bi('C वक्र 5–10×In; 5×32=160, 10×32=320 A।', 'Curve C is 5–10×In; 5×32=160, 10×32=320 A.') },
  ],
  apply: [
    { title: bi('मोटर स्टार्ट पर ट्रिप', 'Trips on motor start'), situation: bi('एक मोटर हर स्टार्ट पर अपना MCB (वक्र B) ट्रिप कर देती है, जबकि मोटर व केबल ठीक हैं। सबसे उपयुक्त सुधार?', 'A motor trips its MCB (curve B) every start, though motor and cable are sound. Best fix?'), o: [bi('उपयुक्त रेटिंग का वक्र C/D MCB लगाना', 'Fit a correctly rated curve C/D MCB'), bi('बड़ा वक्र B MCB लगाना', 'Fit a larger curve B MCB'), bi('MCB हटा देना', 'Remove the MCB')], a: 0, why: bi('मोटर इनरश B वक्र को झूठा ट्रिप कराता है; C/D उच्च इनरश सहन करता है।', 'Motor inrush nuisance-trips curve B; C/D tolerates the inrush.') },
    { title: bi('पूरा बोर्ड बंद', 'Whole board goes off'), situation: bi('एक सर्किट में दोष आने पर उस सर्किट का MCB और मुख्य ब्रेकर दोनों ट्रिप हो जाते हैं। समस्या?', 'When one circuit faults, both its MCB and the main breaker trip. The problem?'), o: [bi('डिस्क्रिमिनेशन नहीं है', 'there is no discrimination'), bi('वोल्टता कम है', 'the voltage is low'), bi('बहुत अधिक कैपेसिटर', 'too much capacitance')], a: 0, why: bi('मुख्य व सर्किट उपकरण में चयनात्मकता नहीं; रेटिंग/वक्र समन्वय ठीक करें।', 'No selectivity between main and circuit device; fix the rating/curve coordination.') },
    { title: bi('गलत kA रेटिंग', 'Wrong kA rating'), situation: bi('एक औद्योगिक बोर्ड की संभावित फ़ॉल्ट धारा 9 kA है पर लगे MCB केवल 6 kA के हैं। यह क्यों ख़तरनाक है?', 'An industrial board’s prospective fault current is 9 kA but the fitted MCBs are only 6 kA. Why is this dangerous?'), o: [bi('दोष पर MCB फट सकता है, आर्क-फ़्लैश का ख़तरा', 'the MCB can rupture on a fault, risking arc flash'), bi('MCB कभी ट्रिप नहीं करेगा', 'the MCB will never trip'), bi('लोड धीमा चलेगा', 'the load runs slowly')], a: 0, why: bi('ब्रेकिंग क्षमता फ़ॉल्ट धारा से कम है; 10 kA या अधिक रेटेड उपकरण चाहिए।', 'Breaking capacity is below the fault current; use 10 kA or higher devices.') },
  ],
  safety: [
    bi('सुरक्षा उपकरण की ब्रेकिंग क्षमता हमेशा स्थापना की संभावित फ़ॉल्ट धारा से अधिक रखें।', 'Always keep the device breaking capacity above the installation’s prospective fault current.'),
    bi('फ़्यूज़/MCB की रेटिंग केबल की धारा-क्षमता से मेल खानी चाहिए — अधिक रेटिंग केबल को असुरक्षित छोड़ती है।', 'The fuse/MCB rating must match the cable current capacity — over-rating leaves the cable unprotected.'),
    bi('कभी भी सुरक्षा उपकरण को बड़े से बदलकर "ट्रिप रोकने" का प्रयास न करें।', 'Never stop nuisance trips by fitting a larger device.'),
    bi('बोर्ड पर काम से पहले आइसोलेट करें; फ़ॉल्ट धारा आर्क-फ़्लैश दे सकती है।', 'Isolate before working on a board; fault current can cause arc flash.'),
  ],
  review: [
    bi('ओवरलोड = धीमा; शॉर्ट-सर्किट = तुरंत, बड़ा।', 'Overload = slow; short circuit = instant, large.'),
    bi('MCB में थर्मल + चुंबकीय तत्व; वक्र B/C/D।', 'MCB has thermal + magnetic elements; curves B/C/D.'),
    bi('B 3–5, C 5–10, D 10–20 × In।', 'B 3–5, C 5–10, D 10–20 × In.'),
    bi('ब्रेकिंग क्षमता ≥ संभावित फ़ॉल्ट धारा।', 'Breaking capacity ≥ prospective fault current.'),
    bi('डिस्क्रिमिनेशन: केवल downstream ट्रिप हो।', 'Discrimination: only the downstream device trips.'),
  ],
};
