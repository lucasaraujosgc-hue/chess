export interface UciLine {
  score: number;
  move: string;
}
export class UciEngine {
  constructor();
  ready(): Promise<void>;
  analyse(fen: string, depth?: number, multipv?: number): Promise<{ best: string | null; lines: UciLine[] }>;
  quit(): void;
}
