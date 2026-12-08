// Nomes de aberturas: base do Lichess (CC0, ~3.900 linhas com código ECO)
// + tradução para o português das famílias e dos termos mais comuns.
import { epd } from './util';

export interface OpeningEntry {
  eco: string;
  name: string; // nome original (inglês, como no Chess.com/Lichess)
  moves: string[]; // SAN
  epd: string;
}

let loaded: Promise<OpeningEntry[]> | null = null;
let byEpd = new Map<string, OpeningEntry>();
let entries: OpeningEntry[] = [];

export function loadOpenings(): Promise<OpeningEntry[]> {
  if (!loaded) {
    loaded = import('../content/data/openings.json').then((mod) => {
      const data = (mod as unknown as { default: { list: [string, string, string, string][] } }).default;
      entries = data.list.map(([eco, name, moves, e]) => ({ eco, name, moves: moves.split(' '), epd: e }));
      byEpd = new Map();
      for (const en of entries) {
        const prev = byEpd.get(en.epd);
        // em transposições, fica o nome com a linha mais curta
        if (!prev || en.moves.length < prev.moves.length) byEpd.set(en.epd, en);
      }
      return entries;
    });
  }
  return loaded;
}

export function openingsLoaded() {
  return entries.length > 0;
}
export function allOpenings() {
  return entries;
}

/** Nome da abertura para um FEN (exato). */
export function openingAt(fen: string): OpeningEntry | null {
  return byEpd.get(epd(fen)) ?? null;
}

/** Último nome conhecido ao longo de uma lista de FENs (como o Chess.com faz na análise). */
export function openingForLine(fens: string[]): OpeningEntry | null {
  for (let i = fens.length - 1; i >= 0; i--) {
    const o = byEpd.get(epd(fens[i]));
    if (o) return o;
  }
  return null;
}

/** Continuações com nome a partir de uma sequência de lances (para o explorador). */
export function continuations(moves: string[]): { san: string; entry: OpeningEntry; count: number }[] {
  const groups = new Map<string, { entry: OpeningEntry; count: number }>();
  for (const e of entries) {
    if (e.moves.length <= moves.length) continue;
    let ok = true;
    for (let i = 0; i < moves.length; i++)
      if (e.moves[i] !== moves[i]) {
        ok = false;
        break;
      }
    if (!ok) continue;
    const san = e.moves[moves.length];
    const g = groups.get(san);
    if (!g) groups.set(san, { entry: e, count: 1 });
    else {
      g.count++;
      if (e.moves.length < g.entry.moves.length) g.entry = e;
    }
  }
  return [...groups.entries()].map(([san, g]) => ({ san, ...g })).sort((a, b) => b.count - a.count);
}

