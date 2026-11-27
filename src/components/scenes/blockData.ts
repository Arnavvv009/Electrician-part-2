import { bi } from '@/data/types';
import type { BDef } from './BlockDiagram';

/** Watch-stage block diagrams for units 1, 3, 4, 8 and 10. Each step lists the node ids that light up. */
export const BLOCKS: Record<number, BDef> = {
  1: {
    nodes: [
      { id: 'src', x: 30, y: 120, w: 120, label: bi('AC सप्लाई 230 V', 'AC supply 230 V'), kind: 'ctrl' },
      { id: 'load', x: 470, y: 120, w: 140, label: bi('लोड (मोटर/चोक)', 'Load (motor/choke)'), kind: 'end' },
      { id: 's', x: 255, y: 30, w: 130, label: bi('आभासी S (VA)', 'Apparent S (VA)') },
      { id: 'p', x: 255, y: 120, w: 130, label: bi('वास्तविक P (W)', 'Real P (W)') },
      { id: 'q', x: 255, y: 210, w: 130, label: bi('प्रतिघाती Q (VAR)', 'Reactive Q (VAR)') },
      { id: 'pf', x: 460, y: 30, w: 160, label: bi('पावर फ़ैक्टर cos φ', 'Power factor cos φ') },
    ],
    edges: [['src', 'p'], ['src', 'load'], ['p', 's'], ['p', 'q'], ['s', 'pf'], ['p', 'pf']],
    steps: [['src', 'load'], ['src', 'p', 's'], ['p', 'q', 's'], ['s', 'p', 'pf']],
  },
  3: {
    nodes: [
      { id: 'sup', x: 30, y: 120, w: 120, label: bi('थ्री-फ़ेज़ सप्लाई', 'Three-phase supply') },
      { id: 'stator', x: 190, y: 120, w: 120, label: bi('स्टेटर: घूमता क्षेत्र', 'Stator: rotating field'), kind: 'ctrl' },
      { id: 'rotor', x: 350, y: 120, w: 110, label: bi('रोटर (स्लिप)', 'Rotor (slip)') },
      { id: 'shaft', x: 500, y: 120, w: 110, label: bi('शाफ़्ट टॉर्क', 'Shaft torque'), kind: 'end' },
      { id: 'ns', x: 190, y: 30, w: 120, label: bi('Ns = 120f/P', 'Ns = 120f/P') },
      { id: 'slip', x: 350, y: 30, w: 110, label: bi('s = (Ns−Nr)/Ns', 's = (Ns−Nr)/Ns') },
      { id: 'plate', x: 350, y: 210, w: 160, label: bi('नेमप्लेट: kW, A, rpm, η', 'Nameplate: kW, A, rpm, η') },
    ],
    edges: [['sup', 'stator'], ['stator', 'rotor'], ['rotor', 'shaft'], ['stator', 'ns'], ['rotor', 'slip'], ['rotor', 'plate']],
    steps: [['sup', 'stator', 'ns'], ['stator', 'rotor', 'slip'], ['rotor', 'shaft'], ['shaft', 'plate']],
  },
  4: {
    nodes: [
      { id: 'line', x: 30, y: 30, w: 110, label: bi('सप्लाई लाइन', 'Supply line') },
      { id: 'cont', x: 200, y: 30, w: 130, label: bi('कॉन्टैक्टर (मुख्य)', 'Contactor (main)'), kind: 'ctrl' },
      { id: 'ol', x: 390, y: 30, w: 120, label: bi('ओवरलोड रिले', 'Overload relay') },
      { id: 'motor', x: 400, y: 120, w: 110, label: bi('मोटर', 'Motor'), kind: 'end' },
      { id: 'start', x: 30, y: 150, w: 110, label: bi('स्टार्ट (NO)', 'Start (NO)') },
      { id: 'coil', x: 200, y: 150, w: 130, label: bi('कॉइल + होल्ड-इन', 'Coil + hold-in') },
      { id: 'stop', x: 30, y: 230, w: 110, label: bi('स्टॉप (NC)', 'Stop (NC)') },
    ],
    edges: [['line', 'cont'], ['cont', 'ol'], ['ol', 'motor'], ['start', 'coil'], ['coil', 'cont'], ['stop', 'coil']],
    steps: [['line', 'cont', 'ol', 'motor'], ['start', 'coil'], ['coil', 'cont'], ['stop', 'coil', 'ol']],
  },
  8: {
    nodes: [
      { id: 'src', x: 30, y: 40, w: 120, label: bi('स्रोत (Ze)', 'Source (Ze)'), kind: 'ctrl' },
      { id: 'phase', x: 220, y: 40, w: 120, label: bi('फ़ेज़ R1', 'Phase R1') },
      { id: 'fault', x: 410, y: 40, w: 150, label: bi('फ़ॉल्ट: लाइव→बॉडी', 'Fault: live→body'), kind: 'end' },
      { id: 'cpc', x: 410, y: 140, w: 150, label: bi('अर्थ कंडक्टर R2', 'Earth conductor R2') },
      { id: 'back', x: 220, y: 140, w: 120, label: bi('स्रोत को वापसी', 'Back to source') },
      { id: 'rcd', x: 30, y: 140, w: 120, label: bi('RCD 30 mA', 'RCD 30 mA') },
    ],
    edges: [['src', 'phase'], ['phase', 'fault'], ['fault', 'cpc'], ['cpc', 'back'], ['back', 'src'], ['back', 'rcd']],
    steps: [['src', 'phase', 'fault'], ['fault', 'cpc', 'back'], ['back', 'src'], ['rcd', 'back', 'fault']],
  },
  10: {
    nodes: [
      { id: 'panel', x: 30, y: 110, w: 130, label: bi('PV स्ट्रिंग (सीरीज़)', 'PV string (series)'), kind: 'ctrl' },
      { id: 'mppt', x: 220, y: 110, w: 120, label: bi('MPPT / इन्वर्टर', 'MPPT / inverter') },
      { id: 'ac', x: 400, y: 60, w: 130, label: bi('AC लोड / ग्रिड', 'AC load / grid'), kind: 'end' },
      { id: 'cc', x: 220, y: 210, w: 120, label: bi('चार्ज कंट्रोलर', 'Charge controller') },
      { id: 'batt', x: 400, y: 190, w: 130, label: bi('बैटरी बैंक (Ah)', 'Battery bank (Ah)') },
      { id: 'win', x: 30, y: 20, w: 150, label: bi('MPPT विंडो / Voc', 'MPPT window / Voc') },
    ],
    edges: [['panel', 'mppt'], ['mppt', 'ac'], ['panel', 'win'], ['mppt', 'cc'], ['cc', 'batt']],
    steps: [['panel', 'win'], ['panel', 'mppt'], ['mppt', 'ac'], ['mppt', 'cc', 'batt']],
  },
};
