import type { PlanModule } from './types';

// Plano de estudos: 43 dias de conteúdo, em 4 módulos. Cada "dia" é uma sessão
// (estude no seu ritmo: o app sempre sugere o próximo item não concluído).
// Além dos itens abaixo, todo dia a tela "Hoje" inclui aquecimento tático
// e a revisão das linhas de abertura que vencem no dia (repetição espaçada).

export const PLAN: PlanModule[] = [
  {
    id: 'm0',
    school: 'fundamentos',
    title: 'Módulo 0 — Fundamentos',
    subtitle: 'O que separa os 800 dos 1200',
    intro:
      'Antes das escolas: método de estudo, princípios de abertura, peças penduradas, os motivos táticos básicos e os mates elementares. É aqui que estão os pontos mais fáceis de ganhar.',
    days: [
      { title: 'Método e checklist', items: [{ type: 'lesson', id: 'metodo' }, { type: 'puzzles', count: 5, label: '5 puzzles de aquecimento' }] },
      { title: 'Princípios da abertura', items: [{ type: 'lesson', id: 'principios-abertura' }, { type: 'puzzles', count: 5, label: '5 puzzles' }] },
      { title: 'Peças penduradas', items: [{ type: 'lesson', id: 'pecas-penduradas' }, { type: 'puzzles', count: 5, label: '5 puzzles' }] },
      { title: 'Garfos', items: [{ type: 'lesson', id: 'tat-garfo' }, { type: 'puzzles', theme: 'garfo', count: 5, label: 'Puzzles de garfo' }] },
      { title: 'Cravadas e espetos', items: [{ type: 'lesson', id: 'tat-cravada-espeto' }] },
      { title: 'Armadilhas de abertura', items: [{ type: 'lesson', id: 'armadilhas' }] },
      { title: 'Mates básicos I', items: [{ type: 'lesson', id: 'mate-dama' }, { type: 'lesson', id: 'mate-escada' }] },
      { title: 'Mates básicos II e descobertos', items: [{ type: 'lesson', id: 'mate-torre' }, { type: 'lesson', id: 'tat-descoberto' }] },
      { title: 'Remoção do defensor', items: [{ type: 'lesson', id: 'tat-defensor' }] },
      { title: 'Padrões de mate', items: [{ type: 'lesson', id: 'tat-mates' }, { type: 'puzzles', count: 8, label: '8 puzzles' }] },
    ],
  },
  {
    id: 'm1',
    school: 'classica',
    title: 'Módulo 1 — Escola Clássica',
    subtitle: 'Morphy, Steinitz, Tarrasch, Lasker e Capablanca',
    intro:
      'Centro de peões, desenvolvimento rápido, linhas abertas e acúmulo de pequenas vantagens. As aberturas abertas (1.e4 e5), o Gambito da Dama e o Sistema Londres; colunas abertas, postos avançados, o peão isolado e os finais de rei e peão.',
    days: [
      { title: 'A Escola Clássica', items: [{ type: 'lesson', id: 'escola-classica' }, { type: 'game', id: 'opera' }] },
      { title: 'Abertura Italiana', items: [{ type: 'lesson', id: 'italiana' }, { type: 'drill', label: 'Treinar as linhas' }] },
      { title: 'Dois Cavalos e Fried Liver', items: [{ type: 'lesson', id: 'dois-cavalos' }] },
      { title: '1...e5 de pretas', items: [{ type: 'lesson', id: 'abertas-pretas' }] },
      { title: 'Ruy López', items: [{ type: 'lesson', id: 'ruy-lopez' }] },
      { title: 'A era romântica', items: [{ type: 'game', id: 'imortal' }, { type: 'lesson', id: 'gambito-rei' }] },
      { title: 'Escocesa e Sempre-Viva', items: [{ type: 'lesson', id: 'escocesa' }, { type: 'game', id: 'evergreen' }] },
      { title: 'Gambito da Dama', items: [{ type: 'lesson', id: 'gambito-dama-recusado' }] },
      { title: 'Sistema Londres', items: [{ type: 'lesson', id: 'londres' }] },
      { title: 'Centro e colunas abertas', items: [{ type: 'lesson', id: 'mj-centro-colunas' }, { type: 'game', id: 'steinitz-bardeleben' }] },
      { title: 'Postos avançados e bispos', items: [{ type: 'lesson', id: 'mj-postos-bispos' }] },
      { title: 'O peão isolado', items: [{ type: 'lesson', id: 'mj-pdi' }, { type: 'game', id: 'rubinstein' }] },
      { title: 'Finais de rei e peão', items: [{ type: 'lesson', id: 'final-peao' }] },
      { title: 'Combinações clássicas', items: [{ type: 'lesson', id: 'tat-combinacoes' }, { type: 'puzzles', theme: 'classicos', count: 5, label: 'Golpes clássicos' }] },
    ],
  },
  {
    id: 'm2',
    school: 'hipermoderna',
    title: 'Módulo 2 — Escola Hipermoderna',
    subtitle: 'Nimzowitsch, Réti, Breyer, Alekhine e Grünfeld',
    intro:
      'Controlar o centro à distância, provocar e atacar o centro adversário, fianquetos, profilaxia, bloqueio e cadeias de peões. Réti, Inglesa, Índio do Rei (dos dois lados), Nimzo-Índia, Grünfeld, Alekhine, Pirc e Moderna.',
    days: [
      { title: 'A revolução hipermoderna', items: [{ type: 'lesson', id: 'escola-hipermoderna' }, { type: 'game', id: 'reti-tartakower' }] },
      { title: 'Réti e Inglesa', items: [{ type: 'lesson', id: 'reti-inglesa' }] },
      { title: 'Ataque Índio do Rei', items: [{ type: 'lesson', id: 'kia' }] },
      { title: 'Defesa Índia do Rei', items: [{ type: 'lesson', id: 'kid' }] },
      { title: 'Nimzo-Índia', items: [{ type: 'lesson', id: 'nimzo-india' }, { type: 'game', id: 'zugzwang' }] },
      { title: 'Grünfeld', items: [{ type: 'lesson', id: 'grunfeld' }, { type: 'game', id: 'seculo' }] },
      { title: 'Defesa Alekhine', items: [{ type: 'lesson', id: 'alekhine' }] },
      { title: 'Pirc e Moderna', items: [{ type: 'lesson', id: 'pirc-moderna' }] },
      { title: 'Profilaxia e cadeias', items: [{ type: 'lesson', id: 'mj-profilaxia' }] },
    ],
  },
  {
    id: 'm3',
    school: 'sovietica',
    title: 'Módulo 3 — Escola Soviética',
    subtitle: 'Botvinnik, Tal, Petrosian, Karpov e Kasparov',
    intro:
      'Análise concreta, dinamismo, iniciativa e preparação. Siciliana, Francesa, Caro-Kann e Eslava; o repertório de brancas contra elas; roques opostos e sacrifícios; o método de cálculo de Kotov; finais de torre.',
    days: [
      { title: 'A Escola Soviética', items: [{ type: 'lesson', id: 'escola-sovietica' }, { type: 'game', id: 'botvinnik-capablanca' }] },
      { title: 'Defesa Siciliana', items: [{ type: 'lesson', id: 'siciliana' }] },
      { title: 'De brancas contra as defesas', items: [{ type: 'lesson', id: 'repertorio-brancas-e4' }] },
      { title: 'Defesa Francesa', items: [{ type: 'lesson', id: 'francesa' }] },
      { title: 'Caro-Kann', items: [{ type: 'lesson', id: 'caro-kann' }, { type: 'game', id: 'polvo' }] },
      { title: 'Eslava e Semi-Eslava', items: [{ type: 'lesson', id: 'eslava' }] },
      { title: 'Iniciativa e sacrifícios', items: [{ type: 'lesson', id: 'mj-iniciativa' }, { type: 'game', id: 'kasparov-topalov' }] },
      { title: 'Cálculo', items: [{ type: 'lesson', id: 'calculo' }, { type: 'puzzles', count: 10, label: '10 puzzles calculando tudo antes' }] },
      { title: 'Finais de torre', items: [{ type: 'lesson', id: 'final-torre' }] },
      { title: 'Técnica de finais', items: [{ type: 'lesson', id: 'final-tecnica' }] },
    ],
  },
];