// ------------------------- tradução -------------------------
const FAMILY: Record<string, string> = {
  'Sicilian Defense': 'Defesa Siciliana',
  'Ruy Lopez': 'Ruy López (Abertura Espanhola)',
  'French Defense': 'Defesa Francesa',
  "Queen's Gambit Declined": 'Gambito da Dama Recusado',
  "Queen's Gambit Accepted": 'Gambito da Dama Aceito',
  "Queen's Gambit": 'Gambito da Dama',
  'Italian Game': 'Abertura Italiana',
  'English Opening': 'Abertura Inglesa',
  "King's Gambit Accepted": 'Gambito do Rei Aceito',
  "King's Gambit Declined": 'Gambito do Rei Recusado',
  "King's Gambit": 'Gambito do Rei',
  "King's Indian Defense": 'Defesa Índia do Rei',
  "King's Indian Attack": 'Ataque Índio do Rei',
  'Caro-Kann Defense': 'Defesa Caro-Kann',
  'Nimzo-Indian Defense': 'Defesa Nimzo-Índia',
  "Queen's Pawn Game": 'Jogo do Peão da Dama',
  "King's Pawn Game": 'Jogo do Peão do Rei',
  "King's Pawn Opening": 'Abertura do Peão do Rei',
  "King's Knight Opening": 'Abertura do Cavalo do Rei',
  'Semi-Slav Defense': 'Defesa Semi-Eslava',
  'Semi-Slav Defense Accepted': 'Defesa Semi-Eslava Aceita',
  'Slav Defense': 'Defesa Eslava',
  'Dutch Defense': 'Defesa Holandesa',
  'Benoni Defense': 'Defesa Benoni',
  'Grünfeld Defense': 'Defesa Grünfeld',
  'Neo-Grünfeld Defense': 'Defesa Neo-Grünfeld',
  "Queen's Indian Defense": 'Defesa Índia da Dama',
  'Alekhine Defense': 'Defesa Alekhine',
  'Scotch Game': 'Abertura Escocesa',
  'Indian Defense': 'Defesa Índia',
  "Petrov's Defense": 'Defesa Petrov (Defesa Russa)',
  'Four Knights Game': 'Partida dos Quatro Cavalos',
  'Three Knights Opening': 'Abertura dos Três Cavalos',
  'Zukertort Opening': 'Abertura Zukertort',
  'Scandinavian Defense': 'Defesa Escandinava',
  'Philidor Defense': 'Defesa Philidor',
  'Réti Opening': 'Abertura Réti',
  'Nimzowitsch Defense': 'Defesa Nimzowitsch',
  'Vienna Game': 'Partida Vienense',
  'Vienna Gambit': 'Gambito Vienense',
  "Bishop's Opening": 'Abertura do Bispo',
  'Modern Defense': 'Defesa Moderna',
  'Catalan Opening': 'Abertura Catalã',
  'Pirc Defense': 'Defesa Pirc',
  'Bird Opening': 'Abertura Bird',
  'Tarrasch Defense': 'Defesa Tarrasch',
  'Polish Opening': 'Abertura Polonesa',
  'Polish Defense': 'Defesa Polonesa',
  'Blackmar-Diemer Gambit': 'Gambito Blackmar-Diemer',
  'Blackmar-Diemer Gambit Accepted': 'Gambito Blackmar-Diemer Aceito',
  'Blackmar-Diemer Gambit Declined': 'Gambito Blackmar-Diemer Recusado',
  'Bogo-Indian Defense': 'Defesa Bogo-Índia',
  'Hungarian Opening': 'Abertura Húngara',
  'Grob Opening': 'Abertura Grob',
  'Nimzo-Larsen Attack': 'Ataque Nimzo-Larsen',
  'Center Game': 'Partida do Centro',
  'Center Game Accepted': 'Partida do Centro Aceita',
  'Latvian Gambit': 'Gambito Letão',
  'Latvian Gambit Accepted': 'Gambito Letão Aceito',
  'Ponziani Opening': 'Abertura Ponziani',
  'Old Indian Defense': 'Defesa Índia Antiga',
  'Rat Defense': 'Defesa Rato',
  'Trompowsky Attack': 'Ataque Trompowsky',
  'Benko Gambit': 'Gambito Benko',
  'Benko Gambit Accepted': 'Gambito Benko Aceito',
  'Benko Gambit Declined': 'Gambito Benko Recusado',
  'Englund Gambit': 'Gambito Englund',
  'Englund Gambit Declined': 'Gambito Englund Recusado',
  'Owen Defense': 'Defesa Owen',
  'Torre Attack': 'Ataque Torre',
  'Danish Gambit': 'Gambito Dinamarquês',
  'Danish Gambit Accepted': 'Gambito Dinamarquês Aceito',
  'Danish Gambit Declined': 'Gambito Dinamarquês Recusado',
  'London System': 'Sistema Londres',
  'Elephant Gambit': 'Gambito Elefante',
  'Colle System': 'Sistema Colle',
  'Portuguese Opening': 'Abertura Portuguesa',
  'Hippopotamus Defense': 'Defesa Hipopótamo',
  'Kangaroo Defense': 'Defesa Canguru',
  'English Orangutan': 'Orangotango (Abertura Polonesa)',
  'Richter-Veresov Attack': 'Ataque Richter-Veresov',
  'Rapport-Jobava System': 'Sistema Rapport-Jobava',
  'Van Geet Opening': 'Abertura Van Geet',
  'Pterodactyl Defense': 'Defesa Pterodáctilo',
  'Lion Defense': 'Defesa Leão',
  'Borg Defense': 'Defesa Borg',
  'St. George Defense': 'Defesa São Jorge',
  'English Defense': 'Defesa Inglesa',
  'Mexican Defense': 'Defesa Mexicana',
  'Czech Defense': 'Defesa Tcheca',
  'Blumenfeld Countergambit': 'Contragambito Blumenfeld',
  'Blumenfeld Countergambit Accepted': 'Contragambito Blumenfeld Aceito',
  'Rubinstein Opening': 'Abertura Rubinstein',
  'Barnes Opening': 'Abertura Barnes',
  'Ware Opening': 'Abertura Ware',
  'Mieses Opening': 'Abertura Mieses',
  'Sodium Attack': 'Ataque Sódio',
  'Amar Opening': 'Abertura Amar',
  'Kádas Opening': 'Abertura Kádas',
  'Clemenz Opening': 'Abertura Clemenz',
  'Saragossa Opening': 'Abertura Saragoça',
  'Anderssen\'s Opening': 'Abertura Anderssen',
  'Bongcloud Attack': 'Ataque Bongcloud',
  'Global Opening': 'Abertura Global',
  'Valencia Opening': 'Abertura Valência',
  'Australian Defense': 'Defesa Australiana',
  'Dresden Opening': 'Abertura Dresden',
  'Irish Gambit': 'Gambito Irlandês',
  'Duras Gambit': 'Gambito Duras',
  'Slav Indian': 'Eslava-Índia',
  'East Indian Defense': 'Defesa Índia Oriental',
  'Goldsmith Defense': 'Defesa Goldsmith',
  'Horwitz Defense': 'Defesa Horwitz',
  'Montevideo Defense': 'Defesa Montevidéu',
  'Robatsch Defense': 'Defesa Robatsch',
  'Zukertort Defense': 'Defesa Zukertort',
  'Carr Defense': 'Defesa Carr',
  'Ware Defense': 'Defesa Ware',
  'Wade Defense': 'Defesa Wade',
  'Vulture Defense': 'Defesa Abutre',
  'Lemming Defense': 'Defesa Lêmingue',
  'Marienbad System': 'Sistema Marienbad',
  'Yusupov-Rubinstein System': 'Sistema Yusupov-Rubinstein',
};

