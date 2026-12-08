// Selos que aparecem no canto da casa (como as classificações de lance do Chess.com).

export type BadgeKind =
  | 'correct'
  | 'incorrect'
  | 'best'
  | 'brilliant'
  | 'great'
  | 'good'
  | 'book'
  | 'inaccuracy'
  | 'mistake'
  | 'blunder'
  | 'miss'
  | 'mate'
  | 'winner'
  | 'hint';

export const BADGE_COLORS: Record<BadgeKind, string> = {
  correct: '#81B64C',
  incorrect: '#FA412D',
  best: '#81B64C',
  brilliant: '#26C2A3',
  great: '#749BBF',
  good: '#95B776',
  book: '#A88865',
  inaccuracy: '#F7C631',
  mistake: '#FFA459',
  blunder: '#FA412D',
  miss: '#FF7769',
  mate: '#FA412D',
  winner: '#F7C631',
  hint: '#F7C631',
};

const text = (t: string, size = 11) =>
  `<text x="12" y="12" dy="0.36em" text-anchor="middle" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial" font-weight="900" font-size="${size}" fill="#fff">${t}</text>`;

const ICONS: Record<BadgeKind, string> = {
  correct: '<path d="M6.5 12.4l3.6 3.6 7.4-7.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  incorrect:
    '<path d="M8 8l8 8M16 8l-8 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  best: '<path d="M12 5.2l2 4.3 4.6.5-3.4 3.1 1 4.6-4.2-2.4-4.2 2.4 1-4.6-3.4-3.1 4.6-.5z" fill="#fff"/>',
  brilliant: text('!!', 11),
  great: text('!', 13),
  good: '<path d="M7 12.6l3.2 3.2 6.8-7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  book: '<path d="M6.5 7.5c2.2-.8 4-.6 5.5.6v9c-1.5-1.1-3.3-1.3-5.5-.6zM17.5 7.5c-2.2-.8-4-.6-5.5.6v9c1.5-1.1 3.3-1.3 5.5-.6z" fill="#fff"/>',
  inaccuracy: text('?!', 10),
  mistake: text('?', 13),
  blunder: text('??', 10),
  miss: '<path d="M8 8l8 8M16 8l-8 8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>',
  mate: text('#', 13),
  winner:
    '<path d="M6.5 15.5l-1-7 3.6 2.6L12 6.5l2.9 4.6 3.6-2.6-1 7z" fill="#fff"/><rect x="6.5" y="16.3" width="11" height="1.8" rx=".6" fill="#fff"/>',
  hint: '<path d="M12 5.5a4.6 4.6 0 0 0-2.7 8.3c.5.4.8 1 .8 1.6v.6h3.8v-.6c0-.6.3-1.2.8-1.6A4.6 4.6 0 0 0 12 5.5zM10.1 17.4h3.8v1.2h-3.8z" fill="#fff"/>',
};

export function badgeSvg(kind: BadgeKind): string {
  const c = BADGE_COLORS[kind];
  return `<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12.8" r="11" fill="rgba(0,0,0,.28)"/><circle cx="12" cy="12" r="11" fill="${c}"/>${ICONS[kind]}</svg>`;
}
