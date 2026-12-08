// Tipos do conteúdo didático. Todo o conteúdo é validado por scripts/validate-content.ts
// (lances legais, FEN válido, soluções conferidas).

export type School = 'fundamentos' | 'classica' | 'hipermoderna' | 'sovietica';
export type LessonKind =
  | 'metodo'
  | 'principios'
  | 'abertura'
  | 'defesa'
  | 'meio-jogo'
  | 'final'
  | 'tatica'
  | 'escola';

/**
 * Formas: 'e2e4' (seta laranja), 'e2e4:g' (seta verde), 'd5' (casa vermelha), 'd5:g' (casa verde).
 * Cores: o = laranja, g = verde, r = vermelho, b = azul, y = amarelo.
 */
export type ShapeSpec = string;

export interface Step {
  /** Título do capítulo (aparece no topo do painel) */
  section?: string;
  /** Texto do treinador. Markdown simples: **negrito**, *itálico*, listas "- ", {Nf3} = lance com figura */
  say?: string;
  /** Nova posição (FEN) — começa um novo exemplo */
  fen?: string;
  /** Lance(s) mostrados automaticamente, em SAN (inglês: N=cavalo, B=bispo, R=torre, Q=dama, K=rei) */
  play?: string | string[];
  /** Lance que o aluno deve encontrar. Lista = alternativas aceitas (a primeira é a "oficial"). */
  ask?: string | string[];
  /** Dica (aparece ao pedir dica) */
  hint?: string;
  /** Texto após acertar */
  ok?: string;
  /** Respostas a erros comuns: { 'Qh5': 'A dama sai cedo demais...' } */
  why?: Record<string, string>;
  /** Resposta automática do adversário depois do acerto */
  reply?: string;
  /** Setas e destaques */
  shapes?: ShapeSpec[];
  /** Orientação do tabuleiro a partir deste passo */
  orientation?: 'white' | 'black';
}

export interface DrillLine {
  /** Nome da linha, ex.: "Giuoco Piano — 4.c3" */
  name: string;
  /** Lances da linha (SAN com ou sem números) */
  moves: string;
  /** Lado que o aluno joga */
  side: 'w' | 'b';
  /** FEN inicial, se não for a posição inicial */
  fen?: string;
}

export interface Lesson {
  id: string;
  title: string;
  subtitle?: string;
  kind: LessonKind;
  school: School;
  /** Lado do aluno (orientação padrão do tabuleiro) */
  side?: 'w' | 'b';
  eco?: string;
  /** Minutos estimados */
  minutes?: number;
  /** Resumo mostrado na lista */
  summary: string;
  /** FEN inicial (padrão: posição inicial) */
  fen?: string;
  steps: Step[];
  /** Linhas para o treino com repetição espaçada */
  lines?: DrillLine[];
  /** Posições para jogar contra o computador */
  practice?: Practice[];
  tags?: string[];
}

export interface Practice {
  title: string;
  fen: string;
  side: 'w' | 'b';
  goal: 'mate' | 'win' | 'draw' | 'promote' | 'hold';
  say: string;
  /** força do computador (0-20) */
  level?: number;
}

export interface Puzzle {
  id: string;
  /** Posição com o lado que resolve na vez (ou, com `pre`, a posição antes do lance do adversário) */
  fen: string;
  /** Solução em SAN, alternando lados: "Nxe5 Bxd1 Bxf7+ Ke7 Nd5#" */
  moves: string;
  /** Lance do adversário que antecede o puzzle (animado antes de começar) */
  pre?: string;
  /** Alternativas aceitas: { índice do lance na solução: ['SAN', ...] } */
  alts?: Record<number, string[]>;
  theme: string;
  rating?: number;
  title?: string;
  hint?: string;
  explain?: string;
  source?: string;
}

export interface GameNote {
  /** Texto exibido depois do meio-lance `ply` (1 = primeiro lance das brancas) */
  say?: string;
  shapes?: ShapeSpec[];
  /** Se true, antes desse meio-lance o aluno tenta adivinhar o lance do mestre */
  guess?: boolean;
  /** Pergunta mostrada antes do lance, no modo "adivinhe o lance" */
  prompt?: string;
  hint?: string;
}

export interface MasterGame {
  id: string;
  title: string;
  white: string;
  black: string;
  event: string;
  year: number;
  result: '1-0' | '0-1' | '1/2-1/2';
  school: School;
  opening: string;
  eco?: string;
  summary: string;
  /** Lances (SAN) */
  moves: string;
  /** Notas por meio-lance; a chave 0 aparece antes do primeiro lance */
  notes: Record<number, GameNote>;
  /** Lado do ponto de vista sugerido */
  side?: 'w' | 'b';
  lessons?: string[];
}

export type PlanItem =
  | { type: 'lesson'; id: string }
  | { type: 'game'; id: string }
  | { type: 'puzzles'; theme?: string; count: number; label?: string }
  | { type: 'drill'; label?: string };

export interface PlanDay {
  title: string;
  items: PlanItem[];
}

export interface PlanModule {
  id: string;
  school: School;
  title: string;
  subtitle: string;
  intro: string;
  days: PlanDay[];
}

export const SCHOOL_NAMES: Record<School, string> = {
  fundamentos: 'Fundamentos',
  classica: 'Escola Clássica',
  hipermoderna: 'Escola Hipermoderna',
  sovietica: 'Escola Soviética',
};

export const KIND_NAMES: Record<LessonKind, string> = {
  metodo: 'Método',
  principios: 'Princípios',
  abertura: 'Abertura',
  defesa: 'Defesa',
  'meio-jogo': 'Meio-jogo',
  final: 'Final',
  tatica: 'Tática',
  escola: 'Escola',
};
