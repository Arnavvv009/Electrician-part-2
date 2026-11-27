import type { IconName } from '@/data/types';

interface P { size?: number; className?: string; stroke?: number }
const base = (size: number, stroke: number, className?: string) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: stroke,
  strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, className, 'aria-hidden': true,
});

/** Electrician-trade icon set (original line icons) for the ten Part 2 units. */
export function TradeIcon({ name, size = 22, className, stroke = 1.8 }: P & { name: IconName }) {
  const p = base(size, stroke, className);
  switch (name) {
    case 'ac': return (<svg {...p}><circle cx="12" cy="12" r="9" /><path d="M6 13c1.500-4 3-4 4.500 0s3 4 4.500 0 3-4 4.500 0" /></svg>);
    case 'phase3': return (<svg {...p}><path d="M4 4v16h16" /><path d="M4 18c3 0 3-10 6-10s3 7 6 7 3-9 3-9" /><path d="M4 19c3 0 3-6 6-6s3 4 6 4 3-6 3-6" strokeDasharray="2 2" /></svg>);
    case 'motor': return (<svg {...p}><rect x="3" y="7" width="13" height="10" rx="2" /><path d="M16 10h4v4h-4" /><path d="M6.500 12h5" /><circle cx="9" cy="12" r="0.400" /><path d="M5 17v2M14 17v2" /></svg>);
    case 'starter': return (<svg {...p}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8M8 7v4l4 2" /><circle cx="8" cy="7" r="1.100" /><path d="M9 17h6" /></svg>);
    case 'capacitor': return (<svg {...p}><path d="M3 12h7M14 12h7" /><path d="M10 6v12M14 6v12" /></svg>);
    case 'vfd': return (<svg {...p}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M6 14h2l1.500-4 1.500 4h2" /><path d="M14 8v8M14 16h3M17 8h-3" /></svg>);
    case 'breaker': return (<svg {...p}><rect x="6" y="3" width="12" height="18" rx="2" /><path d="M12 7l-2.500 5h3L12 17" /><path d="M9 4.500h6" /></svg>);
    case 'rcd': return (<svg {...p}><path d="M12 2v6" /><path d="M7 5a7 7 0 1 0 10 0" /><path d="M9 20h6M10 22h4" /></svg>);
    case 'meter': return (<svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 12l4-3" /><path d="M5 12h1.500M17.500 12H19M12 5v1.500" /></svg>);
    case 'solar': return (<svg {...p}><rect x="3" y="4" width="18" height="11" rx="1" /><path d="M3 8h18M3 11.500h18M9 4v11M15 4v11" /><path d="M12 15v5M9 20h6" /></svg>);
  }
}

export type UiIcon = 'menu' | 'x' | 'check' | 'chevL' | 'chevR' | 'play' | 'pause' | 'sun' | 'moon' | 'home' | 'lock' | 'bulb' | 'reset' | 'alert' | 'arrowR' | 'list' | 'bars' | 'eye' | 'book' | 'tools' | 'cpu' | 'quiz' | 'flag' | 'doc' | 'trophy';

export function Ui({ name, size = 18, className, stroke = 2 }: P & { name: UiIcon }) {
  const p = base(size, stroke, className);
  switch (name) {
    case 'menu': return (<svg {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
    case 'x': return (<svg {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>);
    case 'check': return (<svg {...p}><path d="M5 12.500l4.500 4.500L19 7.500" /></svg>);
    case 'chevL': return (<svg {...p}><path d="M15 5l-7 7 7 7" /></svg>);
    case 'chevR': return (<svg {...p}><path d="M9 5l7 7-7 7" /></svg>);
    case 'play': return (<svg {...p} fill="currentColor"><path d="M8 5v14l11-7z" /></svg>);
    case 'pause': return (<svg {...p} fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>);
    case 'sun': return (<svg {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19" /></svg>);
    case 'moon': return (<svg {...p}><path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500z" /></svg>);
    case 'home': return (<svg {...p}><path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" /></svg>);
    case 'lock': return (<svg {...p}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>);
    case 'bulb': return (<svg {...p}><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.500 10.900c.700.600 1 1.300 1 2.100h5c0-.800.300-1.500 1-2.100A6 6 0 0 0 12 3z" /></svg>);
    case 'reset': return (<svg {...p}><path d="M4 12a8 8 0 1 0 3-6.200" /><path d="M4 4v4.500h4.500" /></svg>);
    case 'alert': return (<svg {...p}><path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.01" /></svg>);
    case 'arrowR': return (<svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
    case 'list': return (<svg {...p}><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>);
    case 'bars': return (<svg {...p}><path d="M5 20V10M12 20V4M19 20v-7" /></svg>);
    case 'eye': return (<svg {...p}><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>);
    case 'book': return (<svg {...p}><path d="M4 5a2 2 0 0 1 2-2h13v17H6a2 2 0 0 0-2 2z" /><path d="M4 19V5M9 7h6" /></svg>);
    case 'tools': return (<svg {...p}><path d="M14 6a4 4 0 0 0 5 5L10 20a2 2 0 0 1-3-3z" /><path d="M4 4l5 5M7 3l-4 4 3 3 4-4z" /></svg>);
    case 'cpu': return (<svg {...p}><rect x="6" y="6" width="12" height="12" rx="1.500" /><rect x="10" y="10" width="4" height="4" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></svg>);
    case 'quiz': return (<svg {...p}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M9 9.500a3 3 0 1 1 4 2.800c-.700.300-1 .900-1 1.700M12 17v.01" /></svg>);
    case 'flag': return (<svg {...p}><path d="M5 21V4M5 4h12l-2 4 2 4H5" /></svg>);
    case 'doc': return (<svg {...p}><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h7M9 17h7" /></svg>);
    case 'trophy': return (<svg {...p}><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4" /></svg>);
  }
}

export const STAGE_ICON: Record<string, UiIcon> = { watch: 'eye', read: 'book', practice: 'tools', simulate: 'cpu', quiz: 'quiz', apply: 'flag', review: 'doc' };
