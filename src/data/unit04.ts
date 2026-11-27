import { bi, type Unit } from './types';

export const unit04: Unit = {
  id: 4, track: 'A', icon: 'starter',
  title: bi('मोटर स्टार्टिंग व नियंत्रण', 'Motor Starting and Control'),
  tagline: bi('DOL बनाम स्टार-डेल्टा, कॉन्टैक्टर, ओवरलोड और होल्ड-इन।', 'DOL versus star-delta, contactor, overload and hold-in.'),
  objectives: [
    bi('DOL और स्टार-डेल्टा स्टार्टर की तुलना करना', 'Compare DOL and star-delta starters'),
    bi('कॉन्टैक्टर, ओवरलोड रिले व सहायक संपर्क की भूमिका बताना', 'Explain the roles of contactor, overload relay and auxiliary contacts'),
    bi('होल्ड-इन (लैचिंग) स्टार्ट/स्टॉप सर्किट बनाना', 'Build a hold-in (latching) start/stop circuit'),
    bi('नियंत्रण व पावर सर्किट में अंतर करना', 'Distinguish control and power circuits'),
  ],
  topics: [
    bi('डायरेक्ट-ऑन-लाइन (DOL) स्टार्टर', 'Direct-on-line (DOL) starter'),
    bi('स्टार-डेल्टा स्टार्टर व 1/3 कारक', 'Star-delta starter and the 1/3 factor'),
    bi('कॉन्टैक्टर, ओवरलोड रिले, NO/NC संपर्क', 'Contactor, overload relay, NO/NC contacts'),
    bi('होल्ड-इन लैच व इंटरलॉक', 'Hold-in latch and interlock'),
  ],
  watch: [
    { title: bi('कॉन्टैक्टर क्या करता है', 'What a contactor does'), text: bi('कॉन्टैक्टर एक विद्युत-चुंबकीय स्विच है: एक छोटी नियंत्रण धारा से उसकी कॉइल ऊर्जित होकर बड़े पावर संपर्क बंद कर देती है। इससे कमज़ोर बटन से भारी मोटर चलती है।', 'A contactor is an electromagnetic switch: a small control current energizes its coil, which closes the large power contacts. This lets a light button switch a heavy motor.') },
    { title: bi('होल्ड-इन लैच', 'The hold-in latch'), text: bi('स्टार्ट बटन दबाने पर कॉन्टैक्टर ऊर्जित होता है; उसका एक सहायक NO संपर्क स्टार्ट बटन के समानांतर जुड़कर कॉइल को ऊर्जित रखता है। बटन छोड़ने पर भी मोटर चलती रहती है जब तक स्टॉप न दबाएँ।', 'Pressing start energizes the contactor; one of its auxiliary NO contacts wires in parallel with the start button and keeps the coil energized. The motor keeps running after you release start, until you press stop.') },
    { title: bi('DOL स्टार्ट', 'DOL start'), text: bi('डायरेक्ट-ऑन-लाइन में मोटर सीधे पूरी वोल्टता पर जुड़ती है — सरल और पूर्ण टॉर्क, पर स्टार्टिंग धारा पूर्ण-लोड से 6–7 गुना। यह छोटी मोटरों के लिए ठीक है।', 'In direct-on-line the motor connects straight to full voltage — simple and full torque, but starting current is 6–7 times full-load. Fine for small motors.') },
    { title: bi('स्टार-डेल्टा स्टार्ट', 'Star-delta start'), text: bi('बड़ी मोटर पहले स्टार में स्टार्ट होती है (हर वाइंडिंग को कम वोल्टता मिलती है), फिर गति पकड़ने पर डेल्टा में बदल जाती है। स्टार में स्टार्टिंग धारा व टॉर्क दोनों डेल्टा के लगभग एक-तिहाई रह जाते हैं।', 'A large motor starts in star (each winding sees less voltage), then switches to delta once up to speed. In star both starting current and torque fall to about one third of the delta values.') },
  ],
  read: {
    sections: [
      { h: bi('स्टार्टिंग धारा की समस्या', 'The starting-current problem'), p: bi('खड़ी मोटर समकालिक गति के सापेक्ष पूर्ण स्लिप पर होती है, इसलिए स्टार्ट पर बहुत बड़ी धारा खींचती है (6–7 × FLC)। यह सप्लाई में वोल्टता-गिरावट और उपकरणों पर यांत्रिक झटका देती है। स्टार्टर का काम इस धारा व झटके को नियंत्रित करना है।', 'A standstill motor is at full slip, so it draws a very large current at start (6–7 × FLC). This causes voltage dips on the supply and mechanical shock on the equipment. The starter’s job is to control this current and shock.') },
      { h: bi('DOL बनाम स्टार-डेल्टा', 'DOL versus star-delta'), p: bi('DOL सबसे सरल है और पूर्ण स्टार्टिंग टॉर्क देता है, पर धारा सबसे अधिक। स्टार-डेल्टा स्टार्टिंग धारा व टॉर्क को एक-तिहाई कर देता है, इसलिए यह उन लोडों के लिए है जो कम टॉर्क पर स्टार्ट हो सकें (पंखा, पंप)। बहुत बड़ी मोटरों के लिए सॉफ़्ट-स्टार्टर या VFD (यूनिट 6) उपयोग होता है।', 'DOL is the simplest and gives full starting torque, but the highest current. Star-delta cuts both starting current and torque to one third, so it suits loads that can start with low torque (fans, pumps). Very large motors use a soft-starter or a VFD (Unit 6).'),
        bullets: [bi('DOL: सरल, पूर्ण टॉर्क, उच्च धारा', 'DOL: simple, full torque, high current'), bi('स्टार-डेल्टा: धारा व टॉर्क ≈ 1/3', 'Star-delta: current and torque ≈ 1/3'), bi('स्टार-डेल्टा में टाइमर स्टार→डेल्टा बदलता है', 'A timer switches star→delta in star-delta')] },
      { h: bi('नियंत्रण व पावर सर्किट', 'Control and power circuits'), p: bi('पावर सर्किट कॉन्टैक्टर के मुख्य संपर्कों से मोटर तक भारी धारा ले जाता है। नियंत्रण सर्किट छोटी धारा पर कॉइल, बटन, ओवरलोड संपर्क व इंटरलॉक जोड़ता है। दोनों को अलग समझना सुरक्षित वायरिंग की कुंजी है।', 'The power circuit carries heavy current through the contactor main contacts to the motor. The control circuit, at low current, wires the coil, buttons, overload contact and interlocks. Keeping the two clear is the key to safe wiring.') },
      { h: bi('ओवरलोड सुरक्षा', 'Overload protection'), p: bi('ओवरलोड रिले (थर्मल या इलेक्ट्रॉनिक) मोटर की धारा पर नज़र रखता है। इसका एक NC संपर्क नियंत्रण सर्किट में होता है; अधिक धारा पर यह खुलकर कॉइल को डी-एनर्जाइज़ कर मोटर बंद कर देता है। इसे नेमप्लेट FLC पर सेट किया जाता है।', 'The overload relay (thermal or electronic) watches the motor current. Its NC contact sits in the control circuit; on overcurrent it opens, de-energizes the coil and stops the motor. It is set to the nameplate FLC.') },
    ],
    terms: [
      { t: bi('कॉन्टैक्टर', 'Contactor'), d: bi('कॉइल से चलने वाला भारी-धारा स्विच', 'A heavy-current switch operated by a coil') },
      { t: bi('ओवरलोड रिले', 'Overload relay'), d: bi('अधिक धारा पर मोटर बंद करने वाला उपकरण', 'Device that stops the motor on overcurrent') },
      { t: bi('NO / NC संपर्क', 'NO / NC contact'), d: bi('सामान्यतः खुला / सामान्यतः बंद संपर्क', 'Normally-open / normally-closed contact') },
      { t: bi('होल्ड-इन संपर्क', 'Hold-in contact'), d: bi('कॉइल को ऊर्जित रखने वाला सहायक NO', 'Auxiliary NO that keeps the coil energized') },
      { t: bi('DOL स्टार्टर', 'DOL starter'), d: bi('पूरी वोल्टता पर सीधा स्टार्ट', 'Direct start at full voltage') },
      { t: bi('स्टार-डेल्टा स्टार्टर', 'Star-delta starter'), d: bi('स्टार में स्टार्ट, डेल्टा में रन', 'Start in star, run in delta') },
      { t: bi('इंटरलॉक', 'Interlock'), d: bi('दो कॉन्टैक्टरों को एक साथ बंद होने से रोकना', 'Prevents two contactors closing together') },
    ],
    facts: [
      { label: bi('DOL स्टार्टिंग धारा', 'DOL starting current'), value: '6–7 × FLC' },
      { label: bi('स्टार-डेल्टा धारा', 'Star-delta current'), value: '≈ 1/3 DOL' },
      { label: bi('स्टार-डेल्टा टॉर्क', 'Star-delta torque'), value: '≈ 1/3 DOL' },
      { label: bi('ओवरलोड सेटिंग', 'Overload setting'), value: bi('नेमप्लेट FLC', 'Nameplate FLC') },
    ],
    formulas: [
      { name: bi('स्टार-डेल्टा धारा', 'Star-delta current'), expr: 'I(star) = I(delta) / 3', note: bi('प्रति-वाइंडिंग वोल्टता 1/√3', 'Per-winding voltage 1/√3') },
      { name: bi('ओवरलोड सेटिंग', 'Overload setting'), expr: 'I(set) = FLC (nameplate)', note: bi('सर्विस फ़ैक्टर अनुसार समायोजन', 'Adjust per service factor') },
    ],
  },
  practice: [
    { task: bi('एक DOL स्टार्टर का नियंत्रण व पावर सर्किट अलग-अलग पहचानें और वायरिंग का पता लगाएँ।', 'Identify the control and power circuits of a DOL starter and trace the wiring.'), tools: bi('DOL स्टार्टर पैनल', 'DOL starter panel') },
    { task: bi('स्टार्ट/स्टॉप बटन व होल्ड-इन संपर्क से लैचिंग सर्किट जोड़कर चलाएँ।', 'Wire and test a latching circuit with start/stop buttons and a hold-in contact.'), tools: bi('कॉन्टैक्टर, पुश बटन', 'Contactor, push buttons') },
    { task: bi('ओवरलोड रिले को मोटर नेमप्लेट FLC पर सेट करें और ट्रिप परीक्षण करें।', 'Set the overload relay to the motor nameplate FLC and test tripping.'), tools: bi('ओवरलोड रिले', 'Overload relay') },
    { task: bi('स्टार-डेल्टा स्टार्टर पर टाइमर का स्टार→डेल्टा बदलाव समय मापें।', 'Measure the star→delta changeover time of the timer on a star-delta starter.'), tools: bi('स्टार-डेल्टा स्टार्टर, स्टॉपवॉच', 'Star-delta starter, stopwatch') },
  ],
  quiz: [
    { q: bi('स्टार-डेल्टा स्टार्टर स्टार्टिंग धारा को लगभग कितना कर देता है?', 'Star-delta starting current is reduced to about?'), o: [bi('बराबर', 'the same'), bi('आधी', 'half'), bi('एक-तिहाई', 'one third'), bi('दोगुनी', 'double')], a: 2, why: bi('स्टार में प्रति-वाइंडिंग वोल्टता 1/√3, धारा व टॉर्क ≈ 1/3।', 'In star per-winding voltage is 1/√3, so current and torque ≈ 1/3.') },
    { q: bi('होल्ड-इन संपर्क किस प्रकार का होता है?', 'A hold-in contact is of which type?'), o: [bi('सहायक NO', 'auxiliary NO'), bi('सहायक NC', 'auxiliary NC'), bi('मुख्य पावर संपर्क', 'a main power contact'), bi('फ़्यूज़', 'a fuse')], a: 0, why: bi('स्टार्ट बटन के समानांतर सहायक NO कॉइल को ऊर्जित रखता है।', 'An auxiliary NO in parallel with start keeps the coil energized.') },
    { q: bi('ओवरलोड रिले का संपर्क नियंत्रण सर्किट में किस रूप में होता है?', 'The overload relay contact in the control circuit is…'), o: [bi('NO', 'NO'), bi('NC', 'NC'), bi('दोनों', 'both'), bi('कोई नहीं', 'neither')], a: 1, why: bi('NC संपर्क अधिक धारा पर खुलकर कॉइल बंद करता है।', 'An NC contact opens on overcurrent and drops the coil.') },
    { q: bi('DOL स्टार्टर किसके लिए सबसे उपयुक्त है?', 'A DOL starter is most suitable for…'), o: [bi('बहुत बड़ी मोटरें', 'very large motors'), bi('छोटी मोटरें', 'small motors'), bi('केवल जनरेटर', 'generators only'), bi('लाइटिंग लोड', 'lighting loads')], a: 1, why: bi('छोटी मोटरों की स्टार्टिंग धारा सप्लाई झेल लेती है; बड़ी के लिए स्टार-डेल्टा/VFD।', 'Small motors’ starting current is tolerable; large ones need star-delta/VFD.') },
    { q: bi('स्टार-डेल्टा में टाइमर का काम क्या है?', 'What does the timer do in star-delta?'), o: [bi('मोटर की गति मापना', 'Measure motor speed'), bi('निश्चित समय बाद स्टार से डेल्टा में बदलना', 'Switch star to delta after a set time'), bi('ओवरलोड सेट करना', 'Set the overload'), bi('वोल्टता बढ़ाना', 'Raise the voltage')], a: 1, why: bi('टाइमर गति पकड़ने का समय देकर स्टार→डेल्टा बदलता है।', 'The timer allows run-up, then switches star→delta.') },
  ],
  apply: [
    { title: bi('बार-बार ट्रिप', 'Nuisance tripping'), situation: bi('एक पंप मोटर स्टार्ट पर हर बार ओवरलोड ट्रिप कर रही है, पर मोटर ठीक है। ओवरलोड नेमप्लेट FLC से नीचे सेट है। सही कदम?', 'A pump motor trips the overload every start, but the motor is sound. The overload is set below nameplate FLC. Correct action?'), o: [bi('ओवरलोड को नेमप्लेट FLC पर सही सेट करना', 'Set the overload correctly to nameplate FLC'), bi('ओवरलोड बाईपास करना', 'Bypass the overload'), bi('बड़ा फ़्यूज़ लगाना', 'Fit a bigger fuse')], a: 0, why: bi('गलत कम सेटिंग झूठा ट्रिप देती है; सही FLC पर सेट करें, बाईपास कभी नहीं।', 'A wrong low setting causes nuisance trips; set to correct FLC, never bypass.') },
    { title: bi('मोटर रुकने के बाद चलती रही', 'Motor kept running'), situation: bi('स्टॉप बटन दबाने पर मोटर नहीं रुकी। जाँच में स्टॉप बटन सही है पर कॉइल ऊर्जित बनी हुई है। संभावित दोष?', 'Pressing stop did not stop the motor. The stop button is sound but the coil stays energized. Likely fault?'), o: [bi('कॉन्टैक्टर के संपर्क वेल्ड हो गए हैं', 'The contactor contacts have welded'), bi('वोल्टता कम है', 'The voltage is low'), bi('ओवरलोड बहुत ऊँचा सेट है', 'Overload set too high')], a: 0, why: bi('वेल्डेड संपर्क कॉइल डी-एनर्जाइज़ होने पर भी पावर जोड़े रखते हैं — कॉन्टैक्टर बदलें।', 'Welded contacts keep power connected even when the coil drops — replace the contactor.') },
    { title: bi('बड़ी मोटर, कमज़ोर सप्लाई', 'Big motor, weak supply'), situation: bi('एक बड़ी मोटर DOL पर स्टार्ट करने से पूरे भवन की लाइटें मंद पड़ जाती हैं। सबसे अच्छा समाधान?', 'Starting a large motor DOL dims the whole building’s lights. Best solution?'), o: [bi('स्टार-डेल्टा या सॉफ़्ट-स्टार्टर/VFD लगाना', 'Fit star-delta or a soft-starter/VFD'), bi('लाइटें हटा देना', 'Remove the lights'), bi('मोटर को बार-बार स्टार्ट करना', 'Start the motor repeatedly')], a: 0, why: bi('कम स्टार्टिंग धारा वाला स्टार्टर वोल्टता-गिरावट घटाता है।', 'A reduced-current starter cuts the voltage dip.') },
  ],
  safety: [
    bi('पैनल खोलने से पहले सप्लाई आइसोलेट करें, लॉक-आउट/टैग-आउट लगाएँ और मृत सिद्ध करें।', 'Isolate, lock-out/tag-out and prove dead before opening the panel.'),
    bi('नियंत्रण सर्किट जीवित हो सकता है भले ही मोटर बंद हो — मान लेकर न चलें।', 'The control circuit can be live even with the motor off — do not assume.'),
    bi('ओवरलोड को कभी बाईपास या ओवर-सेट न करें।', 'Never bypass or over-set the overload.'),
    bi('स्टार-डेल्टा में स्टार व डेल्टा कॉन्टैक्टरों के बीच यांत्रिक इंटरलॉक अनिवार्य है।', 'A mechanical interlock between the star and delta contactors is essential.'),
  ],
  review: [
    bi('कॉन्टैक्टर = कॉइल से चलने वाला भारी स्विच; होल्ड-इन NO लैच रखता है।', 'Contactor = coil-operated heavy switch; a hold-in NO latches it.'),
    bi('DOL: सरल, पूर्ण टॉर्क, 6–7× धारा।', 'DOL: simple, full torque, 6–7× current.'),
    bi('स्टार-डेल्टा: धारा व टॉर्क ≈ 1/3; टाइमर से बदलाव।', 'Star-delta: current and torque ≈ 1/3; timer changeover.'),
    bi('ओवरलोड NC संपर्क अधिक धारा पर मोटर बंद करता है; FLC पर सेट।', 'Overload NC contact stops the motor on overcurrent; set to FLC.'),
    bi('पावर व नियंत्रण सर्किट अलग समझें; इंटरलॉक लगाएँ।', 'Keep power and control circuits clear; fit interlocks.'),
  ],
};