type G = 'm' | 'f';
const ADJ: Record<string, [string, string]> = {
  Classical: ['Clássico', 'Clássica'],
  Modern: ['Moderno', 'Moderna'],
  Closed: ['Fechado', 'Fechada'],
  Open: ['Aberto', 'Aberta'],
  Normal: ['Normal', 'Normal'],
  Old: ['Antigo', 'Antiga'],
  Exchange: ['da Troca', 'da Troca'],
  Advance: ['do Avanço', 'do Avanço'],
  Accelerated: ['Acelerado', 'Acelerada'],
  Symmetrical: ['Simétrico', 'Simétrica'],
  Main: ['Principal', 'Principal'],
  Quiet: ['Tranquilo', 'Tranquila'],
  Fianchetto: ['do Fianqueto', 'do Fianqueto'],
  English: ['Inglês', 'Inglesa'],
  Yugoslav: ['Iugoslavo', 'Iugoslava'],
  Orthodox: ['Ortodoxo', 'Ortodoxa'],
  Hungarian: ['Húngaro', 'Húngara'],
  Russian: ['Russo', 'Russa'],
  Spanish: ['Espanhol', 'Espanhola'],
  Italian: ['Italiano', 'Italiana'],
  Austrian: ['Austríaco', 'Austríaca'],
  Dutch: ['Holandês', 'Holandesa'],
  Polish: ['Polonês', 'Polonesa'],
  Dragon: ['Dragão', 'Dragão'],
  'Two Knights': ['dos Dois Cavalos', 'dos Dois Cavalos'],
  'Three Knights': ['dos Três Cavalos', 'dos Três Cavalos'],
  'Four Knights': ['dos Quatro Cavalos', 'dos Quatro Cavalos'],
  Knight: ['do Cavalo', 'do Cavalo'],
  Bishop: ['do Bispo', 'do Bispo'],
  Queen: ['da Dama', 'da Dama'],
  King: ['do Rei', 'do Rei'],
  Rook: ['da Torre', 'da Torre'],
  Center: ['do Centro', 'do Centro'],
  Central: ['Central', 'Central'],
  Wing: ['de Ala', 'de Ala'],
  Berlin: ['Berlinense', 'Berlinense'],
  Delayed: ['Retardado', 'Retardada'],
  Deferred: ['Adiado', 'Adiada'],
  Reversed: ['Invertido', 'Invertida'],
  Hyperaccelerated: ['Hiperacelerado', 'Hiperacelerada'],
  'Accelerated Dragon': ['Dragão Acelerado', 'Dragão Acelerado'],
  'Hyperaccelerated Dragon': ['Dragão Hiperacelerado', 'Dragão Hiperacelerado'],
  'Fried Liver': ['Fried Liver', 'Fried Liver'],
  Positional: ['Posicional', 'Posicional'],
  Aggressive: ['Agressivo', 'Agressiva'],
  Gambit: ['Gambito', 'Gambito'],
  Counterattack: ['de Contra-ataque', 'de Contra-ataque'],
};
const EXACT: Record<string, string> = {
  'Main Line': 'Linha Principal',
  'Giuoco Piano': 'Giuoco Piano',
  'Giuoco Pianissimo': 'Giuoco Pianissimo',
  Accepted: 'Aceito',
  Declined: 'Recusado',
  Refused: 'Recusado',
  Closed: 'Fechada',
  Open: 'Aberta',
  "Fool's Mate": 'Mate do Louco',
  "Scholar's Mate": 'Mate do Pastor',
};

