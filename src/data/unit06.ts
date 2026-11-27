import { bi, type Unit } from './types';

export const unit06: Unit = {
  id: 6, track: 'B', icon: 'vfd',
  title: bi('पावर इलेक्ट्रॉनिक्स व VFD', 'Power Electronics and the VFD'),
  tagline: bi('रेक्टिफ़ायर → DC बस → इन्वर्टर: V/f स्थिर रखकर गति बदलें।', 'Rectifier → DC bus → inverter: change speed by holding V/f constant.'),
  objectives: [
    bi('रेक्टिफ़ायर, DC बस व इन्वर्टर के खंड पहचानना', 'Identify the rectifier, DC bus and inverter stages'),
    bi('PWM से नकली ज्या-तरंग बनाना समझाना', 'Explain how PWM builds a synthetic sine wave'),
    bi('V/f स्थिर नियंत्रण और गति ∝ आवृत्ति समझना', 'Understand constant V/f control and speed ∝ frequency'),
    bi('पंखे/पंप पर VFD की ऊर्जा-बचत (घन-नियम) बताना', 'Explain VFD energy saving on fans/pumps (the cube law)'),
  ],
  topics: [
    bi('रेक्टिफ़ायर (AC→DC) व DC बस कैपेसिटर', 'Rectifier (AC→DC) and DC bus capacitor'),
    bi('IGBT इन्वर्टर व PWM', 'IGBT inverter and PWM'),
    bi('V/f स्थिर नियंत्रण', 'Constant V/f control'),
    bi('सॉफ़्ट-स्टार्ट व ऊर्जा-बचत', 'Soft-start and energy saving'),
  ],
  watch: [
    { title: bi('तीन खंड', 'Three stages'), text: bi('VFD पहले AC को डायोड रेक्टिफ़ायर से DC में बदलता है, DC बस कैपेसिटर उसे चिकना करता है, फिर IGBT इन्वर्टर उस DC से इच्छित आवृत्ति की AC बनाता है।', 'A VFD first turns AC into DC with a diode rectifier, a DC bus capacitor smooths it, then an IGBT inverter builds AC of the wanted frequency from that DC.') },
    { title: bi('PWM से ज्या-तरंग', 'PWM makes the sine'), text: bi('इन्वर्टर तेज़ी से चालू-बंद होने वाली चौड़ी-घटती-बढ़ती दालें (PWM) बनाता है। उनकी औसत ज्या-तरंग जैसी होती है — चौड़ाई बदलकर वोल्टता और आवृत्ति दोनों नियंत्रित होती हैं।', 'The inverter makes fast on/off pulses of varying width (PWM). Their average follows a sine wave — varying the width controls both voltage and frequency.') },
    { title: bi('गति ∝ आवृत्ति', 'Speed ∝ frequency'), text: bi('मोटर की गति Ns = 120f/P आवृत्ति पर निर्भर है। VFD आवृत्ति बदलकर गति बदलता है — 25 Hz पर आधी गति, 50 Hz पर पूरी।', 'Motor speed Ns = 120f/P depends on frequency. The VFD changes frequency to change speed — half speed at 25 Hz, full at 50 Hz.') },
    { title: bi('V/f स्थिर रखें', 'Keep V/f constant'), text: bi('चुंबकीय फ़्लक्स स्थिर रखने के लिए VFD वोल्टता को आवृत्ति के अनुपात में बदलता है। 400 V/50 Hz मोटर पर यह 8 V/Hz होता है — 25 Hz पर लगभग 200 V।', 'To keep the magnetic flux constant the VFD changes voltage in proportion to frequency. On a 400 V/50 Hz motor this is 8 V/Hz — about 200 V at 25 Hz.') },
  ],
  read: {
    sections: [
      { h: bi('VFD के भीतर', 'Inside the VFD'), p: bi('वेरिएबल-फ़्रीक्वेंसी ड्राइव तीन खंडों का है। रेक्टिफ़ायर आने वाली AC को DC में बदलता है; बड़ा DC बस कैपेसिटर इस DC को स्थिर रखता है; इन्वर्टर (छह IGBT) इस DC को स्विच करके चर-आवृत्ति, चर-वोल्टता AC बनाता है। एक नियंत्रक इन सबको संचालित करता है।', 'A variable-frequency drive has three stages. The rectifier turns incoming AC into DC; a large DC bus capacitor holds this DC steady; the inverter (six IGBTs) switches this DC to make variable-frequency, variable-voltage AC. A controller runs it all.') },
      { h: bi('PWM कैसे काम करता है', 'How PWM works'), p: bi('IGBT बहुत तेज़ (kHz में) चालू-बंद होते हैं। एक संदर्भ ज्या-तरंग की तुलना त्रिकोणीय वाहक से करके दालों की चौड़ाई तय होती है। मोटर की इंडक्टेंस इन दालों को औसत कर देती है, जिससे प्रभावी रूप से चिकनी ज्या-तरंग धारा बहती है।', 'The IGBTs switch very fast (in kHz). The pulse width is set by comparing a reference sine with a triangular carrier. The motor inductance averages these pulses, so an effectively smooth sinusoidal current flows.') },
      { h: bi('V/f नियंत्रण', 'V/f control'), p: bi('मोटर का फ़्लक्स वोल्टता/आवृत्ति के अनुपात पर निर्भर है। यदि केवल आवृत्ति घटाएँ तो फ़्लक्स बढ़कर मोटर संतृप्त और गरम हो जाएगी। इसलिए VFD V और f को साथ घटाता/बढ़ाता है (स्थिर V/f), जिससे पूरे गति-परास पर टॉर्क उपलब्ध रहता है। आधार आवृत्ति से ऊपर वोल्टता सीमित हो जाती है (field weakening)।', 'Motor flux depends on the voltage/frequency ratio. Dropping only frequency would raise flux and saturate and overheat the motor. So the VFD changes V and f together (constant V/f), keeping torque available across the speed range. Above base frequency voltage is capped (field weakening).'),
        bullets: [bi('V/f स्थिर = स्थिर फ़्लक्स = पूर्ण टॉर्क', 'Constant V/f = constant flux = full torque'), bi('आधार आवृत्ति से नीचे टॉर्क स्थिर', 'Below base frequency torque is constant'), bi('आधार से ऊपर शक्ति स्थिर, टॉर्क घटता', 'Above base, power constant, torque falls')] },
      { h: bi('ऊर्जा-बचत व सॉफ़्ट-स्टार्ट', 'Energy saving and soft-start'), p: bi('VFD धीरे-धीरे आवृत्ति बढ़ाकर मोटर को बिना बड़ी स्टार्टिंग धारा के चलाता है (सॉफ़्ट-स्टार्ट)। पंखे व पंप पर शक्ति गति के घन (cube) के अनुपात में होती है, इसलिए गति थोड़ी घटाने पर बहुत ऊर्जा बचती है — आधी गति पर लगभग आठवाँ हिस्सा शक्ति।', 'A VFD ramps frequency up so the motor starts without a large surge (soft-start). On fans and pumps power varies with the cube of speed, so a small speed cut saves a lot of energy — about one eighth the power at half speed.') },
    ],
    terms: [
      { t: bi('रेक्टिफ़ायर', 'Rectifier'), d: bi('AC को DC में बदलने वाला डायोड खंड', 'Diode stage that turns AC into DC') },
      { t: bi('DC बस', 'DC bus'), d: bi('कैपेसिटर द्वारा स्थिर की गई DC रेल', 'DC rail smoothed by a capacitor') },
      { t: bi('इन्वर्टर', 'Inverter'), d: bi('DC से चर-आवृत्ति AC बनाने वाला IGBT खंड', 'IGBT stage making variable AC from DC') },
      { t: bi('PWM', 'PWM'), d: bi('पल्स-चौड़ाई मॉड्यूलेशन से ज्या-तरंग का निर्माण', 'Pulse-width modulation to synthesize a sine') },
      { t: bi('IGBT', 'IGBT'), d: bi('तेज़ स्विचिंग पावर ट्रांज़िस्टर', 'Fast-switching power transistor') },
      { t: bi('V/f अनुपात', 'V/f ratio'), d: bi('वोल्टता/आवृत्ति; फ़्लक्स स्थिर रखता है', 'Voltage/frequency; keeps flux constant') },
      { t: bi('सॉफ़्ट-स्टार्ट', 'Soft-start'), d: bi('धीरे आवृत्ति बढ़ाकर बिना झटके स्टार्ट', 'Ramped start without surge') },
    ],
    facts: [
      { label: bi('400 V/50 Hz मोटर का V/f', 'V/f of a 400 V/50 Hz motor'), value: '8 V/Hz' },
      { label: bi('गति व आवृत्ति', 'Speed and frequency'), value: bi('गति ∝ f', 'speed ∝ f') },
      { label: bi('पंखे/पंप की शक्ति', 'Fan/pump power'), value: bi('गति³ के अनुपात', '∝ speed³') },
      { label: bi('विशिष्ट स्विचिंग आवृत्ति', 'Typical switching freq'), value: '2–16 kHz' },
    ],
    formulas: [
      { name: bi('गति', 'Speed'), expr: 'N = 120 × f / P × (1 − s)', note: bi('VFD f बदलता है', 'VFD changes f') },
      { name: bi('V/f अनुपात', 'V/f ratio'), expr: 'V / f = constant', note: bi('400/50 = 8 V/Hz', '400/50 = 8 V/Hz') },
      { name: bi('पंखा/पंप शक्ति', 'Fan/pump power'), expr: 'P2 / P1 = (N2 / N1)³', note: bi('घन-नियम', 'The cube law') },
    ],
  },
  practice: [
    { task: bi('VFD के तीन खंड (रेक्टिफ़ायर, DC बस, इन्वर्टर) ब्लॉक-डायग्राम पर पहचानें।', 'Identify the three VFD stages (rectifier, DC bus, inverter) on a block diagram.'), tools: bi('VFD, डायग्राम', 'VFD, diagram') },
    { task: bi('VFD की आवृत्ति 50 से 25 Hz करके मोटर की गति-परिवर्तन टैकोमीटर से मापें।', 'Change VFD frequency from 50 to 25 Hz and measure the speed change with a tachometer.'), tools: bi('VFD, टैकोमीटर', 'VFD, tachometer') },
    { task: bi('विभिन्न आवृत्तियों पर VFD आउटपुट वोल्टता मापें और V/f अनुपात स्थिर होना सत्यापित करें।', 'Measure VFD output voltage at several frequencies and verify the V/f ratio stays constant.'), tools: bi('मल्टीमीटर', 'Multimeter') },
    { task: bi('एक पंखे पर गति 100% से 80% करके पावर-मीटर पर ऊर्जा-बचत रिकॉर्ड करें।', 'Reduce a fan from 100% to 80% speed and record the energy saving on a power meter.'), tools: bi('VFD, पावर मीटर', 'VFD, power meter') },
  ],
  quiz: [
    { q: bi('VFD में आने वाली AC पहले किसमें बदलती है?', 'In a VFD, incoming AC is first changed into…'), o: [bi('उच्च-आवृत्ति AC', 'high-frequency AC'), bi('DC', 'DC'), bi('थ्री-फ़ेज़', 'three-phase'), bi('चौकोर तरंग', 'a square wave')], a: 1, why: bi('रेक्टिफ़ायर AC को DC में बदलता है, फिर इन्वर्टर AC बनाता है।', 'The rectifier turns AC into DC, then the inverter makes AC.') },
    { q: bi('VFD मोटर की गति किसे बदलकर नियंत्रित करता है?', 'A VFD controls motor speed by varying…'), o: [bi('प्रतिरोध', 'resistance'), bi('आवृत्ति', 'frequency'), bi('पोल संख्या', 'pole count'), bi('पावर फ़ैक्टर', 'power factor')], a: 1, why: bi('गति ∝ आवृत्ति (Ns = 120f/P)।', 'Speed ∝ frequency (Ns = 120f/P).') },
    { q: bi('400 V/50 Hz मोटर का V/f अनुपात?', 'The V/f ratio of a 400 V/50 Hz motor?'), o: [bi('2 V/Hz', '2 V/Hz'), bi('8 V/Hz', '8 V/Hz'), bi('20 V/Hz', '20 V/Hz'), bi('50 V/Hz', '50 V/Hz')], a: 1, why: bi('400 ÷ 50 = 8 V/Hz।', '400 ÷ 50 = 8 V/Hz.') },
    { q: bi('केवल आवृत्ति घटाने पर (V स्थिर) मोटर क्यों गरम होगी?', 'Why does dropping only frequency (V fixed) overheat the motor?'), o: [bi('फ़्लक्स बढ़कर संतृप्त होता है', 'flux rises and saturates'), bi('धारा शून्य हो जाती है', 'current goes to zero'), bi('आवृत्ति अधिक हो जाती है', 'frequency becomes too high'), bi('PF सुधरता है', 'PF improves')], a: 0, why: bi('फ़्लक्स ∝ V/f; V/f बढ़ने पर संतृप्ति व अधिक ऊष्मा।', 'Flux ∝ V/f; a higher V/f saturates the core and overheats it.') },
    { q: bi('पंखे की गति आधी करने पर शक्ति लगभग?', 'Halving a fan’s speed changes power to about?'), o: [bi('आधी', 'half'), bi('एक-चौथाई', 'a quarter'), bi('एक-आठवाँ', 'one eighth'), bi('वही', 'unchanged')], a: 2, why: bi('पंखे पर P ∝ गति³, इसलिए (1/2)³ = 1/8।', 'For a fan P ∝ speed³, so (1/2)³ = 1/8.') },
  ],
  apply: [
    { title: bi('पंप हमेशा पूरी गति', 'Pump always at full speed'), situation: bi('एक पंप हमेशा पूरी गति पर चलता है और वाल्व से प्रवाह कम किया जाता है, जिससे ऊर्जा बर्बाद होती है। सबसे अच्छा सुधार?', 'A pump runs at full speed and a valve throttles the flow, wasting energy. Best improvement?'), o: [bi('VFD लगाकर गति से प्रवाह नियंत्रित करना', 'Fit a VFD and control flow with speed'), bi('बड़ा पंप लगाना', 'Fit a bigger pump'), bi('वाल्व और बंद करना', 'Close the valve more')], a: 0, why: bi('घन-नियम से गति घटाने पर बड़ी ऊर्जा-बचत; वाल्व-थ्रॉटलिंग बर्बादी है।', 'The cube law makes speed reduction save large energy; valve throttling wastes it.') },
    { title: bi('मोटर कम गति पर गरम', 'Motor hot at low speed'), situation: bi('एक VFD-चालित मोटर बहुत कम गति पर लंबे समय चलने पर गरम हो रही है। संभावित कारण?', 'A VFD-driven motor overheats when run very slowly for long periods. Likely cause?'), o: [bi('कम गति पर मोटर का अपना पंखा कम हवा देता है', 'The motor’s own fan moves less air at low speed'), bi('आवृत्ति बहुत अधिक है', 'The frequency is too high'), bi('वोल्टता बहुत अधिक है', 'The voltage is too high')], a: 0, why: bi('शाफ़्ट-माउंटेड पंखा कम गति पर कम ठंडक देता है; अलग (forced) पंखा चाहिए।', 'A shaft-mounted fan cools less at low speed; a separate forced fan is needed.') },
    { title: bi('बड़ी मोटर, वोल्टता-गिरावट', 'Big motor, voltage dip'), situation: bi('एक बड़ी मोटर को बार-बार स्टार्ट-स्टॉप करना है और स्टार्टिंग झटका कम रखना है। सबसे उपयुक्त?', 'A large motor needs frequent start-stop with a gentle starting surge. Best fit?'), o: [bi('VFD या सॉफ़्ट-स्टार्टर', 'A VFD or soft-starter'), bi('DOL स्टार्टर', 'A DOL starter'), bi('सीधे सप्लाई से जोड़ना', 'Connect straight to supply')], a: 0, why: bi('VFD रैंप-अप से स्टार्टिंग धारा व झटका दोनों कम रखता है।', 'A VFD ramps up, keeping both starting current and shock low.') },
  ],
  safety: [
    bi('VFD बंद करने के बाद भी DC बस कैपेसिटर खतरनाक चार्ज रखता है — निर्माता के समय तक प्रतीक्षा करें।', 'The DC bus capacitor holds a dangerous charge after switch-off — wait the maker’s stated time.'),
    bi('VFD आउटपुट पर उच्च-आवृत्ति स्विचिंग होती है; उपयुक्त परिरक्षित (shielded) केबल व अर्थिंग ज़रूरी।', 'The VFD output has high-frequency switching; use proper shielded cable and earthing.'),
    bi('VFD आउटपुट पर कैपेसिटर या पावर-फ़ैक्टर कैपेसिटर न लगाएँ।', 'Do not fit capacitors or PF capacitors on a VFD output.'),
    bi('पैरामीटर बदलने से पहले मोटर नेमप्लेट मान सही भरें।', 'Enter correct motor nameplate values before changing parameters.'),
  ],
  review: [
    bi('VFD = रेक्टिफ़ायर + DC बस + इन्वर्टर।', 'VFD = rectifier + DC bus + inverter.'),
    bi('PWM दालों की औसत से ज्या-तरंग बनती है।', 'PWM builds a sine from the average of pulses.'),
    bi('गति ∝ आवृत्ति; V/f स्थिर रखकर फ़्लक्स व टॉर्क बनाए रखें।', 'Speed ∝ frequency; keep V/f constant for flux and torque.'),
    bi('400/50 = 8 V/Hz; आधार से ऊपर field weakening।', '400/50 = 8 V/Hz; field weakening above base.'),
    bi('पंखे/पंप पर P ∝ गति³ — बड़ी ऊर्जा-बचत।', 'On fans/pumps P ∝ speed³ — large energy saving.'),
  ],
};
