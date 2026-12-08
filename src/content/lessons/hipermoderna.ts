import type { Lesson } from '../types';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

// Módulo 2 — Escola Hipermoderna (Nimzowitsch, Réti, Breyer, Alekhine, Grünfeld, Tartakower)

export const hipermoderna: Lesson[] = [
  {
    id: 'escola-hipermoderna',
    title: 'A revolução hipermoderna',
    kind: 'escola',
    school: 'hipermoderna',
    minutes: 10,
    summary: 'Controlar o centro à distância, deixar o adversário construir um centro e depois atacá-lo: as ideias de Nimzowitsch e Réti.',
    steps: [
      {
        section: 'Os rebeldes dos anos 1920',
        say: `Depois da Primeira Guerra Mundial, um grupo de jovens mestres questionou os dogmas de Tarrasch: **Aron Nimzowitsch**, **Richard Réti**, **Gyula Breyer**, **Ernst Grünfeld** e **Savielly Tartakower** (que inventou o nome "hipermoderno"). **Alexander Alekhine**, campeão mundial de 1927 a 1935 e de 1937 a 1946, também contribuiu com ideias e uma defesa com seu nome.

Livros-chave: *As Novas Ideias no Xadrez*, de Réti (1922), e *Meu Sistema*, de Nimzowitsch (1925).`,
      },
      {
        say: `A grande ideia: **o centro não precisa ser ocupado por peões — basta controlá-lo**. Melhor ainda: deixe o adversário montar um centro grande e depois **ataque-o** com peças e peões laterais. Um centro grande também é um alvo grande.

Breyer chegou a provocar: "depois de {1.e4}, as brancas estão nas últimas" (a frase é atribuída a ele — um exagero proposital).`,
      },
      {
        section: 'Controle à distância: o fianqueto',
        fen: START,
        say: 'A ferramenta preferida dos hipermodernos é o **fianqueto**: o bispo em g2 (ou b2) controla o centro pela grande diagonal, de longe e em segurança.',
        play: ['Nf3', 'd5'],
      },
      {
        say: 'Prepare o fianqueto do bispo do rei.',
        ask: 'g3',
        why: { d4: 'Isso seria clássico (ocupar o centro). Aqui queremos controlar de longe.', e4: 'Entrega um peão e não é a ideia hipermoderna.' },
        reply: 'Nf6',
      },
      {
        say: 'Bispo na grande diagonal.',
        ask: 'Bg2',
        reply: 'e6',
        shapes: ['g2a8:g'],
        ok: 'O bispo de g2 controla e4 e d5 sem ocupar o centro.',
      },
      {
        say: 'Agora o ataque lateral ao centro: o peão c ataca d5 de lado (o golpe da **Abertura Réti**).',
        ask: 'c4',
        hint: 'O peão c avança duas casas.',
        reply: 'c6',
        shapes: ['c4d5:o', 'g2d5:o', 'f3d5:o'],
        ok: 'd5 é atacado pelo peão de c4, pelo bispo de g2 e pelo cavalo de f3 — controle central à distância.',
      },
      {
        section: 'Provocar e atacar o centro',
        fen: START,
        orientation: 'black',
        say: 'A versão mais radical: a **Defesa Alekhine**. As pretas convidam os peões brancos a avançar...',
        play: ['e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'c4', 'Nb6', 'f4'],
        shapes: ['c4:y', 'd4:y', 'e5:y', 'f4:y'],
      },
      {
        say: `Quatro peões brancos no centro! Pela lógica clássica, as brancas estão ótimas. Pela hipermoderna, esses peões são **alvos**: as pretas vão atacá-los com {...dxe5}, {...Nc6}, {...Bf5} e {...c5}.

Ataque o centro agora: troque no peão mais avançado.`,
        ask: 'dxe5',
        reply: 'fxe5',
      },
      {
        say: 'Mais um atacante contra o centro, desenvolvendo.',
        ask: 'Nc6',
        reply: 'Be3',
      },
      {
        say: 'Desenvolva o bispo antes de fechar a diagonal com {...e6}.',
        ask: 'Bf5',
        ok: `As pretas pressionam d4 e e5 com peças. Se o centro branco desabar, as brancas ficam só com fraquezas; se ele aguentar, as brancas têm muito espaço. Esse é o duelo hipermoderno.`,
      },
      {
        section: 'Os conceitos de Nimzowitsch',
        say: `Do *Meu Sistema*:
- **Profilaxia**: antes de fazer seu plano, pergunte "o que o adversário quer?" e impeça;
- **Superproteção**: proteja seus pontos fortes mais do que o necessário;
- **Bloqueio**: pare peões passados colocando uma peça (de preferência um cavalo) na frente deles;
- **Cadeias de peões**: ataque a **base** da cadeia;
- **Restringir, bloquear, destruir**.

Neste módulo: Réti, Inglesa, Índio do Rei (ataque e defesa), Nimzo-Índia, Grünfeld, Alekhine, Pirc e Moderna — e as partidas de Nimzowitsch, Réti e Fischer.`,
      },
    ],
  },

  {
    id: 'reti-inglesa',
    title: 'Abertura Réti e Abertura Inglesa',
    subtitle: '1.Nf3 d5 2.c4 · 1.c4',
    kind: 'abertura',
    school: 'hipermoderna',
    side: 'w',
    eco: 'A04–A09, A10–A39',
    minutes: 14,
    summary: 'As aberturas de flanco: atacar o centro de lado com c4 e fianquetos.',
    steps: [
      {
        section: 'A Abertura Réti',
        say: `Richard Réti popularizou {1.Nf3} seguido de {2.c4}. Em Nova York, 1924, ele derrotou Capablanca com essa abertura — a primeira derrota do cubano em 8 anos.

O peão de c4 ataca d5 **de lado**, sem se comprometer no centro.`,
        play: ['Nf3', 'd5'],
      },
      {
        say: 'Ataque d5 de lado.',
        ask: 'c4',
        reply: 'e6',
        ok: 'As pretas mantêm d5 com {e6}, como no Gambito da Dama Recusado.',
      },
      {
        say: 'Fianqueto do rei.',
        ask: 'g3',
        reply: 'Nf6',
      },
      {
        say: 'Bispo na grande diagonal.',
        ask: 'Bg2',
        reply: 'Be7',
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        reply: 'O-O',
      },
      {
        say: 'Agora o **duplo fianqueto**: prepare o bispo da dama em b2.',
        ask: 'b3',
        reply: 'c5',
      },
      {
        say: 'Segundo bispo na grande diagonal.',
        ask: 'Bb2',
        reply: 'Nc6',
        shapes: ['b2h8:g', 'g2a8:g'],
      },
      {
        say: 'Controle d4 com o peão e, mantendo tudo flexível.',
        ask: 'e3',
        ok: `O **duplo fianqueto**: dois bispos varrendo as grandes diagonais e mirando o centro e o roque preto. As brancas esperam o momento de {d4} ou {cxd5}. Muito usado por Réti e, depois, por Larsen e Kramnik.`,
      },
      {
        section: 'Contra 2...d4',
        fen: START,
        say: 'Se as pretas avançarem {2...d4}, ganham espaço — e as brancas atacam esse peão avançado.',
        play: ['Nf3', 'd5', 'c4', 'd4'],
      },
      {
        say: 'Ataque o peão de d4.',
        ask: 'e3',
        reply: 'Nc6',
      },
      {
        say: 'Troque no centro.',
        ask: 'exd4',
        reply: 'Nxd4',
      },
      {
        say: 'Troque o cavalo centralizado.',
        ask: 'Nxd4',
        reply: 'Qxd4',
      },
      {
        say: 'Desenvolva com ataque à Dama.',
        ask: 'Nc3',
        ok: 'As brancas vão ganhar tempo com {d3}, {Be3} e {Nb5}. Lição: um peão avançado cedo também vira alvo.',
      },
      {
        section: 'A Abertura Inglesa',
        fen: START,
        say: `A **Abertura Inglesa** ({1.c4}) leva o nome de Howard Staunton, que a jogou contra Saint-Amant em 1843. É como uma **Siciliana com um tempo a mais** para as brancas.

Contra {1...e5}, o esquema clássico é {Nc3}, {g3}, {Bg2}: controlar d5 de longe.`,
        play: ['c4', 'e5'],
      },
      {
        say: 'Controle d5.',
        ask: 'Nc3',
        reply: 'Nf6',
      },
      {
        say: 'Fianqueto.',
        ask: 'g3',
        reply: 'd5',
        ok: 'As pretas jogam uma "Siciliana do Dragão invertida".',
      },
      {
        say: 'Troque no centro.',
        ask: 'cxd5',
        reply: 'Nxd5',
      },
      {
        say: 'O bispo pressiona o cavalo de d5 pela grande diagonal.',
        ask: 'Bg2',
        reply: 'Nb6',
      },
      {
        say: 'Desenvolva.',
        ask: 'Nf3',
        reply: 'Nc6',
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        reply: 'Be7',
      },
      {
        say: 'Um lance modesto e flexível.',
        ask: 'd3',
        ok: `Estrutura típica da Inglesa. **Planos das brancas**: pressão na grande diagonal, expansão na ala da dama com {a3}, {b4}, {Rb1} e {b5}. **Pretas**: centro com {...e5}, roque e às vezes {...f5} atacando no flanco do rei.`,
        shapes: ['a2a3:g', 'b2b4:g', 'b4b5:g'],
      },
    ],
    lines: [
      { name: 'Réti — duplo fianqueto', side: 'w', moves: '1.Nf3 d5 2.c4 e6 3.g3 Nf6 4.Bg2 Be7 5.O-O O-O 6.b3 c5 7.Bb2 Nc6 8.e3' },
      { name: 'Réti contra 2...d4', side: 'w', moves: '1.Nf3 d5 2.c4 d4 3.e3 Nc6 4.exd4 Nxd4 5.Nxd4 Qxd4 6.Nc3' },
      { name: 'Inglesa contra 1...e5 (Dragão invertido)', side: 'w', moves: '1.c4 e5 2.Nc3 Nf6 3.g3 d5 4.cxd5 Nxd5 5.Bg2 Nb6 6.Nf3 Nc6 7.O-O Be7 8.d3' },
      { name: 'Inglesa Simétrica', side: 'w', moves: '1.c4 c5 2.Nc3 Nc6 3.g3 g6 4.Bg2 Bg7 5.Nf3 Nf6 6.O-O O-O 7.d4 cxd4 8.Nxd4' },
    ],
  },

  {
    id: 'kia',
    title: 'Ataque Índio do Rei (sistema universal)',
    subtitle: 'Nf3, g3, Bg2, O-O, d3, Nbd2, e4',
    kind: 'abertura',
    school: 'hipermoderna',
    side: 'w',
    eco: 'A07–A08, C00',
    minutes: 10,
    summary: 'Um sistema de brancas que funciona contra quase tudo: o esquema da Índia do Rei com um tempo a mais.',
    steps: [
      {
        section: 'Um sistema para a vida toda',
        say: `O **Ataque Índio do Rei** (KIA) é a Defesa Índia do Rei jogada pelas brancas, com um tempo a mais. Fischer o usou com sucesso. É um **sistema**: a estrutura é quase sempre a mesma — ótimo para o blitz.

Esquema: {Nf3}, {g3}, {Bg2}, {O-O}, {d3}, {Nbd2} e {e4}.`,
        play: ['e4', 'e6'],
        shapes: ['g1f3:g', 'f1g2:g', 'b1d2:g'],
      },
      {
        say: 'Contra a Francesa, o KIA evita as linhas teóricas: proteja e4 com o peão d.',
        ask: 'd3',
        reply: 'd5',
      },
      {
        say: 'Cavalo para d2, apoiando e4.',
        ask: 'Nd2',
        reply: 'Nf6',
      },
      {
        say: 'Agora o outro cavalo.',
        ask: 'Ngf3',
        reply: 'c5',
      },
      {
        say: 'Prepare o fianqueto.',
        ask: 'g3',
        reply: 'Nc6',
      },
      {
        say: 'Bispo em g2.',
        ask: 'Bg2',
        reply: 'Be7',
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        reply: 'O-O',
      },
      {
        say: 'Torre em e1, apoiando o avanço {e5}.',
        ask: 'Re1',
        reply: 'b5',
        ok: 'As pretas atacam na ala da dama (o plano delas). As brancas atacam no flanco do rei.',
      },
      {
        say: 'Ganhe espaço e expulse o cavalo de f6, defensor do roque preto.',
        ask: 'e5',
        reply: 'Nd7',
      },
      {
        say: 'O cavalo começa a rota {Nf1–h2–g4} (ou {Nf1–e3}) rumo ao rei preto.',
        ask: 'Nf1',
        ok: `**Plano das brancas** no KIA: peão em e5 tirando casas do rei preto; {h4}, {Bf4}, {N1h2}–{g4}, às vezes {Qg4}: ataque direto no flanco do rei. **Plano das pretas**: avalanche na ala da dama com {...b4}, {...a5–a4}. É uma corrida: quem chegar primeiro, ganha.`,
        shapes: ['f1h2:g', 'h2g4:g', 'h2h4:g'],
      },
      {
        section: 'Contra ...d5 e ...Bg4',
        fen: START,
        say: 'O KIA também funciona começando com {1.Nf3}. Contra {...d5}, {...Nf6}, {...c6}, {...Bg4}, monte o mesmo esquema e jogue {e4}.',
        play: ['Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'c6', 'O-O', 'Bg4', 'd3', 'Nbd7', 'Nbd2', 'e5'],
      },
      {
        say: 'O lance temático do sistema:',
        ask: 'e4',
        ok: 'Igual ao esquema contra a Francesa: a estrutura se repete e você joga com planos conhecidos. Por isso é um sistema tão prático.',
      },
    ],
    lines: [
      { name: 'KIA contra a Francesa', side: 'w', moves: '1.e4 e6 2.d3 d5 3.Nd2 Nf6 4.Ngf3 c5 5.g3 Nc6 6.Bg2 Be7 7.O-O O-O 8.Re1 b5 9.e5 Nd7 10.Nf1' },
      { name: 'KIA com 1.Nf3', side: 'w', moves: '1.Nf3 d5 2.g3 Nf6 3.Bg2 c6 4.O-O Bg4 5.d3 Nbd7 6.Nbd2 e5 7.e4' },
    ],
  },

  {
    id: 'kid',
    title: 'Defesa Índia do Rei',
    subtitle: '1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6',
    kind: 'defesa',
    school: 'hipermoderna',
    side: 'b',
    eco: 'E60–E99',
    minutes: 16,
    summary: 'A defesa de luta de Bronstein, Fischer e Kasparov: deixe as brancas terem o centro e contra-ataque com ...e5 e ...f5.',
    steps: [
      {
        section: 'Hipermoderna e combativa',
        orientation: 'black',
        say: `A **Defesa Índia do Rei** é a defesa hipermoderna por excelência: as pretas deixam as brancas construírem um centro enorme e depois o atacam com {...e5} ou {...c5}. Desenvolvida por jogadores soviéticos (Bronstein, Boleslavsky, Geller) nos anos 1940–50, foi a arma de **Fischer** e **Kasparov**.`,
        play: ['d4'],
      },
      {
        say: 'Controle e4 com o cavalo.',
        ask: 'Nf6',
        reply: 'c4',
      },
      {
        say: 'Prepare o fianqueto do rei.',
        ask: 'g6',
        reply: 'Nc3',
      },
      {
        say: 'Bispo na grande diagonal.',
        ask: 'Bg7',
        reply: 'e4',
      },
      {
        say: 'As brancas ocuparam o centro. Um lance modesto que controla e5.',
        ask: 'd6',
        reply: 'Nf3',
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        reply: 'Be2',
      },
      {
        say: 'O golpe central: ataque d4!',
        ask: 'e5',
        hint: 'O peão e avança duas casas.',
        why: { c5: '{...c5} leva a estruturas tipo Benoni — também válido, mas o principal é {...e5}.', Nc6: 'Possível, mas primeiro {...e5}.' },
        reply: 'O-O',
      },
      {
        say: 'Desenvolva o cavalo pressionando d4.',
        ask: 'Nc6',
        reply: 'd5',
        ok: 'As brancas fecham o centro com {d5}. Agora a regra de ouro das cadeias de peões...',
      },
      {
        say: `A cadeia branca (c4–d5–e4) aponta para a **ala da dama**; a preta (d6–e5) aponta para a **ala do rei**. Regra de Nimzowitsch: **ataque do lado para onde sua cadeia aponta**.

O cavalo recua para e7 — rumo à ala do rei, liberando o peão f.`,
        ask: 'Ne7',
        reply: 'Ne1',
        shapes: ['f7f5:g', 'c4c5:r'],
      },
      {
        say: 'O cavalo de f6 sai da frente do peão f.',
        ask: 'Nd7',
        reply: 'Nd3',
      },
      {
        say: 'A ruptura temática:',
        ask: 'f5',
        reply: 'Bd2',
      },
      {
        say: 'O cavalo volta para f6 (agora o peão f já avançou).',
        ask: 'Nf6',
        reply: 'f3',
      },
      {
        say: 'Avance mais: o peão f4 tira espaço e prepara {...g5–g4}.',
        ask: 'f4',
        ok: `Esta é a famosa **Variante Mar del Plata**. Começa uma **corrida**:
- **Pretas**: {...g5}, {...g4}, {...Ng6}, {...Rf7}, {...Bf8}, {...h5}: ataque direto ao rei branco;
- **Brancas**: {c5}, {Rc1}, {Nb5}, {cxd6}: invasão pela coluna c.

Nessa corrida, tempo é tudo. Um lance lento perde.`,
        shapes: ['g7g5:g', 'g5g4:g', 'c4c5:r'],
      },
      {
        section: 'Contra a Sämisch (f3)',
        fen: START,
        say: 'A **Variante Sämisch** ({5.f3}) prepara {Be3}, {Qd2}, roque grande e ataque com {g4–h4}. Uma resposta clássica: {...e5} e, se {d5}, {...Nh5} com {...f5}.',
        play: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6', 'f3', 'O-O', 'Be3', 'e5', 'd5', 'Nh5', 'Qd2', 'f5'],
        shapes: ['h5f4:o', 'f5e4:o'],
      },
      {
        section: 'Contra o fianqueto (g3)',
        fen: START,
        say: 'Contra a **Variante do Fianqueto**, as pretas jogam {...Nbd7}, {...e5} e {...c6}, buscando {...exd4} e atividade.',
        play: ['d4', 'Nf6', 'c4', 'g6', 'Nf3', 'Bg7', 'g3', 'O-O', 'Bg2', 'd6', 'O-O', 'Nbd7', 'Nc3', 'e5', 'e4', 'c6'],
      },
      {
        say: `Resumo de nomes da Índia do Rei:
- **Clássica / Mar del Plata** ({Nf3}, {Be2}, {O-O}, {d5});
- **Sämisch** ({f3}); **Quatro Peões** ({f4}); **Averbakh** ({Be2} + {Bg5}); **Fianqueto** ({g3});
- contra o **Sistema Londres**: {...d6}, {...Nbd7}, {...e5} (veja a lição do Londres).`,
      },
    ],
    lines: [
      {
        name: 'Clássica — Mar del Plata',
        side: 'b',
        moves: '1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.Ne1 Nd7 10.Nd3 f5 11.Bd2 Nf6 12.f3 f4',
      },
      { name: 'Contra a Sämisch', side: 'b', moves: '1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 O-O 6.Be3 e5 7.d5 Nh5 8.Qd2 f5' },
      { name: 'Contra o Fianqueto', side: 'b', moves: '1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d6 6.O-O Nbd7 7.Nc3 e5 8.e4 c6' },
    ],
  },

  {
    id: 'nimzo-india',
    title: 'Defesa Nimzo-Índia (e a Índia da Dama)',
    subtitle: '1.d4 Nf6 2.c4 e6 3.Nc3 Bb4',
    kind: 'defesa',
    school: 'hipermoderna',
    side: 'b',
    eco: 'E20–E59, E12–E19',
    minutes: 14,
    summary: 'A obra-prima de Nimzowitsch: cravar o cavalo de c3, controlar e4 com peças e mirar os peões dobrados.',
    steps: [
      {
        section: 'Controle de e4 com peças',
        orientation: 'black',
        say: `A **Nimzo-Índia** é a defesa mais respeitada contra {1.d4}. Ideia de Nimzowitsch: em vez de ocupar o centro, **controlar e4** com peças — e cravar o cavalo de c3, que é quem apoia {e4}.

Se as pretas trocarem {...Bxc3}, as brancas ficam com **peões dobrados** na coluna c; em troca, ganham o par de bispos.`,
        play: ['d4'],
      },
      {
        say: 'Primeiro lance.',
        ask: 'Nf6',
        reply: 'c4',
      },
      {
        say: 'Libere o bispo de f8.',
        ask: 'e6',
        reply: 'Nc3',
      },
      {
        say: 'O lance de Nimzowitsch: crave o cavalo!',
        ask: 'Bb4',
        why: { d5: '{3...d5} é o Gambito da Dama Recusado (também ótimo).', b6: '{3...b6} contra {3.Nc3} permite {e4} — a ideia da Nimzo é cravar o cavalo.' },
        reply: 'e3',
        ok: '**Defesa Nimzo-Índia**. As brancas jogaram {4.e3}, a **Variante Rubinstein**, a mais sólida.',
        shapes: ['b4e1:o', 'c3e4:r'],
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        reply: 'Bd3',
      },
      {
        say: 'Ocupe o centro com o peão d.',
        ask: 'd5',
        reply: 'Nf3',
      },
      {
        say: 'Ataque d4 de lado (lance típico da Nimzo).',
        ask: 'c5',
        reply: 'O-O',
      },
      {
        say: 'Desenvolva o cavalo pressionando d4.',
        ask: 'Nc6',
        reply: 'a3',
        ok: 'As brancas perguntam ao bispo. A resposta tradicional: trocar e dobrar os peões.',
      },
      {
        say: 'Troque o bispo pelo cavalo.',
        ask: 'Bxc3',
        reply: 'bxc3',
      },
      {
        say: 'Troque em c4 (o bispo branco se mexe de novo).',
        ask: 'dxc4',
        reply: 'Bxc4',
      },
      {
        say: 'A Dama vigia e5 e o peão c3.',
        ask: 'Qc7',
        ok: `**Planos das pretas**: pressão contra os peões dobrados ({...Na5}, {...b6}, {...Ba6}), controle de e5 ({...e5} no momento certo).
**Planos das brancas**: usar o par de bispos e o centro: {Bd3}, {e4}, {Re1} e ataque no flanco do rei.

Veja a partida **Botvinnik × Capablanca** (1938): o mesmo tipo de estrutura, com as brancas executando o plano {f3}, {e4}, {e5}, {f4}, {f5}.`,
        shapes: ['c3:y', 'c4:y'],
      },
      {
        section: 'Clássica (4.Qc2)',
        fen: START,
        say: '{4.Qc2} (Variante Clássica ou de Capablanca) evita os peões dobrados: se {...Bxc3}, a Dama recaptura.',
        play: ['d4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'O-O', 'a3', 'Bxc3+', 'Qxc3', 'b6', 'Bg5', 'Bb7'],
        shapes: ['b7e4:g', 'f6e4:g'],
      },
      {
        say: 'Mesmo sem dobrar os peões, as pretas controlam **e4** com o bispo de b7 e o cavalo — a ideia hipermoderna pura. As brancas têm o par de bispos.',
      },
      {
        section: 'A Índia da Dama',
        fen: START,
        say: 'Se as brancas evitarem {Nc3} com {3.Nf3}, a Nimzo não é possível. Então: **Índia da Dama** {3...b6}, com o bispo em b7 controlando e4 de longe.',
        play: ['d4', 'Nf6', 'c4', 'e6', 'Nf3'],
      },
      {
        say: 'Prepare o fianqueto da dama.',
        ask: 'b6',
        reply: 'g3',
      },
      {
        say: 'Contra {4.g3}, o lance moderno ataca c4 (variante de Nimzowitsch).',
        ask: 'Ba6',
        reply: 'b3',
      },
      {
        say: 'Xeque intermediário: troca o bispo bom das brancas.',
        ask: 'Bb4+',
        reply: 'Bd2',
      },
      {
        say: 'Recue: o bispo de d2 agora está mal colocado.',
        ask: 'Be7',
        ok: 'É a linha principal da Índia da Dama: um jogo de manobras e controle das casas claras. Foi essa a abertura de Nimzowitsch na *Imortal do Zugzwang*.',
      },
    ],
    lines: [
      {
        name: 'Nimzo-Índia — Rubinstein (4.e3)',
        side: 'b',
        moves: '1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.e3 O-O 5.Bd3 d5 6.Nf3 c5 7.O-O Nc6 8.a3 Bxc3 9.bxc3 dxc4 10.Bxc4 Qc7',
      },
      { name: 'Nimzo-Índia — Clássica (4.Qc2)', side: 'b', moves: '1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.Qc2 O-O 5.a3 Bxc3+ 6.Qxc3 b6 7.Bg5 Bb7' },
      { name: 'Índia da Dama — 4...Ba6', side: 'b', moves: '1.d4 Nf6 2.c4 e6 3.Nf3 b6 4.g3 Ba6 5.b3 Bb4+ 6.Bd2 Be7 7.Bg2 c6 8.Bc3 d5' },
    ],
  },

  {
    id: 'grunfeld',
    title: 'Defesa Grünfeld',
    subtitle: '1.d4 Nf6 2.c4 g6 3.Nc3 d5',
    kind: 'defesa',
    school: 'hipermoderna',
    side: 'b',
    eco: 'D70–D99',
    minutes: 12,
    summary: 'Deixe as brancas formarem o centro e destrua-o com o bispo de g7, ...c5 e as peças.',
    steps: [
      {
        section: 'O centro como alvo',
        orientation: 'black',
        say: `Criada por **Ernst Grünfeld** em 1922 e adotada por Fischer, Kasparov e Svidler. Ideia: depois de {...d5} e da troca em d5, as brancas ganham um **centro enorme** (c3–d4–e4) — e as pretas o atacam com o bispo de g7, {...c5}, {...Nc6} e {...Bg4}.`,
        play: ['d4', 'Nf6', 'c4', 'g6', 'Nc3'],
      },
      {
        say: 'O lance da Grünfeld: ataque o centro já!',
        ask: 'd5',
        why: { Bg7: 'Isso transpõe para a Índia do Rei depois de {e4}.', d6: 'Isso é a Índia do Rei.' },
        reply: 'cxd5',
        ok: '**Defesa Grünfeld**. As brancas escolheram a **Variante das Trocas**, a mais principal.',
      },
      {
        say: 'Recapture com o cavalo.',
        ask: 'Nxd5',
        reply: 'e4',
      },
      {
        say: 'Troque cavalos: o centro branco fica grande, mas o peão de c3 vira alvo.',
        ask: 'Nxc3',
        reply: 'bxc3',
      },
      {
        say: 'O bispo na grande diagonal: d4 e c3 na mira.',
        ask: 'Bg7',
        reply: 'Bc4',
        shapes: ['g7c3:o'],
      },
      {
        say: 'O golpe temático contra d4:',
        ask: 'c5',
        reply: 'Ne2',
        ok: 'As brancas puseram o cavalo em e2 para não ser cravado por {...Bg4} e para defender d4.',
      },
      {
        say: 'Mais pressão em d4.',
        ask: 'Nc6',
        reply: 'Be3',
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        ok: `As pretas atacam d4 três vezes (c5, Nc6, Bg7) e vão adicionar {...Bg4} e {...Qa5}/{...Qd7}. As brancas defendem e planejam {d5} ou um ataque com {f4–f5}. Se o centro branco cair, as pretas ganham; se avançar, as brancas atacam.

Lição de **Fischer na Partida do Século**: a Grünfeld exige jogo ativo e concreto.`,
        shapes: ['c5d4:r', 'c6d4:r', 'g7d4:r'],
      },
      {
        section: 'Trocas moderna (Nf3 + Rb1)',
        fen: START,
        say: 'Na versão moderna, as brancas jogam {Nf3} e {Rb1}; as pretas às vezes ganham o peão de a2 com a Dama.',
        play: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'd5', 'cxd5', 'Nxd5', 'e4', 'Nxc3', 'bxc3', 'Bg7', 'Nf3', 'c5', 'Rb1', 'O-O', 'Be2', 'cxd4', 'cxd4', 'Qa5+', 'Bd2', 'Qxa2'],
        shapes: ['a2:r'],
      },
      {
        say: `As pretas ganharam um peão; as brancas têm desenvolvimento e o centro. Um jogo afiado, típico da Grünfeld.

**Sistema Russo** ({4.Nf3} {5.Qb3}): a Dama ataca d5 e c4; as pretas trocam {...dxc4} e jogam com {...Bg4} ou {...a6} — foi o esquema de Fischer contra Byrne.`,
      },
    ],
    lines: [
      {
        name: 'Grünfeld — Trocas clássica (Bc4 + Ne2)',
        side: 'b',
        moves: '1.d4 Nf6 2.c4 g6 3.Nc3 d5 4.cxd5 Nxd5 5.e4 Nxc3 6.bxc3 Bg7 7.Bc4 c5 8.Ne2 Nc6 9.Be3 O-O 10.O-O',
      },
      {
        name: 'Grünfeld — Trocas moderna (Rb1, ...Qxa2)',
        side: 'b',
        moves: '1.d4 Nf6 2.c4 g6 3.Nc3 d5 4.cxd5 Nxd5 5.e4 Nxc3 6.bxc3 Bg7 7.Nf3 c5 8.Rb1 O-O 9.Be2 cxd4 10.cxd4 Qa5+ 11.Bd2 Qxa2',
      },
      { name: 'Grünfeld — Sistema Russo (Smyslov)', side: 'b', moves: '1.d4 Nf6 2.c4 g6 3.Nc3 d5 4.Nf3 Bg7 5.Qb3 dxc4 6.Qxc4 O-O 7.e4 Bg4 8.Be3 Nfd7' },
    ],
  },

  {
    id: 'alekhine',
    title: 'Defesa Alekhine',
    subtitle: '1.e4 Nf6',
    kind: 'defesa',
    school: 'hipermoderna',
    side: 'b',
    eco: 'B02–B05',
    minutes: 12,
    summary: 'Provocar os peões brancos a avançar e transformá-los em alvos.',
    steps: [
      {
        section: 'Provocação calculada',
        orientation: 'black',
        say: `Alexander Alekhine introduziu a defesa em 1921. É a ideia hipermoderna levada ao extremo: o cavalo de f6 **convida** os peões brancos a avançar e persegui-lo. Quanto mais avançam, mais viram alvos.`,
        play: ['e4'],
      },
      {
        say: 'Ataque o peão de e4 com o cavalo.',
        ask: 'Nf6',
        reply: 'e5',
      },
      {
        say: 'O cavalo vai para o centro.',
        ask: 'Nd5',
        reply: 'd4',
      },
      {
        say: 'Ataque o peão de e5 imediatamente.',
        ask: 'd6',
        reply: 'Nf3',
        ok: 'As brancas escolheram a **Variante Moderna** ({4.Nf3}), a mais popular.',
      },
      {
        say: 'Crave o cavalo que defende e5.',
        ask: 'Bg4',
        reply: 'Be2',
      },
      {
        say: 'Abra a diagonal do bispo de f8.',
        ask: 'e6',
        reply: 'O-O',
      },
      {
        say: 'Desenvolva o bispo.',
        ask: 'Be7',
        reply: 'c4',
      },
      {
        say: 'O cavalo de d5 é atacado: recue para b6.',
        ask: 'Nb6',
        reply: 'Nc3',
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        reply: 'Be3',
      },
      {
        say: 'Ataque o centro: o peão d5 bloqueia e ataca c4.',
        ask: 'd5',
        reply: 'c5',
      },
      {
        say: 'Troque o bispo pelo cavalo de f3 (ele defenderia e5 e d4).',
        ask: 'Bxf3',
        reply: 'Bxf3',
      },
      {
        say: 'O cavalo entra em c4, atacando o bispo de e3 e b2.',
        ask: 'Nc4',
        ok: 'Estrutura típica: as brancas têm espaço (cadeia d4–e5); as pretas pressionam a cadeia e têm o cavalo ativo em c4. Plano preto: {...b6}, {...Nc6}, {...f6} atacando a base/cabeça da cadeia.',
      },
      {
        section: 'O Ataque dos Quatro Peões',
        fen: START,
        say: 'O teste mais agressivo: as brancas avançam {c4} e {f4}, formando quatro peões no centro.',
        play: ['e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'c4', 'Nb6', 'f4'],
        shapes: ['c4:y', 'd4:y', 'e5:y', 'f4:y'],
      },
      {
        say: 'Troque no centro.',
        ask: 'dxe5',
        reply: 'fxe5',
      },
      {
        say: 'Mais pressão em d4 e e5.',
        ask: 'Nc6',
        reply: 'Be3',
      },
      {
        say: 'Desenvolva o bispo antes de {...e6}.',
        ask: 'Bf5',
        reply: 'Nc3',
      },
      {
        say: 'Feche a diagonal e prepare {...Be7}/{...Bb4}.',
        ask: 'e6',
        reply: 'Nf3',
      },
      {
        say: 'Desenvolva o bispo e prepare o roque.',
        ask: 'Be7',
        ok: `Planos: as pretas atacam o centro com {...f6} ou {...Bg4} e {...Bxf3}; se o centro cair, os peões brancos viram fraquezas. As brancas querem {d5} ou um ataque rápido.

**Nomes**: Variante Moderna ({4.Nf3}), Ataque dos Quatro Peões ({4.c4} {5.f4}), Variante das Trocas ({5.exd6}).`,
      },
    ],
    lines: [
      {
        name: 'Alekhine — Moderna (4.Nf3 Bg4)',
        side: 'b',
        moves: '1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 Bg4 5.Be2 e6 6.O-O Be7 7.c4 Nb6 8.Nc3 O-O 9.Be3 d5 10.c5 Bxf3 11.Bxf3 Nc4',
      },
      {
        name: 'Alekhine — Quatro Peões',
        side: 'b',
        moves: '1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.c4 Nb6 5.f4 dxe5 6.fxe5 Nc6 7.Be3 Bf5 8.Nc3 e6 9.Nf3 Be7',
      },
      { name: 'Alekhine — Trocas', side: 'b', moves: '1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.c4 Nb6 5.exd6 cxd6 6.Nc3 g6 7.Be3 Bg7 8.Rc1 O-O' },
    ],
  },

  {
    id: 'pirc-moderna',
    title: 'Defesas Pirc e Moderna',
    subtitle: '1.e4 d6 2.d4 Nf6 3.Nc3 g6 · 1.e4 g6',
    kind: 'defesa',
    school: 'hipermoderna',
    side: 'b',
    eco: 'B06–B09',
    minutes: 12,
    summary: 'Defesas flexíveis com fianqueto: deixe o centro às brancas e contra-ataque com ...c5 ou ...e5.',
    steps: [
      {
        section: 'Flexibilidade',
        orientation: 'black',
        say: `A **Defesa Pirc** (de Vasja Pirc) e a **Defesa Moderna** são as "Índias do Rei contra {1.e4}": as pretas deixam as brancas formarem o centro e depois o atacam com {...c5} ou {...e5}. Foi a escolha de Topalov contra Kasparov em 1999.`,
        play: ['e4'],
      },
      {
        say: 'Controle e5 com um lance modesto.',
        ask: 'd6',
        reply: 'd4',
      },
      {
        say: 'Ataque e4 com o cavalo.',
        ask: 'Nf6',
        reply: 'Nc3',
      },
      {
        say: 'Fianqueto.',
        ask: 'g6',
        reply: 'Nf3',
        ok: 'As brancas escolheram a **Variante Clássica** ({4.Nf3}).',
      },
      {
        say: 'Bispo na grande diagonal.',
        ask: 'Bg7',
        reply: 'Be2',
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        reply: 'O-O',
      },
      {
        say: 'Um lance flexível: prepara {...b5} ou {...Qc7} e {...e5}.',
        ask: 'c6',
        reply: 'a4',
        ok: 'As brancas impedem {...b5}.',
      },
      {
        say: 'Fixe a ala da dama e ganhe a casa b4.',
        ask: 'a5',
        ok: `Plano das pretas: {...Na6–b4}, {...Bg4} e {...e5}, lutando pelo centro. As brancas têm espaço e jogam {h3}, {Be3}, {Re1}.`,
      },
      {
        section: 'Contra o Ataque Austríaco',
        fen: START,
        say: 'O teste mais agressivo é o **Ataque Austríaco** ({4.f4}): três peões no centro, ameaçando {e5}. A resposta clássica é o contragolpe {...c5}.',
        play: ['e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'f4', 'Bg7', 'Nf3'],
      },
      {
        say: 'Contragolpe no centro!',
        ask: 'c5',
        reply: 'dxc5',
      },
      {
        say: 'A Dama ataca c5 e crava o cavalo de c3 contra o rei (diagonal a5–e1), ameaçando {...Nxe4}.',
        ask: 'Qa5',
        reply: 'Bd3',
      },
      {
        say: 'Recupere o peão.',
        ask: 'Qxc5',
        reply: 'Qe2',
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        ok: 'As pretas recuperaram o peão e têm jogo ativo contra o centro branco. Esse é o espírito hipermoderno: não temer o centro do adversário.',
      },
      {
        section: 'A Defesa Moderna',
        fen: START,
        say: 'Na **Moderna** ({1...g6}), as pretas adiam até o {...Nf6}, ficando ainda mais flexíveis — e podem expandir na ala da dama com {...a6} e {...b5}.',
        play: ['e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Be3', 'a6', 'Qd2', 'Nd7', 'f3', 'b5'],
        shapes: ['b5b4:o', 'c8b7:g'],
      },
      {
        say: `Plano: {...Bb7}, {...c5} e ataque no centro e na ala da dama.

**Nomes**: Pirc Clássica ({4.Nf3} {5.Be2}), **Ataque Austríaco** ({4.f4}), **Ataque 150** ({4.Be3} {5.Qd2}) — o esquema que Kasparov usou contra Topalov.`,
      },
    ],
    lines: [
      { name: 'Pirc — Clássica', side: 'b', moves: '1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Nf3 Bg7 5.Be2 O-O 6.O-O c6 7.a4 a5' },
      { name: 'Pirc — contra o Austríaco (4...Bg7 5.Nf3 c5)', side: 'b', moves: '1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.f4 Bg7 5.Nf3 c5 6.dxc5 Qa5 7.Bd3 Qxc5 8.Qe2 O-O' },
      { name: 'Moderna — ...a6 e ...b5', side: 'b', moves: '1.e4 g6 2.d4 Bg7 3.Nc3 d6 4.Be3 a6 5.Qd2 Nd7 6.f3 b5' },
    ],
  },

  {
    id: 'mj-profilaxia',
    title: 'Meio-jogo hipermoderno: profilaxia, cadeias e zugzwang',
    kind: 'meio-jogo',
    school: 'hipermoderna',
    minutes: 12,
    summary: 'As ferramentas de Nimzowitsch: pensar no plano do adversário, atacar a base da cadeia, bloquear e restringir.',
    steps: [
      {
        section: 'Profilaxia',
        say: `**Profilaxia** é a pergunta mais importante do xadrez: *"o que o meu adversário quer fazer?"*. Antes de executar seu plano, impeça o dele.

Exemplos que você já viu: {h3} na Espanhola (impede {...Bg4}), {a4} contra {...b5} na Pirc. No blitz, só essa pergunta já evita metade das derrotas.`,
      },
      {
        section: 'Cadeias de peões: ataque a base',
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        orientation: 'black',
        say: `Nimzowitsch ensinou: numa **cadeia de peões**, ataque a **base** (o peão de trás), porque a cabeça está protegida.

Na Francesa do Avanço, a cadeia branca é d4–e5. A base é **d4**.`,
        play: ['e4', 'e6', 'd4', 'd5', 'e5'],
        shapes: ['d4:r', 'e5:y'],
      },
      {
        say: 'Ataque a base da cadeia branca!',
        ask: 'c5',
        hint: 'O peão c avança duas casas.',
        why: { f6: '{...f6} ataca a cabeça (e5); é útil depois, mas primeiro a base.', Nc6: 'Bom lance, mas primeiro {...c5}.' },
        reply: 'c3',
        ok: 'As brancas superprotegem d4 com {c3} — outro conceito de Nimzowitsch.',
      },
      {
        say: 'Mais pressão em d4.',
        ask: 'Nc6',
        reply: 'Nf3',
      },
      {
        say: 'A Dama também ataca d4 (e b2).',
        ask: 'Qb6',
        ok: 'Três peças atacam d4 (c5, Nc6, Qb6); as brancas defendem com c3, Nf3 e logo {Be2}/{Bd3}. **Superproteção**: o ponto forte d4 recebe mais defensores do que o necessário — assim, as peças brancas ficam livres para outras tarefas.',
        shapes: ['c5d4:r', 'c6d4:r', 'b6d4:r'],
      },
      {
        section: 'Bloqueio',
        say: `**Bloqueio**: um peão passado é perigoso — então pare-o colocando uma peça **na frente** dele. O melhor bloqueador é o **cavalo**: ele não perde força parado e ataca de lá.

"O peão passado é um criminoso que deve ser mantido atrás das grades" — Nimzowitsch.`,
      },
      {
        section: 'Zugzwang',
        fen: '6k1/3q2pp/p2bp3/3p1r2/1p1Pp3/3bQ1PP/PP1B1rB1/1N2R1RK b - - 7 25',
        orientation: 'black',
        say: `Sämisch × Nimzowitsch (1923). As peças brancas estão **todas presas**: o cavalo de b1, o bispo de d2, a torre de e1... Não há nada a fazer além de **passar a vez** — mas no xadrez não se pode passar!

Ache o lance de espera que deixa as brancas em **zugzwang**.`,
        ask: 'h6',
        hint: 'Um peão do flanco do rei avança uma casa, dando "respiro" ao rei.',
        why: { Qe8: 'A Dama sai da defesa de d5 e e6.', Rf1: 'Troca peças e alivia as brancas.' },
        ok: `**Zugzwang**: qualquer lance das brancas piora a posição. Sämisch abandonou.

Resumo hipermoderno:
- **profilaxia**: pense no plano do adversário;
- **cadeias**: ataque a base;
- **superproteção** dos pontos fortes;
- **bloqueio** dos peões passados;
- **restrição** até o zugzwang.`,
      },
    ],
  },
];