function adj(words: string, g: G): string {
  if (ADJ[words]) return ADJ[words][g === 'm' ? 0 : 1];
  return words;
}

function variation(v: string): string {
  v = v.trim();
  if (EXACT[v]) return EXACT[v];
  let m: RegExpExecArray | null;
  if ((m = /^(.+) Variation$/.exec(v))) return 'Variante ' + adj(m[1], 'f');
  if ((m = /^(.+) Gambit Accepted$/.exec(v))) return 'Gambito ' + adj(m[1], 'm') + ' Aceito';
  if ((m = /^(.+) Gambit Declined$/.exec(v))) return 'Gambito ' + adj(m[1], 'm') + ' Recusado';
  if ((m = /^(.+) Countergambit$/.exec(v))) return 'Contragambito ' + adj(m[1], 'm');
  if ((m = /^(.+) Gambit$/.exec(v))) return 'Gambito ' + adj(m[1], 'm');
  if ((m = /^(.+) Attack$/.exec(v))) return 'Ataque ' + adj(m[1], 'm');
  if ((m = /^(.+) Defense$/.exec(v))) return 'Defesa ' + adj(m[1], 'f');
  if ((m = /^(.+) System$/.exec(v))) return 'Sistema ' + adj(m[1], 'm');
  if ((m = /^(.+) Line$/.exec(v))) return 'Linha ' + adj(m[1], 'f');
  if ((m = /^(.+) Trap$/.exec(v))) return 'Armadilha ' + adj(m[1], 'f');
  if ((m = /^(.+) Opening$/.exec(v))) return 'Abertura ' + adj(m[1], 'f');
  if ((m = /^(.+) Formation$/.exec(v))) return 'Formação ' + adj(m[1], 'f');
  if ((m = /^(.+) Setup$/.exec(v))) return 'Esquema ' + adj(m[1], 'm');
  if ((m = /^(.+) Structure$/.exec(v))) return 'Estrutura ' + adj(m[1], 'f');
  return v.replace(/\bwith\b/g, 'com');
}

/** "Italian Game: Two Knights Defense, Fried Liver Attack" -> "Abertura Italiana: Defesa dos Dois Cavalos, Ataque Fried Liver" */
export function translateOpening(name: string): string {
  const [familyRaw, rest] = name.split(/:\s*/, 2).length === 2 ? [name.slice(0, name.indexOf(':')), name.slice(name.indexOf(':') + 1)] : [name, ''];
  let family = familyRaw.trim();
  let familyPt = FAMILY[family];
  if (!familyPt) {
    // "Queen's Indian Defense, with e3"
    const [f, ...w] = family.split(', ');
    familyPt = FAMILY[f] ? [FAMILY[f], ...w.map(variation)].join(', ') : family;
  }
  if (!rest) return familyPt;
  return familyPt + ': ' + rest.split(',').map(variation).join(', ');
}
