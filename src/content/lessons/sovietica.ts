import type { Lesson } from '../types';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

// Módulo 3 — Escola Soviética (Botvinnik, Smyslov, Tal, Petrosian, Spassky, Karpov, Kasparov)

export const sovietica: Lesson[] = [
  {
    id: 'escola-sovietica',
    title: 'A Escola Soviética: ciência, dinamismo e cálculo',
    kind: 'escola',
    school: 'sovietica',
    minutes: 10,
    summary: 'Botvinnik e seus herdeiros: preparação científica, iniciativa acima do material e análise concreta acima das regras.',
    steps: [
      {
        section: 'Uma escola de campeões',
        say: `De 1948 a 1972 todos os campeões mundiais foram soviéticos: **Botvinnik**, **Smyslov**, **Tal**, **Petrosian** e **Spassky**. Depois vieram **Karpov** e **Kasparov**. Foi o resultado de um sistema: clubes, os "Palácios dos Pioneiros", treinadores profissionais e muito estudo.

O patriarca foi **Mikhail Botvinnik** (1911–1995), campeão mundial em três períodos entre 1948 e 1963 e, depois, professor de Karpov, Kasparov e Kramnik.`,
      },
      {
        say: `As marcas da escola soviética:
- **Análise concreta acima das regras**: as regras clássicas são pontos de partida, mas a posição concreta manda;
- **Dinamismo**: iniciativa, atividade e tempo podem valer mais que material ou estrutura;
- **Preparação científica**: estudar aberturas a fundo e preparar-se para cada adversário;
- **Autoanálise**: Botvinnik publicava as análises das próprias partidas para que fossem criticadas — e treinava como um atleta;
- **Finais e cálculo** como disciplina diária (Averbakh, Dvoretsky).`,
      },
      {
        say: `Cada campeão acrescentou algo:
- **Tal**, o "Mago de Riga": sacrifícios intuitivos e iniciativa;
- **Petrosian**: profilaxia e o **sacrifício posicional de qualidade** (torre por peça menor);
- **Karpov**: técnica, restrição e manobras;
- **Kasparov**: preparação profunda e dinamismo máximo.

As defesas favoritas da escola: **Siciliana**, **Índia do Rei**, **Francesa** (Botvinnik), **Caro-Kann** (Botvinnik, Karpov) e **Eslava/Semi-Eslava**.`,
      },
      {
        section: 'Iniciativa vale um peão',
        fen: START,
        orientation: 'black',
        say: `Um exemplo do espírito soviético: na 16ª partida do Mundial de 1985, Kasparov entregou um peão na abertura para prender os cavalos brancos na borda. Veja o gambito:`,
        play: ['e4', 'c5', 'Nf3', 'e6', 'd4', 'cxd4', 'Nxd4', 'Nc6', 'Nb5', 'd6', 'c4', 'Nf6', 'N1c3', 'a6', 'Na3'],
        shapes: ['a3:r'],
      },
      {
        say: 'O gambito de Kasparov:',
        ask: 'd5',
        reply: 'cxd5',
        ok: 'As pretas entregam um peão para abrir o jogo enquanto o cavalo de a3 está fora de ação.',
      },
      {
        say: 'Recupere a iniciativa abrindo o centro.',
        ask: 'exd5',
        reply: 'exd5',
      },
      {
        say: 'O cavalo salta para b4 rumo a d3.',
        ask: 'Nb4',
        ok: `As pretas estão um peão abaixo, mas desenvolvidas, com peças ativas e o cavalo de a3 fora de jogo. Kasparov colocou um cavalo em d3 — o famoso **polvo** — e venceu. Veja a partida completa em **Partidas**.

Neste módulo: Siciliana, Francesa, Caro-Kann, Eslava, o repertório de brancas contra essas defesas, iniciativa, cálculo e finais de torre.`,
      },
    ],
  },

  {
    id: 'siciliana',
    title: 'Defesa Siciliana: Najdorf e Dragão',
    subtitle: '1.e4 c5',
    kind: 'defesa',
    school: 'sovietica',
    side: 'b',
    eco: 'B20–B99',
    minutes: 18,
    summary: 'A defesa de luta mais popular contra 1.e4: desequilíbrio, coluna c semiaberta e contra-ataque.',
    steps: [
      {
        section: 'Assimetria',
        orientation: 'black',
        say: `A **Defesa Siciliana** responde {1.e4} com {1...c5}: as pretas controlam d4 com um peão de flanco e criam uma posição **assimétrica**. Depois de {d4} e {cxd4}, as pretas ficam com **dois peões centrais contra um** e a **coluna c semiaberta**; as brancas ganham espaço e desenvolvimento.

Foi a defesa de Botvinnik, Tal, Fischer e Kasparov — a mais jogada no xadrez de alto nível.`,
        play: ['e4'],
      },
      {
        say: 'Jogue a Siciliana.',
        ask: 'c5',
        reply: 'Nf3',
      },
      {
        say: 'Prepare {...Nf6} sem permitir {e5}.',
        ask: 'd6',
        why: { Nc6: '{2...Nc6} também é ótimo (Clássica, Sveshnikov). Aqui seguimos {2...d6}.', e6: '{2...e6} leva à Paulsen/Taimanov/Scheveningen.' },
        reply: 'd4',
      },
      {
        say: 'Troque o peão de flanco pelo central.',
        ask: 'cxd4',
        reply: 'Nxd4',
      },
      {
        say: 'Desenvolva atacando e4.',
        ask: 'Nf6',
        reply: 'Nc3',
      },
      {
        section: 'A Najdorf',
        say: 'O lance de **Miguel Najdorf**: um peão modesto que controla b5 (tirando a casa dos cavalos e do bispo branco) e prepara {...e5} ou {...b5}.',
        ask: 'a6',
        why: { g6: '{5...g6} é a **Variante do Dragão** (veja adiante).', e6: '{5...e6} é a Scheveningen.', Nc6: '{5...Nc6} é a Siciliana Clássica.' },
        reply: 'Be3',
        ok: '**Najdorf.** As brancas escolheram o **Ataque Inglês** ({6.Be3}, {f3}, {Qd2}, roque grande e {g4}).',
        shapes: ['b5:g'],
      },
      {
        say: 'Ganhe espaço com tempo: o peão ataca o cavalo de d4.',
        ask: 'e5',
        reply: 'Nb3',
        ok: 'A casa **d5** ficou fraca (nenhum peão preto a defende) — as pretas vão vigiá-la com peças.',
        shapes: ['d5:y'],
      },
      {
        say: 'Desenvolva o bispo vigiando d5.',
        ask: 'Be6',
        reply: 'f3',
      },
      {
        say: 'Desenvolva o outro bispo.',
        ask: 'Be7',
        reply: 'Qd2',
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        reply: 'O-O-O',
        ok: '**Roques opostos**: começa a corrida de ataques.',
      },
      {
        say: 'O cavalo vai para d7, de onde pode ir a b6 ou f6 e liberar a coluna c.',
        ask: 'Nbd7',
        ok: `**Planos na Najdorf (Ataque Inglês)**:
- Brancas: {g4–g5}, {h4–h5}: avalanche de peões contra o roque preto; {Nd5} na casa fraca;
- Pretas: {...b5–b4}, {...Rc8}, {...Qc7}, {...Nb6–c4}: ataque pela coluna c e pela ala da dama; às vezes o sacrifício de qualidade {...Rxc3}.

Quem chegar primeiro ao rei vence. Na Siciliana, **tempo é tudo**.`,
        shapes: ['g2g4:r', 'b7b5:g', 'c8c3:g'],
      },
      {
        section: 'O Dragão',
        fen: START,
        say: `No **Dragão** ({5...g6}), o bispo vai para g7 e varre a grande diagonal. O nome vem da estrutura de peões, que lembraria a constelação do Dragão.

A arma das brancas é o **Ataque Iugoslavo**: {Be3}, {f3}, {Qd2}, {Bc4}, roque grande, {h4–h5} e {Bh6} para trocar o bispo-dragão.`,
        play: ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'g6', 'Be3', 'Bg7', 'f3', 'O-O', 'Qd2', 'Nc6', 'Bc4', 'Bd7', 'O-O-O', 'Rc8', 'Bb3', 'Ne5'],
        shapes: ['g7a1:g', 'h2h4:r', 'e3h6:r', 'c8c3:g'],
      },
      {
        say: `Posição clássica do Dragão Iugoslavo. Ideias:
- **Pretas**: {...Nc4} trocando o bispo de e3, pressão na coluna c, e o famoso **sacrifício de qualidade {...Rxc3}**, que destrói o roque branco;
- **Brancas**: {h4–h5}, {Bh6} (trocar o bispo de g7) e mate na coluna h.

O Dragão é para quem gosta de ataque. A Najdorf é mais flexível. Escolha uma e treine as linhas!`,
      },
      {
        section: 'Os nomes das Sicilianas',
        say: `Para reconhecer no Chess.com:
- {2...d6} + {5...a6}: **Najdorf**; {5...g6}: **Dragão**; {5...e6}: **Scheveningen**; {5...Nc6}: **Clássica**;
- {2...Nc6} + {...e5}: **Sveshnikov**; {2...e6}: **Paulsen/Kan** e **Taimanov**;
- {2...g6}/{...Nc6} + {...g6}: **Dragão Acelerado**.

E as **anti-sicilianas** das brancas: **Alapin** ({2.c3}), **Grand Prix** ({2.Nc3} + {f4}), **Smith-Morra** ({2.d4 cxd4 3.c3}), **Rossolimo** ({2...Nc6 3.Bb5}) e **Moscou** ({2...d6 3.Bb5+}). Veja as respostas nas linhas de treino.`,
      },
    ],
    lines: [
      {
        name: 'Najdorf — Ataque Inglês (6.Be3)',
        side: 'b',
        moves: '1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be3 e5 7.Nb3 Be6 8.f3 Be7 9.Qd2 O-O 10.O-O-O Nbd7',
      },
      { name: 'Najdorf — 6.Be2 (Clássica)', side: 'b', moves: '1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6 6.Be2 e5 7.Nb3 Be7 8.O-O O-O 9.Be3 Be6' },
      {
        name: 'Dragão — Ataque Iugoslavo',
        side: 'b',
        moves: '1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 6.Be3 Bg7 7.f3 O-O 8.Qd2 Nc6 9.Bc4 Bd7 10.O-O-O Rc8 11.Bb3 Ne5',
      },
      { name: 'Contra a Alapin (2.c3 d5)', side: 'b', moves: '1.e4 c5 2.c3 d5 3.exd5 Qxd5 4.d4 Nf6 5.Nf3 e6 6.Be2 Nc6 7.O-O cxd4 8.cxd4 Be7' },
      {
        name: 'Contra a Moscou (3.Bb5+)',
        side: 'b',
        moves: '1.e4 c5 2.Nf3 d6 3.Bb5+ Bd7 4.Bxd7+ Qxd7 5.O-O Nc6 6.c3 Nf6 7.Re1 e6 8.d4 cxd4 9.cxd4 d5 10.e5 Ne4',
      },
    ],
  },

  {
    id: 'francesa',
    title: 'Defesa Francesa',
    subtitle: '1.e4 e6 2.d4 d5',
    kind: 'defesa',
    school: 'sovietica',
    side: 'b',
    eco: 'C00–C19',
    minutes: 14,
    summary: 'A defesa de Botvinnik: cadeia de peões, ataque à base com ...c5 e o eterno problema do bispo de c8.',
    steps: [
      {
        section: 'Sólida e contra-atacante',
        orientation: 'black',
        say: `A **Defesa Francesa** leva o nome de um match por correspondência Paris × Londres (1834). Foi a arma de **Botvinnik** nos anos 1940–50, sobretudo a Variante **Winawer**.

Ideia: {...e6} e {...d5} desafiam e4. Muitas vezes as brancas avançam {e5} e surge uma **cadeia de peões**: as pretas atacam a **base** (d4) com {...c5} e a cabeça (e5) com {...f6}.`,
        play: ['e4'],
      },
      {
        say: 'Prepare {...d5}.',
        ask: 'e6',
        reply: 'd4',
      },
      {
        say: 'Desafie o centro.',
        ask: 'd5',
        reply: 'e5',
        ok: 'As brancas avançaram: **Variante do Avanço**. Surge a cadeia d4–e5.',
        shapes: ['d4:r', 'e5:y'],
      },
      {
        say: 'Ataque a base da cadeia!',
        ask: 'c5',
        reply: 'c3',
      },
      {
        say: 'Mais pressão em d4.',
        ask: 'Nc6',
        reply: 'Nf3',
      },
      {
        say: 'A Dama ataca d4 e b2.',
        ask: 'Qb6',
        reply: 'a3',
        ok: '{6.a3} prepara {b4}, ganhando espaço na ala da dama.',
      },
      {
        say: 'Feche a ala da dama antes de {b4}.',
        ask: 'c4',
        reply: 'Nbd2',
      },
      {
        say: 'O cavalo vai para a5 e depois b3: um posto avançado.',
        ask: 'Na5',
        ok: `**Planos na Francesa do Avanço**: as pretas jogam na ala da dama ({...Na5–b3}, {...Bd7}, {...O-O-O} às vezes) e preparam {...f6} contra a cabeça da cadeia. As brancas atacam no flanco do rei ({Be2}, {O-O}, {Nf1–g3}, {h4}).

**O bispo de c8** continua sendo o problema da Francesa: ele é "mau" (os peões pretos estão em casas claras). Soluções: trocá-lo por {...b6} e {...Ba6}, ou ativá-lo via d7–e8–h5.`,
        shapes: ['a5b3:g', 'f7f6:o', 'c8:y'],
      },
      {
        section: 'A Winawer de Botvinnik',
        fen: START,
        say: 'Contra {3.Nc3}, Botvinnik jogava a **Winawer** {3...Bb4}: cravar o cavalo e, depois de {e5}, trocar o bispo por ele dobrando os peões brancos.',
        play: ['e4', 'e6', 'd4', 'd5', 'Nc3', 'Bb4', 'e5', 'c5', 'a3', 'Bxc3+', 'bxc3', 'Ne7', 'Nf3', 'Nbc6', 'a4', 'Qa5', 'Qd2', 'Bd7'],
        shapes: ['c3:y', 'c5d4:o'],
      },
      {
        say: `Na Winawer, as brancas têm o **par de bispos** e espaço; as pretas têm uma estrutura melhor (os peões dobrados em c3/c2) e atacam na ala da dama. É um desequilíbrio típico da escola soviética: estrutura × bispos.`,
      },
      {
        section: 'Outras variantes',
        fen: START,
        say: `Os nomes das variantes:
- {3.e5}: **Avanço**; {3.exd5 exd5}: **Trocas** (simétrica, sólida);
- {3.Nd2}: **Tarrasch** (responda {3...c5});
- {3.Nc3 Bb4}: **Winawer**; {3.Nc3 Nf6}: **Clássica**; {3.Nc3 dxe4}: **Rubinstein**.

Veja a Tarrasch:`,
        play: ['e4', 'e6', 'd4', 'd5', 'Nd2', 'c5', 'exd5', 'Qxd5', 'Ngf3', 'cxd4', 'Bc4', 'Qd6', 'O-O', 'Nf6', 'Nb3', 'Nc6', 'Nbxd4', 'Nxd4', 'Nxd4', 'a6'],
        shapes: ['d6:g'],
      },
      {
        say: 'As pretas ficaram com a estrutura sã e as peças livres. Plano: {...Qc7}, {...Bd6}/{...Be7}, roque e desenvolvimento do bispo de c8 via {...b5}/{...Bb7}.',
      },
    ],
    lines: [
      { name: 'Francesa — Avanço (6.a3 c4)', side: 'b', moves: '1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Qb6 6.a3 c4 7.Nbd2 Na5' },
      {
        name: 'Francesa — Tarrasch (3...c5 4.exd5 Qxd5)',
        side: 'b',
        moves: '1.e4 e6 2.d4 d5 3.Nd2 c5 4.exd5 Qxd5 5.Ngf3 cxd4 6.Bc4 Qd6 7.O-O Nf6 8.Nb3 Nc6 9.Nbxd4 Nxd4 10.Nxd4 a6',
      },
      { name: 'Francesa — Winawer posicional', side: 'b', moves: '1.e4 e6 2.d4 d5 3.Nc3 Bb4 4.e5 c5 5.a3 Bxc3+ 6.bxc3 Ne7 7.Nf3 Nbc6 8.a4 Qa5 9.Qd2 Bd7' },
      { name: 'Francesa — Trocas', side: 'b', moves: '1.e4 e6 2.d4 d5 3.exd5 exd5 4.Nf3 Nf6 5.Bd3 Bd6 6.O-O O-O 7.Bg5 Bg4' },
    ],
  },

  {
    id: 'caro-kann',
    title: 'Defesa Caro-Kann',
    subtitle: '1.e4 c6 2.d4 d5',
    kind: 'defesa',
    school: 'sovietica',
    side: 'b',
    eco: 'B10–B19',
    minutes: 14,
    summary: 'Solidez de Botvinnik e Karpov: o bispo de c8 sai antes de ...e6 e as pretas ficam com uma estrutura sem fraquezas.',
    steps: [
      {
        section: 'Francesa sem o bispo mau',
        orientation: 'black',
        say: `A **Caro-Kann** (de Horatio Caro e Marcus Kann, fim do século XIX) é como a Francesa, mas com {...c6} preparando {...d5}: assim o **bispo de c8 sai antes** de {...e6} e não fica preso.

Botvinnik a usou em matches pelo título mundial; Karpov a tornou uma de suas armas. Sólida e com ótimos finais.`,
        play: ['e4'],
      },
      {
        say: 'Prepare {...d5}.',
        ask: 'c6',
        reply: 'd4',
      },
      {
        say: 'Ataque e4.',
        ask: 'd5',
        reply: 'Nc3',
      },
      {
        say: 'Troque no centro.',
        ask: 'dxe4',
        reply: 'Nxe4',
      },
      {
        section: 'A Clássica (4...Bf5)',
        say: 'A ideia da Caro-Kann: o bispo sai **antes** de {...e6}.',
        ask: 'Bf5',
        why: {
          Nd7: '{4...Nd7} (Karpov) também é ótima — mas cuidado: {5.Qe2 Ngf6??} {6.Nd6#} é um mate sufocado famoso!',
          Nf6: '{4...Nf6} é jogável, mas aceita peões dobrados depois de {Nxf6+}.',
        },
        reply: 'Ng3',
      },
      {
        say: 'O bispo recua para g6, ainda ativo.',
        ask: 'Bg6',
        reply: 'h4',
        ok: 'As brancas ameaçam {h5}, prendendo o bispo.',
      },
      {
        say: 'Dê uma casa de fuga ao bispo.',
        ask: 'h6',
        reply: 'Nf3',
      },
      {
        say: 'Desenvolva o cavalo para d7 (controla e5).',
        ask: 'Nd7',
        reply: 'h5',
      },
      {
        say: 'Recue o bispo.',
        ask: 'Bh7',
        reply: 'Bd3',
      },
      {
        say: 'Troque os bispos.',
        ask: 'Bxd3',
        reply: 'Qxd3',
      },
      {
        say: 'Agora sim {...e6}: o bispo já saiu.',
        ask: 'e6',
        ok: `Estrutura típica da Caro-Kann Clássica: as pretas não têm fraquezas e o "bispo mau" foi trocado. Planos: {...Ngf6}, {...Qc7}, {...O-O-O} e {...c5} no momento certo. As brancas têm espaço e o peão de h5 (que pode virar alvo no final!).`,
      },
      {
        section: 'Armadilha: o mate de 6.Nd6#',
        fen: START,
        orientation: 'black',
        say: 'Uma armadilha famosa da Caro-Kann com {4...Nd7}:',
        play: ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Nd7', 'Qe2', 'Ngf6', 'Nd6#'],
        shapes: ['d6e8:r'],
      },
      {
        say: 'O peão e7 está **cravado** pela Dama de e2 e o rei está cercado: mate sufocado. Lição: com a Dama branca em e2, jogue {...Ndf6} (não {...Ngf6}).',
      },
      {
        section: 'Avanço, Trocas e Panov',
        fen: START,
        say: `Outras variantes:
- **Avanço** {3.e5}: {3...Bf5} (o bispo sai antes de {...e6}) e depois {...e6}, {...c5};
- **Trocas** {3.exd5 cxd5 4.Bd3}: estrutura simétrica;
- **Ataque Panov** {3.exd5 cxd5 4.c4}: as brancas ficam com o **peão isolado** (veja a lição do PDI).

Veja o Avanço:`,
        play: ['e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Nd7', 'O-O', 'Ne7'],
        shapes: ['c6c5:g', 'e7f5:g'],
      },
      {
        say: 'Plano das pretas no Avanço: {...c5} atacando a base da cadeia (como na Francesa, mas com o bispo de f5 bem colocado), {...Nc6} e {...Qb6}.',
      },
    ],
    lines: [
      {
        name: 'Caro-Kann Clássica',
        side: 'b',
        moves: '1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng3 Bg6 6.h4 h6 7.Nf3 Nd7 8.h5 Bh7 9.Bd3 Bxd3 10.Qxd3 e6',
      },
      { name: 'Caro-Kann Avanço (sistema Short)', side: 'b', moves: '1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nf3 e6 5.Be2 Nd7 6.O-O Ne7' },
      { name: 'Caro-Kann Trocas', side: 'b', moves: '1.e4 c6 2.d4 d5 3.exd5 cxd5 4.Bd3 Nc6 5.c3 Nf6 6.Bf4 Bg4 7.Qb3 Qd7' },
      { name: 'Caro-Kann Panov', side: 'b', moves: '1.e4 c6 2.d4 d5 3.exd5 cxd5 4.c4 Nf6 5.Nc3 e6 6.Nf3 Be7 7.cxd5 Nxd5' },
    ],
  },

  {
    id: 'eslava',
    title: 'Defesa Eslava e Semi-Eslava',
    subtitle: '1.d4 d5 2.c4 c6',
    kind: 'defesa',
    school: 'sovietica',
    side: 'b',
    eco: 'D10–D19, D43–D49',
    minutes: 12,
    summary: 'Defender d5 com o peão c, liberando o bispo de c8. A Semi-Eslava de Botvinnik é uma das linhas mais afiadas do xadrez.',
    steps: [
      {
        section: 'O bispo livre',
        orientation: 'black',
        say: `A **Defesa Eslava** defende d5 com {...c6} em vez de {...e6}: o bispo de c8 fica livre para sair (para f5 ou g4). Foi muito analisada por jogadores eslavos e soviéticos; a **Semi-Eslava** com a **Variante Botvinnik** é famosa por sua complexidade.`,
        play: ['d4'],
      },
      {
        say: 'Primeiro lance.',
        ask: 'd5',
        reply: 'c4',
      },
      {
        say: 'Defenda d5 com o peão c.',
        ask: 'c6',
        reply: 'Nf3',
      },
      {
        say: 'Desenvolva.',
        ask: 'Nf6',
        reply: 'Nc3',
      },
      {
        say: 'Capture em c4. As pretas não tentam segurar o peão a qualquer custo: a ideia é ganhar tempo para desenvolver o bispo de c8.',
        ask: 'dxc4',
        reply: 'a4',
        ok: '{5.a4} impede {...b5}. As brancas vão recuperar o peão.',
      },
      {
        say: 'O bispo sai antes de {...e6} — a vantagem da Eslava.',
        ask: 'Bf5',
        reply: 'e3',
      },
      {
        say: 'Agora {...e6}.',
        ask: 'e6',
        reply: 'Bxc4',
      },
      {
        say: 'Crave o cavalo e controle e4.',
        ask: 'Bb4',
        reply: 'O-O',
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        ok: 'A **Eslava Principal**: as pretas têm todas as peças ativas e o bispo de f5 fora da cadeia. As brancas buscam {e4} com {Qe2}, {Nh4} e {f3}.',
      },
      {
        section: 'A Semi-Eslava',
        fen: START,
        say: 'Com {...e6} **e** {...c6} surge a **Semi-Eslava** — mais fechada, mas com o contra-ataque {...dxc4} e {...b5}. A Variante **Meran**:',
        play: ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'e6', 'e3', 'Nbd7', 'Bd3', 'dxc4', 'Bxc4', 'b5', 'Bd3', 'Bb7'],
        shapes: ['b7h1:g', 'c6c5:o'],
      },
      {
        say: `O bispo vai para b7 e as pretas preparam {...a6} e {...c5}.

Na **Variante Botvinnik** ({5.Bg5 dxc4 6.e4 b5 7.e5 h6 8.Bh4 g5}), as complicações são enormes — um símbolo do dinamismo soviético. Para começar, prefira a Eslava Principal ou a Meran.`,
      },
      {
        section: 'Eslava das Trocas',
        fen: START,
        say: 'Se as brancas trocarem cedo ({3.cxd5 cxd5}), a posição fica simétrica e tranquila. Desenvolva com {...Nc6} e {...Bf5}.',
        play: ['d4', 'd5', 'c4', 'c6', 'cxd5', 'cxd5', 'Nc3', 'Nf6', 'Bf4', 'Nc6', 'e3', 'Bf5'],
      },
    ],
    lines: [
      { name: 'Eslava Principal (5.a4 Bf5)', side: 'b', moves: '1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4 5.a4 Bf5 6.e3 e6 7.Bxc4 Bb4 8.O-O O-O' },
      { name: 'Semi-Eslava Meran', side: 'b', moves: '1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 e6 5.e3 Nbd7 6.Bd3 dxc4 7.Bxc4 b5 8.Bd3 Bb7' },
      { name: 'Eslava das Trocas', side: 'b', moves: '1.d4 d5 2.c4 c6 3.cxd5 cxd5 4.Nc3 Nf6 5.Bf4 Nc6 6.e3 Bf5' },
    ],
  },

  {
    id: 'repertorio-brancas-e4',
    title: 'De brancas contra as defesas: Siciliana, Francesa, Caro-Kann e outras',
    subtitle: 'Repertório para quem joga 1.e4',
    kind: 'abertura',
    school: 'sovietica',
    side: 'w',
    minutes: 16,
    summary: 'Respostas práticas para quem abre 1.e4: Alapin contra a Siciliana, Avanço contra Francesa e Caro-Kann, e mais.',
    steps: [
      {
        section: 'Contra a Siciliana: Alapin',
        say: `Se você joga a Italiana, precisa de uma resposta contra **1...c5**. A Siciliana Aberta exige muita teoria; a **Variante Alapin** ({2.c3}) prepara {d4} para recapturar com peão — e leva a estruturas que você já conhece (inclusive o peão isolado!).`,
        play: ['e4', 'c5'],
      },
      {
        say: 'Prepare {d4} com o peão c.',
        ask: 'c3',
        reply: 'd5',
        ok: '{2...d5} é uma das respostas principais.',
      },
      {
        say: 'Troque.',
        ask: 'exd5',
        reply: 'Qxd5',
      },
      {
        say: 'Ocupe o centro (a Dama preta em d5 não pode ser atacada por {Nc3}, pois o peão está em c3).',
        ask: 'd4',
        reply: 'Nf6',
      },
      {
        say: 'Desenvolva.',
        ask: 'Nf3',
        reply: 'e6',
      },
      {
        say: 'Bispo para e2 (ou d3).',
        ask: 'Be2',
        reply: 'Nc6',
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        reply: 'cxd4',
      },
      {
        say: 'Recapture com o peão.',
        ask: 'cxd4',
        ok: 'Você fica com o **peão isolado em d4**: peças ativas, casa e5 para o cavalo e chances de ataque (veja a lição do PDI). Uma posição clara e sem teoria excessiva.',
        shapes: ['d4:y', 'f3e5:g'],
      },
      {
        section: 'Contra a Francesa: Avanço',
        fen: START,
        say: 'Contra a **Francesa**, o **Avanço** ({3.e5}) ganha espaço e evita a teoria da Winawer.',
        play: ['e4', 'e6', 'd4', 'd5'],
      },
      {
        say: 'Avance.',
        ask: 'e5',
        reply: 'c5',
      },
      {
        say: 'Apoie d4 com o peão c.',
        ask: 'c3',
        reply: 'Nc6',
      },
      {
        say: 'Mais um defensor de d4.',
        ask: 'Nf3',
        reply: 'Qb6',
      },
      {
        say: 'O lance moderno: prepara {b4}.',
        ask: 'a3',
        ok: 'Se {...c4}, as brancas jogam {Nbd2}, {Be2}, {O-O} e atacam no flanco do rei; se {...cxd4}, {cxd4} e {b4}. O espaço é seu.',
      },
      {
        section: 'Contra a Caro-Kann: Avanço',
        fen: START,
        say: 'Contra a **Caro-Kann**, o **Avanço** com o "sistema Short" ({Nf3}, {Be2}, {O-O}) é simples e sólido.',
        play: ['e4', 'c6', 'd4', 'd5'],
      },
      {
        say: 'Avance.',
        ask: 'e5',
        reply: 'Bf5',
      },
      {
        say: 'Desenvolva.',
        ask: 'Nf3',
        reply: 'e6',
      },
      {
        say: 'Bispo em e2 e roque.',
        ask: 'Be2',
        ok: 'Plano: {O-O}, {c3}, {Nbd2}–{b3}, às vezes {Nh4} para trocar o bispo de f5. Espaço e jogo fácil.',
      },
      {
        section: 'Contra a Escandinava',
        fen: START,
        say: 'Contra {1...d5} (**Escandinava**), lembre-se da lição dos princípios: desenvolva atacando a Dama.',
        play: ['e4', 'd5', 'exd5', 'Qxd5'],
      },
      {
        say: 'Desenvolva com tempo.',
        ask: 'Nc3',
        reply: 'Qa5',
      },
      {
        say: 'Centro.',
        ask: 'd4',
        reply: 'Nf6',
      },
      {
        say: 'Desenvolva.',
        ask: 'Nf3',
        reply: 'Bf5',
      },
      {
        say: 'Bispo ativo.',
        ask: 'Bc4',
        reply: 'e6',
      },
      {
        say: 'Um lance útil: o bispo sai da cravada e ameaça {Nd5} descobrindo ataque à Dama.',
        ask: 'Bd2',
        ok: 'As brancas têm desenvolvimento melhor. Contra a **Pirc/Moderna** use {Be3}, {Qd2}, {f3} (como Kasparov); contra a **Alekhine**, a Moderna {4.Nf3}.',
      },
    ],
    lines: [
      { name: 'Alapin contra 2...d5', side: 'w', moves: '1.e4 c5 2.c3 d5 3.exd5 Qxd5 4.d4 Nf6 5.Nf3 e6 6.Be2 Nc6 7.O-O cxd4 8.cxd4' },
      { name: 'Francesa do Avanço (6.a3)', side: 'w', moves: '1.e4 e6 2.d4 d5 3.e5 c5 4.c3 Nc6 5.Nf3 Qb6 6.a3 c4 7.Nbd2' },
      { name: 'Caro-Kann Avanço (sistema Short)', side: 'w', moves: '1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nf3 e6 5.Be2 Nd7 6.O-O' },
      { name: 'Escandinava (3.Nc3 Qa5)', side: 'w', moves: '1.e4 d5 2.exd5 Qxd5 3.Nc3 Qa5 4.d4 Nf6 5.Nf3 Bf5 6.Bc4 e6 7.Bd2' },
      { name: 'Pirc — esquema Be3/Qd2', side: 'w', moves: '1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Be3 Bg7 5.Qd2 c6 6.f3' },
      { name: 'Alekhine — Moderna (4.Nf3)', side: 'w', moves: '1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 Bg4 5.Be2 e6 6.O-O' },
    ],
  },

  {
    id: 'mj-iniciativa',
    title: 'Meio-jogo soviético: iniciativa, roques opostos e sacrifícios',
    kind: 'meio-jogo',
    school: 'sovietica',
    minutes: 10,
    summary: 'Quando o tempo vale mais que o material: corridas de ataque, avalanches de peões e o sacrifício que abre o rei.',
    steps: [
      {
        section: 'Iniciativa',
        say: `**Iniciativa** é a capacidade de fazer ameaças que obrigam o adversário a reagir. Enquanto você ameaça, ele não executa os planos dele.

A escola soviética ensinou a **avaliar a iniciativa como material**: muitas vezes um peão (ou até uma qualidade) vale menos que alguns lances de ataque.`,
      },
      {
        section: 'Roques opostos',
        fen: START,
        say: `Com **roques opostos**, os dois lados atacam com os **peões** (avançar os peões do próprio roque seria suicídio, mas agora eles estão do outro lado!). É uma corrida: quem abrir linhas primeiro vence.

Veja o Ataque Iugoslavo contra o Dragão:`,
        play: ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'g6', 'Be3', 'Bg7', 'f3', 'O-O', 'Qd2', 'Nc6', 'O-O-O', 'd5'],
        shapes: ['h2h4:r', 'g2g4:r', 'e3h6:r', 'a7a5:g', 'b7b5:g'],
      },
      {
        say: `Regras da corrida:
- **avance os peões** contra o rei adversário ({h4–h5}, {g4}) e abra colunas para as torres;
- **troque o defensor** mais importante (aqui, {Bh6} contra o bispo-dragão);
- **não perca tempo** com lances defensivos — só defenda quando for obrigatório;
- um **sacrifício** que abre uma coluna contra o rei costuma valer a pena.`,
      },
      {
        section: 'O sacrifício que abre o rei',
        fen: 'b2r3r/k4p1p/p2q1np1/NppP4/3p1Q2/P4PPB/1PP4P/1K1RR3 w - - 1 24',
        say: `Kasparov × Topalov (1999). As brancas têm as peças apontadas para o rei preto em a7. Kasparov calculou uma longa caçada. Qual sacrifício abre o caminho?`,
        ask: 'Rxd4',
        hint: 'A torre de d1 captura o peão de d4.',
        ok: 'O lance mais famoso dos anos 1990. Depois de {24...cxd4 25.Re7+}, o rei preto é arrastado até c3 e as brancas vencem. A torre entregue era o "preço" da iniciativa.',
      },
      {
        section: 'O sacrifício de qualidade (Petrosian)',
        say: `**Tigran Petrosian** popularizou o **sacrifício posicional de qualidade**: entregar uma torre por uma peça menor não por ataque imediato, mas para dominar casas, eliminar uma peça forte do adversário ou neutralizar a iniciativa dele.

No Dragão, {...Rxc3} é o exemplo clássico: as pretas destroem a estrutura do roque branco e ganham casas centrais.`,
      },
      {
        say: `**Resumo**:
- iniciativa = ameaças que forçam o adversário;
- roques opostos = corrida de peões; tempo é tudo;
- sacrifícios que abrem o rei costumam ser corretos quando suas peças já estão apontadas para ele;
- **calcule** antes (próxima lição: o método de Kotov).`,
      },
    ],
  },

  {
    id: 'calculo',
    title: 'Cálculo: lances candidatos e a árvore de variantes',
    kind: 'meio-jogo',
    school: 'sovietica',
    minutes: 12,
    summary: 'O método de Kotov ("Pense como um Grande Mestre"): listar candidatos, calcular cada um uma vez e conferir no final.',
    steps: [
      {
        section: 'O método de Kotov',
        say: `Em *Pense como um Grande Mestre* (1971), **Alexander Kotov** descreveu o método de cálculo da escola soviética:

1. **Liste os lances candidatos** antes de calcular qualquer um. Comece sempre por **xeques, capturas e ameaças** (o CCT da primeira lição);
2. **Calcule cada candidato uma vez**, de forma disciplinada, sem pular de galho em galho;
3. **Compare** as posições finais e escolha;
4. **Confira** o lance escolhido (blunder check) antes de jogar.`,
      },
      {
        section: 'Exercício 1: xeques forçados',
        fen: 'rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9',
        say: `Réti × Tartakower (1910). Candidatos com xeque: {Qd8+}, {Qd7+}... O rei preto está na coluna aberta e o bispo de d2 pode descobrir a torre. Calcule: há mate em 3!`,
        ask: 'Qd8+',
        reply: 'Kxd8',
        hint: 'Qual xeque atrai o rei para a coluna d?',
      },
      {
        say: 'Agora o xeque duplo:',
        ask: 'Bg5+',
        reply: 'Kc7',
      },
      {
        say: 'Mate:',
        ask: 'Bd8#',
        ok: 'A árvore era curta porque tudo era forçado: **xeques reduzem as opções do adversário** — por isso se calcula primeiro os xeques.',
      },
      {
        section: 'Exercício 2: captura com xeque',
        fen: '2r1r3/5pk1/6bp/8/Np1qnRP1/1P1Q2P1/6BP/1N1R3K b - - 0 34',
        orientation: 'black',
        say: `Karpov × Kasparov (1985). As brancas acabaram de capturar um cavalo em d3 com a Dama. Liste os candidatos das pretas: {...Nf2+}, {...Bxd3}, {...Nxg3+}... Calcule e escolha!`,
        ask: 'Nf2+',
        reply: 'Rxf2',
        hint: 'Um xeque de cavalo que desvia a torre de f4.',
        why: { Bxd3: 'Natural, mas calcule de novo: um xeque antes da captura ganha ainda mais.', 'Nxg3+': 'Depois de {hxg3}, o ataque acaba.' },
      },
      {
        say: 'A torre saiu de f4. E agora?',
        ask: 'Bxd3',
        ok: '**Lance intermediário**: o xeque em f2 veio antes da captura e desviou a torre. As pretas ganham material decisivo.',
      },
      {
        section: 'Treino de cálculo diário',
        say: `Como treinar (método soviético, adaptado ao seu dia a dia):
- **Puzzles sem mexer as peças**: calcule a linha inteira antes de jogar o primeiro lance;
- **Partidas comentadas no modo "adivinhe o lance"**: antes de ver o lance do mestre, liste 2–3 candidatos;
- **Visualização**: tente seguir 4–6 lances de uma partida só de cabeça;
- Nas suas partidas rápidas, use 20 segundos nos momentos críticos para o CCT.`,
      },
    ],
  },
];
