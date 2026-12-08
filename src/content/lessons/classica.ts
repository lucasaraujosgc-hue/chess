import type { Lesson } from '../types';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

// Módulo 1 — Escola Clássica (Morphy, Steinitz, Tarrasch, Lasker, Capablanca)

export const classica: Lesson[] = [
  {
    id: 'escola-classica',
    title: 'A Escola Clássica: de Morphy a Capablanca',
    kind: 'escola',
    school: 'classica',
    minutes: 10,
    summary: 'Centro de peões, desenvolvimento rápido e acúmulo de pequenas vantagens: as ideias de Steinitz e Tarrasch.',
    steps: [
      {
        section: 'Da era romântica à clássica',
        say: `Até meados do século XIX reinava a **escola romântica**: gambitos, sacrifícios e ataque a qualquer preço (veja *A Imortal*, de Anderssen, 1851). A defesa era tratada como covardia.

Então surgiu **Paul Morphy** (1837–1884). Ele também atacava, mas com uma lógica limpa: **primeiro desenvolver, depois abrir linhas, só então atacar**. Morphy é visto como o precursor da escola clássica.`,
      },
      {
        say: `**Wilhelm Steinitz** (1836–1900), primeiro campeão mundial oficial (1886), transformou o xadrez em ciência:

- uma posição pode ser **avaliada** por elementos concretos: estrutura de peões, espaço, casas fortes, par de bispos, segurança do rei;
- quem tem vantagem **deve atacar** — senão perde a vantagem; quem não tem deve **defender** (e a defesa existe!);
- vence quem **acumula pequenas vantagens** e as converte, muitas vezes no final.`,
      },
      {
        say: `**Siegbert Tarrasch** (1862–1934) espalhou as ideias de Steinitz em livros didáticos e as transformou em regras: ocupar o centro com peões, buscar mobilidade, evitar posições apertadas, colocar **torres atrás dos peões passados**.

Depois vieram **Emanuel Lasker** (campeão de 1894 a 1921), pragmático e psicológico, e **José Raúl Capablanca** (campeão de 1921 a 1927), o mestre da simplicidade e dos finais — ele dizia que o iniciante deveria estudar **finais primeiro**.`,
      },
      {
        section: 'Os princípios clássicos',
        say: `Os mandamentos da Escola Clássica:

- **Ocupe o centro com peões** — o ideal são dois peões lado a lado em e4 e d4;
- **Desenvolva rápido**, cavalos antes dos bispos, e roque;
- **Abra linhas** quando estiver mais desenvolvido;
- **Evite fraquezas**: peões dobrados, isolados e atrasados, casas que nenhum peão defende;
- **O par de bispos** é uma vantagem em posições abertas;
- **Ataque apenas com vantagem** e acumule pequenas vantagens.`,
        shapes: ['d4:g', 'e4:g'],
      },
      {
        say: 'Vamos ver o **centro ideal** na prática, no Giuoco Piano — a abertura clássica por excelência.',
        play: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6'],
        shapes: ['c3d4:g'],
      },
      {
        say: '{c3} preparou o lance clássico. Construa o centro ideal!',
        ask: 'd4',
        hint: 'O peão d avança duas casas, apoiado pelo peão de c3.',
        reply: 'exd4',
      },
      {
        say: 'Recapture mantendo dois peões no centro.',
        ask: 'cxd4',
        why: { Nxd4: 'Recaptura com peça: você perde o centro de peões, que era o objetivo.', e5: 'Lance interessante, mas aqui queremos o centro ideal.' },
        reply: 'Bb4+',
        ok: 'O centro ideal (peões em **e4 e d4**). As pretas respondem com xeque e logo vão atacar esse centro com {d5} — o duelo clássico entre o centro de peões e as peças que o atacam.',
      },
      {
        say: `Repare na lógica: as brancas ganharam **espaço e controle central**; as pretas precisam reagir rápido ({d5}!), senão ficam sufocadas.

Neste módulo você vai estudar:
- **Aberturas abertas (1.e4 e5)**: Italiana, Dois Cavalos, Espanhola, Escocesa e o romântico Gambito do Rei;
- **Gambito da Dama** e **Sistema Londres**;
- **Meio-jogo**: centro e colunas abertas, postos avançados e bispos, o peão isolado;
- **Finais de rei e peão**, a base de Capablanca;
- **Partidas**: Morphy, Anderssen, Steinitz e Rubinstein.`,
      },
    ],
  },

  {
    id: 'italiana',
    title: 'Abertura Italiana: Giuoco Piano e Pianissimo',
    subtitle: '1.e4 e5 2.Nf3 Nc6 3.Bc4',
    kind: 'abertura',
    school: 'classica',
    side: 'w',
    eco: 'C50–C54',
    minutes: 14,
    summary: 'A abertura clássica por excelência: bispo em c4 mirando f7 e o plano c3 + d4.',
    steps: [
      {
        section: 'O nome e a ideia',
        say: `A **Abertura Italiana** é uma das mais antigas do xadrez — já aparecia nos manuscritos de Gioachino Greco no século XVII. *Giuoco Piano* significa "jogo tranquilo" em italiano.

Ideias das brancas: desenvolver rápido, mirar o ponto fraco **f7** com o bispo e construir o centro com **c3 + d4**.`,
        play: ['e4', 'e5', 'Nf3', 'Nc6'],
        shapes: ['f1c4:g'],
      },
      {
        say: 'Desenvolva o bispo para a diagonal que mira f7.',
        ask: 'Bc4',
        why: { Bb5: 'Isso é a Espanhola (Ruy López), outra lição! Aqui queremos o bispo em c4.', d4: 'Isso é a Escocesa — também boa, mas aqui estudamos a Italiana.' },
        reply: 'Bc5',
        ok: 'Esta é a **Abertura Italiana**. As pretas responderam {3...Bc5}: o **Giuoco Piano**. (Se fosse {3...Nf6}, seria a Defesa dos Dois Cavalos — próxima lição.)',
        shapes: ['c4f7:r', 'c5f2:r'],
      },
      {
        section: 'Plano A: o centro clássico (c3 + d4)',
        say: 'Prepare {d4} com um peão, para recapturar com peão e manter o centro.',
        ask: 'c3',
        hint: 'O peão c dá apoio à casa d4.',
        why: { d4: 'Precipitado: depois de {exd4} você não tem peão para recapturar.', O_O: 'Rocar é bom, mas aqui seguimos o plano c3 + d4.' },
        reply: 'Nf6',
        ok: 'O {c3} também abre caminho para a Dama ({Qb3}) e dá uma casa de retirada ao bispo (c2).',
      },
      {
        say: 'Agora o avanço central:',
        ask: 'd4',
        reply: 'exd4',
      },
      {
        say: 'Recapture com o peão.',
        ask: 'cxd4',
        reply: 'Bb4+',
        ok: 'Centro ideal! Mas as pretas dão xeque para trocar peças e aliviar a pressão.',
      },
      {
        say: 'Bloqueie o xeque de forma simples e sólida (troca de bispos).',
        ask: ['Bd2', 'Nc3'],
        hint: 'O bispo da casa preta se oferece para troca.',
        why: { Kf1: 'Perde o direito de rocar sem necessidade.' },
        reply: 'Bxd2+',
        ok: '{7.Bd2} é o mais sólido. ({7.Nc3} entrega o peão de e4 em troca de ataque: é o agudo **Ataque Møller**.)',
      },
      {
        say: 'Recapture com o cavalo — desenvolvendo e protegendo e4.',
        ask: 'Nbxd2',
        why: { Qxd2: 'Possível, mas o cavalo em d2 apoia e4 e desenvolve uma peça nova.', Nfxd2: 'O cavalo de f3 já está bem colocado; use o de b1.' },
        reply: 'd5',
        ok: 'As pretas atacam o centro com o golpe clássico {d5}! Sem isso, ficariam sufocadas.',
        shapes: ['d5e4:r'],
      },
      {
        say: 'O peão de e4 está atacado duas vezes. Troque no centro.',
        ask: 'exd5',
        reply: 'Nxd5',
      },
      {
        say: 'Ataque duplo clássico: a Dama mira d5 e b7 (e o bispo de c4 ajuda).',
        ask: 'Qb3',
        hint: 'A Dama vai para b3.',
        reply: 'Nce7',
        ok: 'O cavalo de c6 recua para e7 para defender d5. Depois de roque e {Rfe1}, a posição é equilibrada.',
        shapes: ['b3b7:o', 'c4d5:o'],
      },
      {
        say: `Resultado do Plano A: as brancas ficam com um **peão isolado em d4** (o tema do PDI, que você estudará no meio-jogo): peças ativas e chances de ataque, mas uma fraqueza estrutural a longo prazo.

Este é o mesmo tipo de posição da famosa partida **Steinitz × von Bardeleben** (1895).`,
        shapes: ['d4:y'],
      },
      {
        section: 'Plano B: Giuoco Pianissimo (d3)',
        fen: START,
        say: 'A forma **moderna** de jogar a Italiana (usada por Carlsen, Caruana e quase todo o top mundial): {d3} em vez de {d4}. As brancas mantêm a tensão e manobram devagar — "pianissimo" = "bem baixinho".',
        play: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6'],
      },
      {
        say: 'Proteja e4 de forma calma, mantendo o centro sólido.',
        ask: 'd3',
        reply: 'd6',
      },
      {
        say: 'Rei em segurança.',
        ask: 'O-O',
        reply: 'O-O',
      },
      {
        say: 'Torre para a coluna e — apoia e4 e prepara {d4} no momento certo.',
        ask: 'Re1',
        reply: 'a6',
        ok: '{a6} dá uma casa de fuga ao bispo de c5 (a7).',
      },
      {
        say: 'O bispo recua para b3 antes que as pretas joguem {...Na5} ou {...d5}.',
        ask: 'Bb3',
        reply: 'Ba7',
      },
      {
        say: 'Um lance profilático típico: impeça {...Ng4} e {...Bg4}.',
        ask: 'h3',
        hint: 'Um peão do flanco do rei avança uma casa.',
        reply: 'h6',
      },
      {
        say: 'Agora a **manobra do cavalo** típica da Italiana e da Espanhola: {Nbd2–f1–g3}.',
        ask: 'Nbd2',
        reply: 'Re8',
        shapes: ['b1d2:g', 'd2f1:g', 'f1g3:g'],
      },
      {
        say: 'Continue a manobra.',
        ask: 'Nf1',
        reply: 'Be6',
      },
      {
        say: 'Cavalo em g3: mira f5 e h5, prontinho para um ataque no flanco do rei.',
        ask: 'Ng3',
        shapes: ['g3f5:o'],
        ok: `Esta é a Italiana moderna. **Planos das brancas**:
- {d4} no momento certo (apoiado por c3);
- cavalo em f5, bispo em g5 (cravada), ataque no flanco do rei;
- expansão na ala da dama com {a4} e {b4}.

**Planos das pretas**: {...d5} para liberar o centro, {...Na5} para trocar o bispo de b3, e pressão em f2 com o bispo de a7.`,
      },
      {
        section: 'Finais típicos',
        say: `Na Italiana as estruturas costumam ser **simétricas** e os finais são equilibrados. Quem tem as peças mais ativas e o rei mais centralizado leva vantagem — por isso estudamos os **finais de rei e peão** neste módulo.

Repertório para treinar:
- **Giuoco Piano** com {5.d4} (linha principal);
- **Giuoco Pianissimo** com {5.d3};
- contra {3...Be7} (Defesa Húngara).`,
      },
    ],
    lines: [
      {
        name: 'Giuoco Piano — 5.d4 (linha principal)',
        side: 'w',
        moves: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ 7.Bd2 Bxd2+ 8.Nbxd2 d5 9.exd5 Nxd5 10.Qb3 Nce7 11.O-O O-O 12.Rfe1',
      },
      {
        name: 'Giuoco Pianissimo — 5.d3 e manobra Nbd2-f1-g3',
        side: 'w',
        moves: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d3 d6 6.O-O O-O 7.Re1 a6 8.Bb3 Ba7 9.h3 h6 10.Nbd2 Re8 11.Nf1 Be6 12.Ng3',
      },
      {
        name: 'Contra a Defesa Húngara (3...Be7)',
        side: 'w',
        moves: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Be7 4.d4 d6 5.Nc3 Nf6 6.h3 O-O 7.O-O',
      },
    ],
  },

  {
    id: 'dois-cavalos',
    title: 'Defesa dos Dois Cavalos e o Ataque Fried Liver',
    subtitle: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6',
    kind: 'abertura',
    school: 'classica',
    side: 'w',
    eco: 'C55–C59',
    minutes: 14,
    summary: 'A resposta mais combativa à Italiana: 4.Ng5 ataca f7, o Fried Liver e a linha principal 5...Na5.',
    steps: [
      {
        section: 'Um contra-ataque',
        say: `Contra a Italiana, {3...Nf6} é a **Defesa dos Dois Cavalos**. Mais que uma defesa, é um contra-ataque: o cavalo ataca e4.

Tarrasch chamou {4.Ng5} de "lance de amador" (porque mexe de novo a mesma peça), mas ele é perfeitamente jogável e muito perigoso no blitz.`,
        play: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6'],
        shapes: ['f6e4:r'],
      },
      {
        say: 'Ataque o ponto f7 pela segunda vez!',
        ask: 'Ng5',
        why: { d3: '{4.d3} é a opção moderna e calma (veremos no fim). Aqui estudamos o ataque {4.Ng5}.', Nc3: 'Defende e4, mas deixa as pretas confortáveis (pode virar a Partida dos Quatro Cavalos).' },
        reply: 'd5',
        ok: 'f7 é atacado duas vezes. A melhor defesa das pretas é {4...d5}, cortando o bispo.',
        shapes: ['g5f7:r', 'c4f7:r'],
      },
      {
        say: 'Capture no centro (o peão de d5 ataca o bispo e o peão de e4).',
        ask: 'exd5',
        reply: 'Nxd5',
      },
      {
        section: 'O Fried Liver',
        say: `As pretas recapturaram com o cavalo — natural, mas arriscado. Agora vem o **Fried Liver** ("fígado frito"): um sacrifício de cavalo em f7 que puxa o rei preto para o centro.

(O lance mais forte, objetivamente, é {6.d4}, o Ataque Lolli. Mas o Fried Liver é o terror do blitz.)`,
        shapes: ['g5f7:r'],
      },
      {
        say: 'Sacrifique o cavalo!',
        ask: ['Nxf7', 'd4'],
        hint: 'O cavalo captura em f7, atacando a Dama e a torre.',
        reply: 'Kxf7',
        ok: 'O rei teve que capturar: agora ele está exposto no centro.',
      },
      {
        say: 'Xeque que também ataca o cavalo cravado de d5:',
        ask: 'Qf3+',
        reply: 'Ke6',
        ok: 'O rei precisa defender o cavalo de d5 (que está cravado contra o rei).',
      },
      {
        say: 'Ataque o cavalo cravado pela terceira vez.',
        ask: 'Nc3',
        hint: 'Desenvolva o outro cavalo atacando d5.',
        shapes: ['c3d5:o', 'f3d5:o', 'c4d5:o'],
        ok: `O cavalo de d5 é atacado três vezes. As pretas costumam jogar {8...Ncb4} ou {8...Ne7} para segurá-lo, mas o rei preto em e6 vai sofrer muito: {O-O}, {Re1} e {d4} abrem todas as linhas.

**Para as pretas**: o jeito de evitar isso é não recapturar com o cavalo. Veja a linha principal.`,
      },
      {
        section: 'A linha principal (5...Na5)',
        fen: START,
        orientation: 'black',
        say: 'Agora você é das pretas. O jeito certo de encarar {4.Ng5} é **não** recapturar com o cavalo em d5.',
        play: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5', 'd5', 'exd5'],
      },
      {
        say: 'Ataque o bispo de c4 (e não recaptura em d5!).',
        ask: 'Na5',
        hint: 'O cavalo de c6 vai para a borda, mas com tempo.',
        why: {
          Nxd5: 'Permite o Fried Liver ({Nxf7}) ou o Lolli ({d4}). Perigoso!',
          Nd4: '{5...Nd4} (Variante Fritz) é jogável, mas a principal é {5...Na5}.',
        },
        reply: 'Bb5+',
        ok: 'O bispo foge com xeque.',
      },
      {
        say: 'Bloqueie o xeque com um peão, ganhando tempo.',
        ask: 'c6',
        reply: 'dxc6',
      },
      {
        say: 'Recapture com o peão b — abrindo a coluna b para a torre.',
        ask: 'bxc6',
        reply: 'Be2',
      },
      {
        say: 'Expulse o cavalo de g5!',
        ask: 'h6',
        reply: 'Nf3',
      },
      {
        say: 'Avance com tempo, atacando o cavalo de novo.',
        ask: 'e4',
        reply: 'Ne5',
      },
      {
        say: 'Desenvolva o bispo para uma diagonal ativa, mirando o roque branco.',
        ask: 'Bd6',
        ok: `As pretas estão **um peão abaixo**, mas com desenvolvimento muito melhor, espaço e a coluna b aberta. Essa compensação é reconhecida há mais de um século.

Lição: na abertura, **tempo e atividade** podem valer mais que um peão.`,
      },
      {
        section: 'A opção calma: 4.d3',
        fen: START,
        orientation: 'white',
        say: 'Se você preferir algo sólido de brancas, {4.d3} transforma tudo numa Italiana tranquila (parecida com o Giuoco Pianissimo).',
        play: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'd3', 'Be7', 'O-O', 'O-O', 'Re1', 'd6', 'c3'],
      },
      {
        say: `Resumo:
- **De brancas**: {4.Ng5} é agressivo; o Fried Liver pune quem recaptura com {5...Nxd5}. {4.d3} é a escolha sólida.
- **De pretas**: contra {4.Ng5}, jogue {4...d5 5.exd5 Na5!} e tenha compensação pelo peão.`,
      },
    ],
    lines: [
      { name: 'Fried Liver (5...Nxd5? 6.Nxf7)', side: 'w', moves: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5 6.Nxf7 Kxf7 7.Qf3+ Ke6 8.Nc3' },
      {
        name: 'Dois Cavalos — linha principal 5...Na5 (pretas)',
        side: 'b',
        moves: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Na5 6.Bb5+ c6 7.dxc6 bxc6 8.Be2 h6 9.Nf3 e4 10.Ne5 Bd6',
      },
      { name: 'Dois Cavalos — 4.d3 (pretas)', side: 'b', moves: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.d3 Be7 5.O-O O-O 6.Re1 d6 7.c3 Na5' },
    ],
  },

  {
    id: 'ruy-lopez',
    title: 'Ruy López (Abertura Espanhola)',
    subtitle: '1.e4 e5 2.Nf3 Nc6 3.Bb5',
    kind: 'abertura',
    school: 'classica',
    side: 'w',
    eco: 'C60–C99',
    minutes: 16,
    summary: 'A "tortura espanhola": pressão de longo prazo sobre e5, a Fechada, a Berlinense e a Variante das Trocas.',
    steps: [
      {
        section: 'A tortura espanhola',
        say: `Batizada em homenagem ao padre espanhol **Ruy López de Segura**, que a analisou em 1561, é a abertura mais estudada da história.

Ideia: o bispo em b5 ataca o **defensor** de e5 (o cavalo de c6). A pressão é indireta e de longo prazo — daí o apelido "tortura espanhola".`,
        play: ['e4', 'e5', 'Nf3', 'Nc6'],
      },
      {
        say: 'Ataque o defensor do peão de e5.',
        ask: 'Bb5',
        reply: 'a6',
        ok: '{3...a6} é a **Defesa Morphy**, a resposta mais comum: as pretas perguntam ao bispo o que ele quer.',
        shapes: ['b5c6:o', 'c6e5:o'],
      },
      {
        say: `Uma sutileza importante: depois de {4.Bxc6 dxc6}, o peão de e5 **ainda não está realmente atacado**, porque {5.Nxe5?} seria respondido por {5...Qd4!}, atacando o cavalo e o peão de e4 ao mesmo tempo.

Então as brancas normalmente mantêm o bispo. Recue para a4, mantendo a cravada.`,
        ask: 'Ba4',
        reply: 'Nf6',
      },
      {
        say: 'Rei em segurança primeiro: o peão de e4 está "defendido" por uma tática (se {Nxe4}, {Re1} ou {d4} recupera).',
        ask: 'O-O',
        reply: 'Be7',
      },
      {
        say: 'Torre em e1: agora o peão de e4 está realmente defendido e as brancas ameaçam {Bxc6} seguido de {Nxe5}.',
        ask: 'Re1',
        reply: 'b5',
        ok: 'As pretas expulsam o bispo de vez.',
      },
      {
        say: 'Recue o bispo para a diagonal a2–g8, mirando f7.',
        ask: 'Bb3',
        reply: 'd6',
      },
      {
        say: 'O lance-chave da Espanhola: prepara {d4} e dá ao bispo uma casa de retirada (c2).',
        ask: 'c3',
        reply: 'O-O',
      },
      {
        say: 'Lance profilático: impede {...Bg4} (que cravaria o cavalo) antes de jogar {d4}.',
        ask: 'h3',
        hint: 'Um peão evita que o bispo preto vá para g4.',
        ok: `Esta é a **Espanhola Fechada**, uma das posições mais ricas do xadrez. As pretas escolhem entre:
- {9...Na5} (Variante Chigorin), atacando o bispo e preparando {...c5};
- {9...Nb8} (Variante Breyer), reorganizando o cavalo para d7;
- {9...Re8} (Variante Zaitsev), pressão em e4.`,
        shapes: ['g4:r'],
      },
      {
        section: 'Planos de meio-jogo',
        say: 'Vejamos a Chigorin.',
        play: ['Na5', 'Bc2', 'c5', 'd4', 'Qc7', 'Nbd2'],
        shapes: ['d2f1:g', 'f1g3:g', 'a5c4:o'],
      },
      {
        say: `**Planos das brancas**: manter o centro {e4}–{d4}, manobrar o cavalo {Nbd2–f1–g3} e atacar no flanco do rei (casas f5 e h5); pressão na coluna a com {a4}.

**Planos das pretas**: jogo na ala da dama com {...c5}, {...Nc4} e {...cxd4} abrindo a coluna c; às vezes {...d5} para liberar o centro.

O centro decide: se as pretas cederem o centro, as brancas atacam; se as brancas fecharem com {d5}, o jogo vira de manobras (as pretas jogam {...c4} e {...f5}).`,
      },
      {
        section: 'A Variante das Trocas',
        fen: START,
        say: 'Uma arma de **Lasker** e de **Fischer**: trocar o bispo pelo cavalo e mirar o final.',
        play: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6'],
      },
      {
        say: 'Troque o bispo pelo cavalo.',
        ask: 'Bxc6',
        reply: 'dxc6',
        ok: 'As pretas ficaram com **peões dobrados** na coluna c e o par de bispos.',
      },
      {
        say: 'Roque — o peão de e5 continua "envenenado" por causa de {...Qd4}.',
        ask: 'O-O',
        reply: 'f6',
      },
      {
        say: 'Abra o centro.',
        ask: 'd4',
        reply: 'exd4',
      },
      {
        say: 'Recapture com o cavalo.',
        ask: 'Nxd4',
        reply: 'c5',
      },
      {
        say: 'Retire o cavalo; vai haver troca de Damas.',
        ask: 'Nb3',
        reply: 'Qxd1',
      },
      {
        say: 'Recapture com a torre.',
        ask: 'Rxd1',
        ok: `Por que isso é bom para as brancas? Conte os peões: na ala do rei, as brancas têm **4 contra 3** — uma **maioria sã** que pode criar um peão passado. Na ala da dama, os peões dobrados das pretas não conseguem fazer o mesmo.

Esse é o raciocínio clássico de Steinitz e Lasker: uma pequena vantagem estrutural que decide no **final**. As pretas têm o par de bispos como compensação.`,
        shapes: ['e4:g', 'f2:g', 'g2:g', 'h2:g', 'c6:r', 'c5:r'],
      },
      {
        section: 'A Berlinense',
        fen: START,
        orientation: 'white',
        say: '{3...Nf6} é a **Defesa Berlinense**, o "Muro de Berlim" com que Kramnik tirou o título de Kasparov em 2000. As Damas saem cedo e surge um final peculiar.',
        play: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'Bxc6', 'dxc6', 'dxe5', 'Nf5', 'Qxd8+', 'Kxd8'],
        shapes: ['d8:y'],
      },
      {
        say: `O rei preto perdeu o roque, mas as pretas têm o par de bispos e uma posição muito sólida. As brancas têm a maioria na ala do rei (de novo!) e jogam com {h3}, {Nc3}, {Rd1} e o avanço {g4}/{f4}.

**Armadilha a evitar (Arca de Noé)**: na Espanhola, se as brancas capturarem descuidadamente em d4 com a Dama, as pretas prendem o bispo de b3 com {...c5} e {...c4}. Sempre deixe uma casa de fuga para o bispo (o lance {c3} serve para isso!).`,
      },
    ],
    lines: [
      {
        name: 'Espanhola Fechada (até 9.h3)',
        side: 'w',
        moves: '1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3',
      },
      {
        name: 'Variante das Trocas',
        side: 'w',
        moves: '1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Bxc6 dxc6 5.O-O f6 6.d4 exd4 7.Nxd4 c5 8.Nb3 Qxd1 9.Rxd1',
      },
      {
        name: 'Berlinense — final de Damas trocadas',
        side: 'w',
        moves: '1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6 4.O-O Nxe4 5.d4 Nd6 6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8',
      },
    ],
  },

  {
    id: 'escocesa',
    title: 'Abertura Escocesa',
    subtitle: '1.e4 e5 2.Nf3 Nc6 3.d4',
    kind: 'abertura',
    school: 'classica',
    side: 'w',
    eco: 'C44–C45',
    minutes: 10,
    summary: 'Abertura direta: as brancas abrem o centro no 3º lance. Revivida por Kasparov nos anos 1990.',
    steps: [
      {
        section: 'Centro aberto já',
        say: `A **Escocesa** leva o nome de um match por correspondência entre Edimburgo e Londres (1824). Em vez de pressionar devagar como a Espanhola, as brancas **abrem o centro imediatamente** com {3.d4}.

Kasparov a usou em vários campeonatos mundiais nos anos 1990.`,
        play: ['e4', 'e5', 'Nf3', 'Nc6'],
      },
      {
        say: 'Ataque o centro imediatamente.',
        ask: 'd4',
        reply: 'exd4',
      },
      {
        say: 'Recapture com o cavalo, centralizado.',
        ask: 'Nxd4',
        reply: 'Bc5',
        ok: '{4...Bc5}, a **Variante Clássica**: o bispo ataca o cavalo de d4.',
        shapes: ['c5d4:r'],
      },
      {
        say: 'Defenda o cavalo desenvolvendo o bispo.',
        ask: 'Be3',
        why: { Nxc6: '{5.Nxc6} também é jogável (Variante Mieses... em outra ordem), mas aqui seguimos a principal.', Nb3: '{5.Nb3} é uma alternativa importante, mas aqui seguimos {5.Be3}.' },
        reply: 'Qf6',
        ok: 'As pretas atacam o cavalo de novo com a Dama.',
      },
      {
        say: 'Defenda o cavalo com um peão.',
        ask: 'c3',
        reply: 'Nge7',
      },
      {
        say: 'Desenvolva o bispo do rei para a diagonal ativa.',
        ask: 'Bc4',
        ok: `Posição típica da Escocesa Clássica. **Plano das brancas**: roque, {Nd2}, pressão no centro e às vezes {Nb5} atacando c7. **Plano das pretas**: {...O-O}, {...d6}/{...d5}, pressão em d4.`,
      },
      {
        section: 'A Variante Mieses (4...Nf6)',
        fen: START,
        say: 'Outra resposta principal é {4...Nf6}, atacando e4.',
        play: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6'],
        shapes: ['f6e4:r'],
      },
      {
        say: 'Troque cavalos — depois ganhe espaço com {e5}.',
        ask: 'Nxc6',
        reply: 'bxc6',
      },
      {
        say: 'Avance o peão atacando o cavalo de f6.',
        ask: 'e5',
        reply: 'Qe7',
        ok: 'As pretas cravam o peão: se ele se mexer, a Dama preta dá xeque.',
      },
      {
        say: 'Defenda o peão com a Dama.',
        ask: 'Qe2',
        reply: 'Nd5',
      },
      {
        say: 'Expulse o cavalo de d5.',
        ask: 'c4',
        reply: 'Ba6',
        ok: `As pretas cravam o peão c4 contra a Dama. As brancas têm **espaço** (o peão de e5) e estrutura melhor; as pretas, **atividade** e os peões dobrados em c. É uma batalha clássica: estrutura × atividade.`,
      },
    ],
    lines: [
      { name: 'Escocesa Clássica (4...Bc5 5.Be3)', side: 'w', moves: '1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4 Bc5 5.Be3 Qf6 6.c3 Nge7 7.Bc4' },
      { name: 'Escocesa — Mieses (4...Nf6)', side: 'w', moves: '1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4 Nf6 5.Nxc6 bxc6 6.e5 Qe7 7.Qe2 Nd5 8.c4 Ba6' },
    ],
  },

  {
    id: 'abertas-pretas',
    title: 'Jogando 1...e5 de pretas',
    subtitle: 'Contra a Italiana, a Espanhola, a Escocesa e outras',
    kind: 'defesa',
    school: 'classica',
    side: 'b',
    eco: 'C20–C99',
    minutes: 16,
    summary: 'O repertório clássico de pretas contra 1.e4: respostas sólidas às principais aberturas abertas, com nomes e armadilhas.',
    steps: [
      {
        section: 'Por que 1...e5?',
        orientation: 'black',
        say: `Responder {1.e4} com {1...e5} é a escolha clássica: você ocupa o centro com o mesmo direito das brancas, desenvolve as peças com naturalidade e aprende as posições "de verdade" do xadrez. Campeões de todas as épocas jogaram assim.

Aqui você aprende a enfrentar cada abertura branca **pelo nome**.`,
        play: ['e4'],
      },
      {
        say: 'Ocupe o centro.',
        ask: 'e5',
        reply: 'Nf3',
      },
      {
        say: 'O cavalo branco ataca e5. Defenda desenvolvendo.',
        ask: 'Nc6',
        why: {
          d6: '{2...d6} é a **Defesa Philidor** — sólida, mas passiva (veja a Partida da Ópera).',
          Nf6: '{2...Nf6} é a **Defesa Petrov** (ou Russa), muito sólida. Aqui seguimos com {2...Nc6}.',
          f6: 'Enfraquece o rei: {3.Nxe5!} já é perigoso.',
          Qe7: 'A Dama bloqueia o bispo de f8.',
        },
        reply: 'Bc4',
        ok: 'Desenvolvimento natural. As brancas escolheram a **Abertura Italiana**.',
      },
      {
        section: 'Contra a Italiana',
        say: 'Desenvolva o bispo para uma diagonal ativa: {Bc5} é o **Giuoco Piano**.',
        ask: 'Bc5',
        why: { Nf6: '{3...Nf6} é a Defesa dos Dois Cavalos — ótima, mas mais tática. Aqui seguimos o Giuoco Piano.', Nd4: 'É a armadilha Blackburne Shilling: funciona contra quem toma {Nxe5}, mas é objetivamente fraca.' },
        reply: 'c3',
      },
      {
        say: 'Desenvolva e ataque e4.',
        ask: 'Nf6',
        reply: 'd4',
      },
      {
        say: 'Troque no centro.',
        ask: 'exd4',
        reply: 'cxd4',
      },
      {
        say: 'Xeque com o bispo, para trocar peças.',
        ask: 'Bb4+',
        reply: 'Bd2',
      },
      {
        say: 'Troque os bispos.',
        ask: 'Bxd2+',
        reply: 'Nbxd2',
      },
      {
        say: 'O lance-chave: ataque o centro branco!',
        ask: 'd5',
        hint: 'O peão d avança duas casas e ataca e4.',
        why: { 'O-O': 'Sem {...d5} as brancas jogam {e5} e você fica sem espaço.', d6: 'Passivo: as brancas mantêm o centro ideal.' },
        reply: 'exd5',
        ok: 'Sempre que as brancas fizerem o centro {e4} + {d4}, procure o golpe {...d5}.',
      },
      {
        say: 'Recapture com o cavalo, centralizado.',
        ask: 'Nxd5',
        reply: 'Qb3',
      },
      {
        say: 'A Dama ataca d5 e b7. Defenda d5 com o cavalo de c6.',
        ask: 'Nce7',
        hint: 'O cavalo de c6 recua para uma casa que defende d5.',
        why: { Be6: 'Defende d5, mas {Qxb7} ganha um peão.', Na5: 'Ataca a Dama, mas {Qa4+} e o cavalo fica mal.' },
        ok: 'Posição equilibrada: você tem jogo livre e as brancas um peão isolado em d4 — um alvo para o meio-jogo.',
      },
      {
        section: 'Contra o Pianissimo (5.d3)',
        fen: START,
        say: 'Se as brancas jogarem calmamente com {d3}, faça o mesmo: desenvolva, roque e prepare {...d5} ou {...a6} + {...Ba7}.',
        play: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6', 'O-O', 'O-O', 'Re1', 'a6', 'Bb3', 'Ba7'],
        shapes: ['a7f2:o'],
      },
      {
        section: 'Contra a Espanhola',
        fen: START,
        say: 'Contra {3.Bb5}, a resposta clássica é a **Defesa Morphy** {3...a6}.',
        play: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5'],
      },
      {
        say: 'Pergunte ao bispo:',
        ask: 'a6',
        reply: 'Ba4',
      },
      {
        say: 'Desenvolva com ataque ao peão de e4.',
        ask: 'Nf6',
        reply: 'O-O',
      },
      {
        say: 'Desenvolva o bispo e prepare o roque (a **Espanhola Fechada**).',
        ask: 'Be7',
        reply: 'Re1',
      },
      {
        say: 'Agora o peão de e5 está realmente ameaçado ({Bxc6} e {Nxe5}). Expulse o bispo.',
        ask: 'b5',
        reply: 'Bb3',
      },
      {
        say: 'Defenda e5 e libere o bispo de c8.',
        ask: 'd6',
        reply: 'c3',
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        reply: 'h3',
      },
      {
        say: '**Variante Chigorin**: ataque o bispo de b3.',
        ask: 'Na5',
        reply: 'Bc2',
      },
      {
        say: 'Ganhe espaço na ala da dama.',
        ask: 'c5',
        ok: 'Plano das pretas na Espanhola Fechada: jogo na ala da dama ({...c5}, {...Nc6}/{...Nc4}, {...cxd4}) e defesa firme de e5.',
      },
      {
        section: 'Contra a Escocesa',
        fen: START,
        say: 'Contra {3.d4}, capture e jogue a **Variante Clássica** com {...Bc5}.',
        play: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4'],
      },
      {
        say: 'Ataque o cavalo centralizado.',
        ask: 'Bc5',
        reply: 'Be3',
      },
      {
        say: 'Mais um atacante contra d4.',
        ask: 'Qf6',
        reply: 'c3',
      },
      {
        say: 'Desenvolva o cavalo para e7 (f6 está ocupada pela Dama).',
        ask: 'Nge7',
        ok: 'Desenvolvimento harmonioso: {...O-O}, {...d5} ou {...d6} e pressão em d4.',
      },
      {
        section: 'Outras aberturas abertas (nomes!)',
        fen: START,
        say: `Outras aberturas que você vai encontrar depois de {1.e4 e5}:

- **Partida Vienense** {2.Nc3}: responda {2...Nf6}; contra {3.f4} jogue {3...d5!}.
- **Partida dos Quatro Cavalos** {2.Nf3 Nc6 3.Nc3 Nf6}: jogo simétrico; {4.Bb5 Bb4} é seguro.
- **Abertura do Bispo** {2.Bc4}: {2...Nf6} ataca e4.
- **Abertura Ponziani** {3.c3}: {3...Nf6} ou {3...d5}.
- **Partida do Centro** {2.d4 exd4 3.Qxd4}: desenvolva {3...Nc6} atacando a Dama.
- **Gambito do Rei** {2.f4}: veja a lição do Gambito do Rei.

O treino de repetição espaçada vai fixar as principais.`,
      },
    ],
    lines: [
      {
        name: 'Contra a Italiana — 5.d4 (Giuoco Piano)',
        side: 'b',
        moves: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ 7.Bd2 Bxd2+ 8.Nbxd2 d5 9.exd5 Nxd5 10.Qb3 Nce7',
      },
      {
        name: 'Contra o Giuoco Pianissimo — 5.d3',
        side: 'b',
        moves: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d3 d6 6.O-O O-O 7.Re1 a6 8.Bb3 Ba7',
      },
      {
        name: 'Contra a Espanhola — Fechada, Chigorin',
        side: 'b',
        moves: '1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3 Na5 10.Bc2 c5',
      },
      { name: 'Contra a Escocesa — 4...Bc5', side: 'b', moves: '1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Nxd4 Bc5 5.Be3 Qf6 6.c3 Nge7' },
      { name: 'Contra a Vienense — 3.f4 d5!', side: 'b', moves: '1.e4 e5 2.Nc3 Nf6 3.f4 d5 4.fxe5 Nxe4 5.Nf3 Be7' },
      { name: 'Contra os Quatro Cavalos — 4.Bb5', side: 'b', moves: '1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Bb5 Bb4 5.O-O O-O 6.d3 d6' },
    ],
  },

  {
    id: 'gambito-rei',
    title: 'Gambito do Rei e a era romântica',
    subtitle: '1.e4 e5 2.f4',
    kind: 'abertura',
    school: 'classica',
    side: 'w',
    eco: 'C30–C39',
    minutes: 12,
    summary: 'O gambito mais romântico: abrir a coluna f e o centro em troca de um peão. Inclui a armadilha 2...Bc5 3.fxe5?? Qh4+.',
    steps: [
      {
        section: 'O gambito romântico',
        say: `O **Gambito do Rei** reinou no século XIX: Anderssen, Morphy, Spielmann... As brancas entregam o peão f para **desviar o peão de e5**, abrir a coluna f e construir o centro com {d4}.

Hoje se sabe que as pretas conseguem se defender, mas no blitz ele continua perigosíssimo.`,
        play: ['e4', 'e5'],
      },
      {
        say: 'Ofereça o peão f.',
        ask: 'f4',
        reply: 'exf4',
        ok: '**Gambito do Rei Aceito**. Agora o centro é das brancas e a coluna f está semiaberta.',
      },
      {
        say: 'O lance mais sólido: desenvolva o cavalo e impeça {...Qh4+}.',
        ask: 'Nf3',
        why: { Bc4: '{3.Bc4} é o Gambito do Bispo (o da partida *A Imortal*): permite {...Qh4+} e o rei perde o roque.', d4: 'Permite {...Qh4+} com o rei exposto.' },
        reply: 'd5',
        ok: '{3...d5} é a **Defesa Moderna** — a resposta mais simples das pretas: devolve o peão para desenvolver.',
      },
      {
        say: 'Capture o peão de d5.',
        ask: 'exd5',
        reply: 'Nf6',
      },
      {
        say: 'Desenvolva o cavalo defendendo d5.',
        ask: 'Nc3',
        reply: 'Nxd5',
      },
      {
        say: 'Troque cavalos.',
        ask: 'Nxd5',
        reply: 'Qxd5',
      },
      {
        say: 'Ocupe o centro com ganho de espaço; depois o bispo de c1 recupera o peão de f4.',
        ask: 'd4',
        ok: 'As brancas vão jogar {Bxf4} e ter um jogo livre. Repare como os dois lados abriram o jogo: é o estilo romântico, mas com lógica clássica.',
      },
      {
        section: 'A defesa clássica 3...g5',
        fen: START,
        say: 'Muitos jogadores de pretas tentam segurar o peão a mais com {...g5}. As brancas atacam a cadeia de peões com {h4}: o **Gambito Kieseritzky**.',
        play: ['e4', 'e5', 'f4', 'exf4', 'Nf3', 'g5'],
        shapes: ['h2h4:g'],
      },
      {
        say: 'Ataque a corrente de peões pela base.',
        ask: 'h4',
        reply: 'g4',
      },
      {
        say: 'O cavalo salta para o centro (e mira f7).',
        ask: 'Ne5',
        reply: 'Nf6',
        ok: 'O **Gambito Kieseritzky**. As brancas vão recuperar o peão de f4 e as pretas têm o rei um pouco exposto.',
      },
      {
        section: 'Armadilha do Gambito Recusado',
        fen: START,
        orientation: 'white',
        say: 'Muitos de pretas recusam com {2...Bc5}, mirando g1 — o rei branco não pode rocar com facilidade. E há uma armadilha clássica para quem pega o peão:',
        play: ['e4', 'e5', 'f4', 'Bc5', 'fxe5', 'Qh4+'],
        shapes: ['h4e1:r', 'h4e4:r'],
      },
      {
        say: `Depois de {3.fxe5??} {Qh4+}: se {4.Ke2}, vem {4...Qxe4#}; se {4.g3}, vem {4...Qxe4+} ganhando a torre de h1.

Lição: contra {2...Bc5}, jogue {3.Nf3} primeiro (desenvolvendo e controlando h4) e só depois pense em {fxe5}. Os nomes: **Gambito do Rei Aceito** ({2...exf4}), **Recusado** ({2...Bc5}), **Contragambito Falkbeer** ({2...d5}).`,
      },
    ],
    lines: [
      { name: 'Gambito do Rei — Defesa Moderna (3...d5)', side: 'w', moves: '1.e4 e5 2.f4 exf4 3.Nf3 d5 4.exd5 Nf6 5.Nc3 Nxd5 6.Nxd5 Qxd5 7.d4' },
      { name: 'Gambito Kieseritzky (3...g5 4.h4)', side: 'w', moves: '1.e4 e5 2.f4 exf4 3.Nf3 g5 4.h4 g4 5.Ne5 Nf6 6.Bc4 d5 7.exd5 Bd6 8.d4' },
      { name: 'Gambito do Rei Recusado (2...Bc5)', side: 'w', moves: '1.e4 e5 2.f4 Bc5 3.Nf3 d6 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ 7.Bd2 Bxd2+ 8.Nbxd2' },
    ],
  },

  {
    id: 'gambito-dama-recusado',
    title: 'Gambito da Dama Recusado (e Aceito)',
    subtitle: '1.d4 d5 2.c4 e6',
    kind: 'defesa',
    school: 'classica',
    side: 'b',
    eco: 'D30–D69, D20–D29',
    minutes: 16,
    summary: 'A fortaleza clássica contra 1.d4: o ponto d5, o problema do bispo de c8 e a manobra libertadora de Capablanca.',
    steps: [
      {
        section: 'O ponto forte d5',
        orientation: 'black',
        say: `Contra {1.d4}, a resposta clássica é {1...d5}. Depois de {2.c4} (o **Gambito da Dama**), as brancas oferecem um peão para desviar o peão de d5 do centro.

O **Gambito da Dama Recusado** ({2...e6}) foi a fortaleza de Tarrasch, Lasker, Capablanca e Rubinstein: as pretas simplesmente **mantêm o ponto d5**.`,
        play: ['d4'],
      },
      {
        say: 'Ocupe o centro.',
        ask: 'd5',
        reply: 'c4',
      },
      {
        say: 'Defenda d5 com o peão e (Recusado).',
        ask: 'e6',
        why: {
          dxc4: '{2...dxc4} é o **Gambito da Dama Aceito** — ótimo também (veja mais adiante), mas aqui estudamos o Recusado.',
          c6: '{2...c6} é a **Defesa Eslava** (lição da Escola Soviética).',
          Nc6: '{2...Nc6} é a Defesa Chigorin, menos sólida.',
        },
        reply: 'Nc3',
        ok: 'O problema crônico do Recusado: o **bispo de c8** fica preso atrás do peão de e6. Guarde isso.',
        shapes: ['c8:y', 'e6:y'],
      },
      {
        say: 'Desenvolva o cavalo do rei.',
        ask: 'Nf6',
        reply: 'Bg5',
        ok: 'O bispo crava o cavalo de f6 (contra a Dama).',
      },
      {
        say: 'Desfaça a cravada desenvolvendo o bispo.',
        ask: 'Be7',
        why: { Nbd7: 'Também é jogável — e esconde a Armadilha do Elefante (veja a lição de armadilhas). Aqui seguimos {...Be7}.', h6: 'Possível, mas primeiro desenvolva.' },
        reply: 'e3',
      },
      {
        say: 'Roque.',
        ask: 'O-O',
        reply: 'Nf3',
      },
      {
        say: 'Desenvolva o cavalo da dama para d7 (a **Defesa Ortodoxa**).',
        ask: 'Nbd7',
        reply: 'Rc1',
      },
      {
        say: 'Reforce d5 e prepare a liberação.',
        ask: 'c6',
        reply: 'Bd3',
      },
      {
        section: 'A manobra libertadora de Capablanca',
        say: 'As brancas terminaram o desenvolvimento ({Bd3}). Agora a ideia de Capablanca: trocar em c4 para ganhar um **tempo** (o bispo branco se mexe duas vezes).',
        ask: 'dxc4',
        reply: 'Bxc4',
      },
      {
        say: 'O cavalo vai para d5 forçando trocas que aliviam a posição.',
        ask: 'Nd5',
        reply: 'Bxe7',
        ok: 'As trocas aliviam a posição apertada das pretas.',
      },
      {
        say: 'Recapture com a Dama.',
        ask: 'Qxe7',
        reply: 'O-O',
      },
      {
        say: 'Mais uma troca.',
        ask: 'Nxc3',
        reply: 'Rxc3',
      },
      {
        say: 'E agora o golpe libertador: o peão e avança e o bispo de c8 respira!',
        ask: 'e5',
        ok: `**Isso é a ideia central do Recusado**: depois de trocar peças, as pretas jogam {...e5} (ou {...c5}) e libertam o bispo de c8. Posição equilibrada e sólida.

Outras formas de resolver o bispo de c8: a Variante **Tartakower** ({...h6} e {...b6} com {...Bb7}).`,
        shapes: ['c8g4:g'],
      },
      {
        section: 'Variante das Trocas e a estrutura Carlsbad',
        fen: START,
        say: 'Se as brancas trocarem cedo em d5, surge a **estrutura Carlsbad**: o plano típico das brancas é o **ataque de minoria** ({b4–b5}) contra os peões c6/d5.',
        play: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5', 'Bg5', 'c6', 'e3', 'Be7', 'Bd3', 'Nbd7', 'Qc2', 'O-O', 'Nf3', 'Re8'],
        shapes: ['b2b4:g', 'b4b5:g', 'c6:r'],
      },
      {
        say: `**Planos na Carlsbad**:
- Brancas: ataque de minoria ({Rb1}, {b4}, {b5}) para criar uma fraqueza em c6; ou {Nge2}, {f3} e {e4} no centro.
- Pretas: o bispo de c8 agora está livre (diagonal c8–h3 aberta!); manobras {...Nf8–g6/e6}, ataque no flanco do rei e o posto avançado em e4.`,
      },
      {
        section: 'O Gambito da Dama Aceito',
        fen: START,
        say: 'O **Aceito** ({2...dxc4}) também é clássico: as pretas devolvem o centro temporariamente para desenvolver livres, e atacam d4 depois com {...c5}. **Não tente segurar o peão de c4** (lembra da armadilha {Qf3} da lição de peças penduradas?).',
        play: ['d4', 'd5', 'c4', 'dxc4', 'Nf3', 'Nf6', 'e3', 'e6', 'Bxc4', 'c5', 'O-O', 'a6'],
        shapes: ['c5d4:o'],
      },
      {
        say: `Resumo de nomes:
- **Gambito da Dama Recusado** {2...e6} — Ortodoxa, Tartakower, Variante das Trocas (Carlsbad);
- **Gambito da Dama Aceito** {2...dxc4};
- **Defesa Eslava** {2...c6} e **Semi-Eslava** (Escola Soviética);
- **Defesa Tarrasch** {2...e6 3.Nc3 c5} — o peão isolado de propósito;
- **Defesa Chigorin** {2...Nc6} e **Contragambito Albin** {2...e5}.`,
      },
    ],
    lines: [
      {
        name: 'Ortodoxa — manobra de Capablanca',
        side: 'b',
        moves: '1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 Nbd7 7.Rc1 c6 8.Bd3 dxc4 9.Bxc4 Nd5 10.Bxe7 Qxe7 11.O-O Nxc3 12.Rxc3 e5',
      },
      {
        name: 'Variante das Trocas (Carlsbad)',
        side: 'b',
        moves: '1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.cxd5 exd5 5.Bg5 c6 6.e3 Be7 7.Bd3 Nbd7 8.Qc2 O-O 9.Nf3 Re8',
      },
      { name: 'Gambito da Dama Aceito', side: 'b', moves: '1.d4 d5 2.c4 dxc4 3.Nf3 Nf6 4.e3 e6 5.Bxc4 c5 6.O-O a6' },
      { name: 'Contra o Sistema Londres', side: 'b', moves: '1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3 c5 5.c3 Nc6 6.Nbd2 Bd6 7.Bg3 O-O 8.Bd3' },
    ],
  },

  {
    id: 'londres',
    title: 'Sistema Londres',
    subtitle: '1.d4, 2.Bf4, e3, Nf3, c3, Nbd2, Bd3',
    kind: 'abertura',
    school: 'classica',
    side: 'w',
    eco: 'D02, A46, A48',
    minutes: 10,
    summary: 'Um sistema sólido e fácil de aprender: a pirâmide c3–d4–e3 com o bispo fora antes de e3.',
    steps: [
      {
        section: 'Um sistema, não uma linha',
        say: `O **Sistema Londres** ganhou o nome no torneio de Londres de 1922 e virou febre entre amadores (e até no top: Carlsen e Kamsky o usam). Ele é um **sistema**: você monta quase a mesma estrutura contra qualquer defesa.

A estrutura: peões em **c3–d4–e3** (a pirâmide), bispo em **f4** (que sai **antes** de {e3}), cavalos em f3 e d2, bispo em d3 e roque.`,
        play: ['d4', 'd5'],
        shapes: ['c1f4:g', 'c3:g', 'd4:g', 'e3:g'],
      },
      {
        say: 'O lance que dá nome ao sistema: o bispo sai antes de o peão e3 fechar a diagonal.',
        ask: 'Bf4',
        reply: 'Nf6',
      },
      {
        say: 'Agora sim, a pirâmide: {e3}.',
        ask: 'e3',
        reply: 'e6',
      },
      {
        say: 'Desenvolva o cavalo do rei.',
        ask: 'Nf3',
        reply: 'Bd6',
        ok: 'As pretas querem trocar o seu bispo bom. Um recurso típico: recuar para g3.',
      },
      {
        say: 'Mantenha o bispo (se as pretas trocarem em g3, você recaptura com {hxg3} e abre a coluna h).',
        ask: 'Bg3',
        reply: 'O-O',
      },
      {
        say: 'Desenvolva o bispo do rei para d3.',
        ask: 'Bd3',
        reply: 'c5',
      },
      {
        say: 'Complete a pirâmide.',
        ask: 'c3',
        reply: 'Nc6',
      },
      {
        say: 'Cavalo da dama em d2 (apoia {e4} no futuro).',
        ask: 'Nbd2',
        ok: `A estrutura completa do Londres. **Planos**:
- {Ne5} seguido de {f4} (estrutura tipo Stonewall) e ataque no flanco do rei;
- {Qe2} + {e4}: abrir o centro quando estiver pronto;
- {h4–h5} em algumas linhas, se as pretas trocarem em g3.`,
        shapes: ['f3e5:g', 'f2f4:g', 'e3e4:o'],
      },
      {
        section: 'Cuidado com ...Qb6',
        fen: START,
        say: 'A arma das pretas contra o Londres: {...c5} e {...Qb6}, atacando o peão de b2 (que perdeu a defesa do bispo de c1).',
        play: ['d4', 'd5', 'Bf4', 'c5', 'e3', 'Nc6', 'c3', 'Qb6'],
        shapes: ['b6b2:r'],
      },
      {
        say: 'Defenda b2 oferecendo a troca de Damas.',
        ask: 'Qb3',
        hint: 'A Dama vai para b3.',
        why: { Qc2: 'Também defende b2, mas {Qb3} é o mais comum.', b3: 'Enfraquece c3 e a diagonal a1–h8.', Nd2: 'Não defende b2: {...Qxb2}.' },
        reply: 'c4',
        ok: 'As pretas ganham espaço com {...c4} atacando a Dama.',
      },
      {
        say: 'Recue a Dama para c2.',
        ask: 'Qc2',
        reply: 'Bf5',
        ok: 'O bispo preto ataca a Dama de novo. Posição típica: as brancas jogam {Qc1}, {Nd2}, {Ngf3} e depois {e4} ou {b3}. Sólido e sem riscos.',
      },
      {
        section: 'Contra a Índia do Rei',
        fen: START,
        say: 'Contra o fianqueto ({...g6}, {...Bg7}), o Londres continua igual: pirâmide, {h3} para dar uma casa ao bispo e roque.',
        play: ['d4', 'Nf6', 'Bf4', 'g6', 'e3', 'Bg7', 'Nf3', 'O-O', 'Be2', 'd6', 'h3', 'Nbd7', 'O-O'],
        shapes: ['h3:g', 'f4h2:o'],
      },
    ],
    lines: [
      { name: 'Londres contra ...d5/...e6/...c5', side: 'w', moves: '1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3 Bd6 5.Bg3 O-O 6.Bd3 c5 7.c3 Nc6 8.Nbd2' },
      { name: 'Londres contra ...Qb6', side: 'w', moves: '1.d4 d5 2.Bf4 c5 3.e3 Nc6 4.c3 Qb6 5.Qb3 c4 6.Qc2 Bf5 7.Qc1' },
      { name: 'Londres contra a Índia do Rei', side: 'w', moves: '1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Nf3 O-O 5.Be2 d6 6.h3 Nbd7 7.O-O' },
    ],
  },

  {
    id: 'mj-centro-colunas',
    title: 'Meio-jogo clássico: centro, rupturas e colunas abertas',
    kind: 'meio-jogo',
    school: 'classica',
    minutes: 12,
    summary: 'Como abrir o jogo quando você está mais desenvolvido, ocupar colunas abertas e usar a 7ª fileira — com posições de Morphy, Steinitz e Botvinnik.',
    steps: [
      {
        section: 'Quem está mais desenvolvido abre o jogo',
        fen: 'r3kb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/R3K2R w KQkq - 1 12',
        say: `Regra clássica: **quem está mais desenvolvido deve abrir linhas**; quem está atrasado deve mantê-las fechadas.

Partida da Ópera (Morphy, 1858): as brancas têm todas as peças ativas; o rei preto está no centro. Qual lance coloca uma torre numa coluna aberta **com ganho de tempo**?`,
        ask: 'O-O-O',
        hint: 'Um roque que leva a torre direto para a coluna d.',
        ok: 'Roque grande: o rei fica seguro e a torre ataca o cavalo cravado de d7 na coluna aberta.',
        shapes: ['d1d7:r'],
      },
      {
        section: 'Torre na coluna aberta',
        fen: 'r3k2r/ppp1nppp/8/3q4/3P4/5N2/PP3PPP/R2Q1RK1 w kq - 0 14',
        say: `Steinitz × von Bardeleben (1895). A coluna **e** está aberta e o rei preto continua em e8. Coloque uma torre na coluna aberta.`,
        ask: 'Re1',
        hint: 'A torre de f1 vai para e1.',
        why: { Qe2: 'A Dama em e2 é boa, mas a torre na coluna aberta é ainda mais forte (crava o cavalo).', Qa4: 'Xeque, mas a torre na coluna e é muito mais forte.' },
        ok: 'O cavalo de e7 está **cravado** contra o rei. Torres pertencem às colunas abertas: elas atacam de longe e podem invadir a 7ª fileira.',
        shapes: ['e1e8:r'],
      },
      {
        section: 'Ruptura central',
        fen: 'r3k2r/pp1qn1pp/2p2p2/8/3P4/5N2/PP2QPPP/2R1R1K1 w kq - 0 17',
        say: `Mesma partida, um pouco depois. As brancas têm um peão isolado em d4, mas peças muito mais ativas. Qual ruptura abre o jogo contra o rei preto?`,
        ask: 'd5',
        hint: 'O peão isolado avança e se oferece.',
        ok: 'O peão se oferece: depois de {cxd5}, o cavalo ganha a casa **d4** e salta para **e6**. Abrir o jogo favorece quem tem as peças mais ativas.',
        shapes: ['d4d5:g', 'f3d4:g', 'd4e6:g'],
      },
      {
        section: 'A avalanche central',
        fen: 'r3r1k1/p2q1ppp/1p3n2/3p4/P1pP4/1nP1PPN1/1BQ3PP/4RRK1 w - - 1 19',
        say: `Botvinnik × Capablanca (1938). As brancas prepararam {f3}; agora a hora de lançar os peões centrais. Qual é o lance?`,
        ask: 'e4',
        hint: 'O peão e avança duas casas.',
        why: { Qf2: 'Muito lento: o plano é o avanço central.', Re2: 'Lento demais.' },
        ok: 'As pretas vão ganhar o peão de a4, mas o centro branco avança com {e5} e {f4–f5}: o ataque vale muito mais que um peão.',
        shapes: ['e3e4:g', 'e4e5:g', 'f3f4:g'],
      },
      {
        fen: 'r3r1k1/p6p/1p3np1/3p4/q1pP1P2/1nP3N1/1B3QPP/4RRK1 w - - 0 24',
        say: 'Mesma partida, mais tarde. Continue a avalanche e abra linhas contra o rei preto.',
        ask: 'f5',
        hint: 'O peão f avança.',
        ok: 'O peão f5 abre a coluna f e prepara um peão passado em e6. É o roteiro clássico: **centro → rupturas → linhas abertas → ataque**.',
      },
      {
        section: 'A 7ª fileira',
        fen: 'r1r1k3/pp1qn2p/5pp1/3p2N1/6Q1/8/PP3PPP/2R1R1K1 w - - 2 22',
        say: `Torre na **7ª fileira** (a 2ª das pretas) é uma das maiores vantagens posicionais: ataca peões e prende o rei.

Steinitz achou aqui o lance mais famoso da partida. Ache-o!`,
        ask: 'Rxe7+',
        hint: 'A torre invade a 7ª fileira com xeque.',
        ok: `A torre entra na 7ª e fica "imortal": se a Dama ou o rei capturarem, as brancas dão mate ou ganham material. Depois disso, a torre dá xeques em f7, g7 e h7 — sempre na 7ª fileira.

**Resumo do meio-jogo clássico**:
- desenvolvido? Abra linhas;
- torres nas colunas abertas, depois na 7ª;
- rupturas centrais ({d5}, {e4–e5}, {f4–f5}) no momento certo.`,
      },
    ],
  },

  {
    id: 'mj-postos-bispos',
    title: 'Meio-jogo: postos avançados, bispo bom e bispo mau',
    kind: 'meio-jogo',
    school: 'classica',
    minutes: 10,
    summary: 'Casas fortes para os cavalos, bispos bons e maus, e como a estrutura de peões decide o valor das peças.',
    steps: [
      {
        section: 'O posto avançado',
        say: `**Posto avançado** é uma casa no campo adversário que **nenhum peão inimigo pode atacar**, de preferência protegida por um peão seu. É o lugar ideal para um cavalo: dali ele ataca tudo e ninguém o expulsa.`,
        fen: 'r6r/pp1qnkpp/5p2/3p4/3N4/8/PP2QPPP/2R1R1K1 w - - 2 19',
        shapes: ['e6:g'],
      },
      {
        say: 'Steinitz × von Bardeleben. Leve o cavalo ao posto avançado.',
        ask: 'Ne6',
        hint: 'Uma casa na 6ª fileira que nenhum peão preto controla.',
        ok: 'Cavalo em **e6**: ataca c7, d8, f8 e g7, e corta a comunicação das peças pretas. Os peões pretos de d e f já avançaram — nunca mais poderão atacá-lo.',
      },
      {
        section: 'O polvo',
        fen: 'r2qr1k1/5ppp/p4n2/1pbP1bB1/8/N1Nn1B2/PP1Q1PPP/3R1RK1 w - - 2 17',
        orientation: 'black',
        say: `Karpov × Kasparov (1985). O cavalo preto em **d3**, protegido pelo bispo de f5, ficou conhecido como **o polvo**: dali ele controla b2, c1, e1, f2 e f4, e paralisa as brancas. Kasparov venceu a partida.`,
        shapes: ['d3:g', 'f5d3:g', 'd3b2:o', 'd3f2:o', 'd3e1:o'],
      },
      {
        section: 'Bispo bom e bispo mau',
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        orientation: 'black',
        say: `Um bispo é **mau** quando os próprios peões estão travados em casas da **mesma cor** dele, bloqueando suas diagonais. É **bom** quando os peões estão na cor oposta.

Exemplo clássico: a Defesa Francesa, Variante do Avanço.`,
        play: ['e4', 'e6', 'd4', 'd5', 'e5'],
        shapes: ['c8:r', 'e6:y', 'd5:y'],
      },
      {
        say: `Os peões pretos estão em **e6 e d5 (casas claras)**: o bispo de c8, também de casas claras, fica preso — é o **bispo mau** da Francesa. O bispo branco de f1, ao contrário, tem os peões em casas escuras (e5/d4) e é o **bispo bom**.

Soluções das pretas: trocar o bispo mau (por exemplo {...b6} e {...Ba6}), ou abrir a estrutura com {...c5} e {...f6}.`,
        shapes: ['c8a6:g', 'c7c5:o', 'f7f6:o'],
      },
      {
        section: 'Bispos nas grandes diagonais',
        fen: '2rr2k1/1b2qppp/pb2pn2/1p2P3/1P3P2/P1NB4/1B2Q1PP/R4RK1 w - - 1 20',
        orientation: 'black',
        say: `Rotlewi × Rubinstein (1907): os bispos pretos em **b7 e b6** são "bons": nada bloqueia suas diagonais, e elas apontam direto para o roque branco (g2 e g1). Rubinstein ganharia com um sacrifício de Dama.`,
        shapes: ['b7g2:o', 'b6g1:o'],
      },
      {
        say: `**Resumo**:
- cavalos amam **postos avançados** (casas que nenhum peão inimigo ataca);
- bispos amam **diagonais abertas** — evite travar seus peões na cor do seu bispo;
- ao planejar trocas, troque suas peças ruins pelas boas do adversário.

Na lição *A Imortal do Zugzwang* você verá a versão hipermoderna disso: restringir as peças adversárias.`,
      },
    ],
  },

  {
    id: 'mj-pdi',
    title: 'Meio-jogo: o peão isolado da dama (PDI)',
    kind: 'meio-jogo',
    school: 'classica',
    minutes: 10,
    summary: 'Força e fraqueza do peão isolado em d4/d5: atividade e ataque para quem tem, bloqueio e trocas para quem enfrenta.',
    steps: [
      {
        section: 'O que é o PDI',
        say: `Um **peão isolado** é aquele sem peões vizinhos (nas colunas ao lado). O mais famoso é o **peão isolado da dama** (em d4 ou d5), que surge na Italiana, no Gambito da Dama Aceito, na Tarrasch, no Panov da Caro-Kann...

É uma faca de dois gumes: **dinâmico** no meio-jogo, **fraco** no final.`,
        play: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd4', 'exd4', 'cxd4', 'Bb4+', 'Bd2', 'Bxd2+', 'Nbxd2', 'd5', 'exd5', 'Nxd5', 'Qb3', 'Nce7', 'O-O', 'O-O', 'Rfe1', 'c6'],
        shapes: ['d4:y'],
      },
      {
        section: 'Para quem tem o PDI',
        say: `As brancas têm o PDI em d4. Os trunfos:
- **casas fortes** em e5 e c5 para os cavalos ({Ne5}, {Ne4–c5});
- **colunas semiabertas** c e e para as torres;
- **ataque no flanco do rei** (bispo em d3/b1, Dama em d3);
- a **ruptura d4–d5** no momento certo, abrindo o jogo.

Regra: **evite trocas** — cada troca aproxima o final, onde o peão isolado é só uma fraqueza.`,
        shapes: ['f3e5:g', 'd2e4:g', 'e4c5:g', 'd4d5:o'],
      },
      {
        section: 'Para quem enfrenta o PDI',
        say: `As pretas seguem a receita de **Nimzowitsch**: "primeiro restringir, depois bloquear, por fim destruir".
- **bloquear** a casa d5 (o cavalo em d5 é o bloqueador ideal: ninguém o expulsa);
- **pressionar** d4 ({...Nf5}, {...Be6}, torres em d8);
- **trocar peças**, especialmente as que atacam o roque;
- chegar a um **final**, onde o peão d4 cai.`,
        shapes: ['d5:g', 'e7f5:o', 'f5d4:r'],
      },
      {
        section: 'A ruptura d4–d5',
        fen: 'r3k2r/pp1qn1pp/2p2p2/8/3P4/5N2/PP2QPPP/2R1R1K1 w kq - 0 17',
        say: 'Steinitz × von Bardeleben (1895): Steinitz usou a ruptura do PDI de forma exemplar. Qual é o lance?',
        ask: 'd5',
        hint: 'O peão isolado avança.',
        ok: 'A ruptura {d5}: o peão se sacrifica para abrir linhas e liberar a casa d4 para o cavalo. Quando o PDI avança no momento certo, ele se transforma em ataque.',
      },
      {
        say: `**Resumo do PDI**

Quem tem o peão isolado:
- busca atividade, ataque e as casas e5/c5;
- evita trocas;
- prepara a ruptura {d4–d5}.

Quem enfrenta o peão isolado:
- bloqueia a casa d5;
- troca peças;
- busca o final, onde o peão é só uma fraqueza.

Você vai reencontrar o PDI no Ataque Panov da Caro-Kann e na Defesa Tarrasch.`,
      },
    ],
  },

  {
    id: 'final-peao',
    title: 'Finais de rei e peão: quadrado, oposição e casas-chave',
    kind: 'final',
    school: 'classica',
    minutes: 12,
    summary: 'A base de todos os finais (Capablanca dizia: estude finais primeiro). Regra do quadrado, oposição e casas-chave.',
    steps: [
      {
        section: 'A regra do quadrado',
        fen: 'k7/8/8/8/1p6/8/8/5K2 w - - 0 1',
        say: `Um rei consegue alcançar um peão passado sozinho? Use a **regra do quadrado**: imagine um quadrado com lado igual à distância do peão até a promoção. Se o rei conseguir **entrar no quadrado** no seu lance, ele alcança o peão.

O peão preto de b4 precisa de 3 lances; o quadrado vai de b4 a e1. É a vez das brancas: entre no quadrado!`,
        shapes: ['b4:r', 'b1:y', 'e1:y', 'e4:y'],
        ask: ['Ke2', 'Ke1'],
        hint: 'O rei precisa chegar à coluna e.',
        why: { Kf2: 'Fica fora do quadrado: o peão corre e promove.', Kg1: 'Na direção errada!' },
        ok: 'Dentro do quadrado: o rei alcança o peão.',
      },
      {
        say: 'Veja:',
        play: ['b3', 'Kd2', 'b2', 'Kc2', 'b1=Q+', 'Kxb1'],
      },
      {
        section: 'A oposição',
        fen: '8/8/4k3/8/3K4/4P3/8/8 w - - 0 1',
        say: `**Oposição**: os reis frente a frente com uma casa entre eles. Quem **não** precisa jogar "tem a oposição" e obriga o outro rei a ceder caminho.

Com Rei e peão contra Rei, o atacante quer ficar **à frente do peão** e ganhar a oposição. Aqui só um lance vence!`,
        ask: 'Ke4',
        hint: 'Coloque seu rei frente a frente com o rei preto.',
        why: {
          e4: 'Avança o peão cedo demais: as pretas pegam a oposição e empatam.',
          Kd3: 'Recua: as pretas ficam com a oposição e empatam.',
          Kc4: 'Afasta o rei do peão: empate.',
          Kc5: 'Afasta o rei do peão: empate.',
          Kc3: 'Afasta o rei do peão: empate.',
        },
        ok: 'Oposição! Agora o rei preto precisa ceder e o branco avança.',
      },
      {
        section: 'Casas-chave',
        fen: '8/8/5k2/3K4/4P3/8/8/8 w - - 0 1',
        say: `**Casas-chave**: se o rei atacante chegar a uma delas, o peão promove, não importa de quem é a vez. Para um peão na 4ª fileira (e4), as casas-chave são as três casas **duas fileiras à frente**: d6, e6 e f6.

Aqui só um lance vence. Ache a casa-chave!`,
        shapes: ['d6:g', 'e6:g', 'f6:g'],
        ask: 'Kd6',
        why: {
          Ke5: 'Parece natural, mas o rei preto toma a oposição: empate.',
          e5: 'Com {e5+} o rei preto bloqueia na frente do peão: empate.',
          Kc5: 'Lento: o rei preto chega a e6.',
        },
        ok: 'O rei chegou a uma casa-chave (d6): agora o peão promove à força.',
      },
      {
        fen: '8/4k3/8/8/3KP3/8/8/8 w - - 0 1',
        say: 'Mais um: o rei precisa passar à frente do peão. Só um lance vence.',
        ask: 'Ke5',
        why: { Kd5: 'O rei preto toma a oposição com {...Kd7}: empate.', e5: 'Peão cedo demais: empate.' },
        ok: 'Rei à frente do peão e em oposição. A regra prática: **rei na frente, peão atrás**.',
      },
      {
        section: 'Exceção: o peão de torre',
        say: `Atenção: com **peão de torre** (colunas a ou h), se o rei defensor chegar ao canto de promoção, é **empate** — mesmo com o rei atacante perfeito, só dá para afogar.

Agora pratique contra o computador: leve o peão até a promoção.`,
      },
    ],
    practice: [
      { title: 'Promova o peão (rei à frente)', fen: '8/4k3/8/8/3KP3/8/8/8 w - - 0 1', side: 'w', goal: 'promote', say: 'Ganhe a oposição e promova.' },
      { title: 'Ganhe com a oposição', fen: '8/8/4k3/8/3K4/4P3/8/8 w - - 0 1', side: 'w', goal: 'promote', say: 'Só {Ke4} vence. Depois, siga a técnica.' },
    ],
  },
];
