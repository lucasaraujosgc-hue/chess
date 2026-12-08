import type { Lesson } from '../types';

// Táticas — os motivos que decidem a maioria das partidas abaixo de 1500.
// Todas as posições foram conferidas com o Stockfish.

export const taticas: Lesson[] = [
  {
    id: 'tat-garfo',
    title: 'Garfo (ataque duplo)',
    kind: 'tatica',
    school: 'fundamentos',
    minutes: 8,
    summary: 'Uma peça atacando duas ao mesmo tempo. O cavalo é o rei dos garfos, mas Dama e peões também garfam.',
    steps: [
      {
        section: 'O que é um garfo',
        say: `**Garfo** (ou ataque duplo) é quando uma peça ataca **duas ou mais** peças adversárias ao mesmo tempo. O adversário só consegue salvar uma.

Os melhores garfos vêm **com xeque**: o rei precisa sair e você captura a outra peça. Procure sempre: *existe uma casa de onde meu cavalo ataca o rei e outra peça?*`,
      },
      {
        fen: 'rnb1kbnr/ppp1pppp/8/1N1q4/8/8/PPPP1PPP/R1BQKBNR w KQkq - 0 4',
        say: 'O cavalo de b5 está perto de três peças pretas importantes. Ache o garfo!',
        ask: 'Nxc7+',
        hint: 'Um salto de cavalo com xeque.',
        ok: 'O cavalo em c7 ataca o **rei**, a **Dama** e a **torre**. Depois que o rei se mexer, {Nxd5}.',
        shapes: ['c7e8:r', 'c7d5:r', 'c7a8:r'],
      },
      {
        fen: '4k3/pp6/8/r7/8/8/PP3PPP/3Q2K1 w - - 0 1',
        say: 'Garfo de Dama: a torre de a5 está **solta** (sem defensor). Ache um xeque que também a ataque.',
        ask: 'Qe1+',
        hint: 'A Dama pode dar xeque pela coluna e.',
        why: { 'Qd8+': 'Xeque, mas não ataca a torre.', 'Qa4+': 'A torre captura a Dama: {Rxa4}!' },
        ok: 'Da casa e1 a Dama dá xeque e ataca a5 pela diagonal. A torre cai no próximo lance.',
        shapes: ['e1e8:r', 'e1a5:r'],
      },
      {
        fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 5 4',
        orientation: 'black',
        say: 'O **garfo de peão** também é poderoso. Na Partida dos Quatro Cavalos (com o bispo em c4), as pretas têm um truque famoso. Capture o peão de e4!',
        ask: 'Nxe4',
        reply: 'Nxe4',
        hint: 'O cavalo de f6 captura em e4.',
        ok: 'As brancas recapturaram. Agora o garfo:',
      },
      {
        say: 'Um peão ataca duas peças brancas ao mesmo tempo.',
        ask: 'd5',
        ok: 'O peão de d5 ataca o **bispo de c4** e o **cavalo de e4**. As pretas recuperam a peça: é o **truque do garfo**.',
        shapes: ['d5c4:r', 'd5e4:r'],
      },
      {
        say: `**Como achar garfos no blitz**:
- veja quais peças adversárias estão **soltas** (sem defensor) ou são **mais valiosas** que o seu cavalo;
- procure **casas de onde uma peça sua ataca duas delas**, principalmente com xeque;
- cuidado com os **seus** reis e Damas alinhados a um salto de cavalo das peças inimigas.

Pratique mais na seção **Puzzles** (tema "Garfo").`,
      },
    ],
  },
  {
    id: 'tat-cravada-espeto',
    title: 'Cravada e espeto',
    kind: 'tatica',
    school: 'fundamentos',
    minutes: 8,
    summary: 'Peças de longo alcance prendendo e atravessando peças inimigas alinhadas.',
    steps: [
      {
        section: 'Cravada',
        say: `**Cravada**: uma peça não pode (ou não deve) se mexer porque exporia uma peça mais valiosa atrás dela.
- **Absoluta**: atrás está o **rei** — mexer é ilegal;
- **Relativa**: atrás está a Dama ou uma torre — mexer é possível, mas custa caro (lembra do Mate de Légal?).

Só bispos, torres e Damas cravam.`,
      },
      {
        fen: '4k3/4q3/8/8/8/8/5PPP/R4K2 w - - 0 1',
        say: 'A Dama preta e o rei estão na mesma coluna. Crave a Dama!',
        ask: 'Re1',
        hint: 'A torre vai para a coluna e.',
        ok: 'A Dama está **cravada** contra o rei: se capturar a torre ({Qxe1+}), o rei branco recaptura. Ganha-se a Dama pela torre.',
        shapes: ['e1e8:r'],
      },
      {
        section: 'Espeto',
        fen: '3q4/8/8/8/3k4/8/8/R3K3 w - - 0 1',
        say: `**Espeto** é a cravada ao contrário: a peça **mais valiosa** está na frente. Ela é obrigada a sair e você captura a de trás.

Rei e Dama pretos estão na coluna d. Espete-os!`,
        ask: 'Rd1+',
        ok: 'O rei sai da coluna e a torre captura a Dama em d8.',
        shapes: ['d1d8:r'],
      },
      {
        fen: '7r/8/8/4k3/8/8/6P1/2B1K3 w - - 0 1',
        say: 'Agora na diagonal: rei e torre pretos estão alinhados na grande diagonal.',
        ask: 'Bb2+',
        ok: 'Xeque — o rei sai da diagonal e {Bxh8}.',
        shapes: ['b2h8:r'],
      },
      {
        say: `**Dicas**:
- antes de colocar rei e Dama na mesma linha (coluna, fileira ou diagonal), veja se uma peça adversária pode cravá-los ou espetá-los;
- peça cravada **não defende de verdade**: se ela capturar, expõe o que está atrás;
- ataque a peça cravada com um peão: ela não pode fugir.`,
      },
    ],
  },
  {
    id: 'tat-descoberto',
    title: 'Ataque descoberto e xeque duplo',
    kind: 'tatica',
    school: 'fundamentos',
    minutes: 8,
    summary: 'Uma peça sai do caminho e revela o ataque de outra. Se as duas derem xeque, é xeque duplo.',
    steps: [
      {
        section: 'Ataque descoberto',
        say: `No **ataque descoberto**, uma peça sai da frente de outra (torre, bispo ou Dama), revelando um ataque. A peça que se mexe também pode atacar algo: são **dois ataques num lance só**.

Se o ataque revelado for ao rei, é **xeque descoberto** — e a peça que se mexeu pode fazer o que quiser.`,
      },
      {
        fen: 'rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5',
        say: 'A armadilha da Defesa Petrov: a Dama branca está atrás do cavalo, na coluna e, mirando o rei preto. Mova o cavalo para a casa certa!',
        ask: 'Nc6+',
        hint: 'O cavalo sai da coluna e atacando a Dama preta.',
        why: { 'Ng6+': 'É xeque descoberto, mas o cavalo em g6 não ataca a Dama preta. Procure a casa que ataca d8.' },
        ok: 'Xeque descoberto da Dama + o cavalo ataca a Dama de d8. As pretas perdem a Dama.',
        shapes: ['e2e8:r', 'c6d8:r'],
      },
      {
        fen: 'q3k3/8/8/8/4B3/8/8/4R1K1 w - - 0 1',
        say: 'O bispo está na frente da torre. Qualquer lance dele dá xeque descoberto. Aproveite!',
        ask: ['Bxa8+', 'Bc6+'],
        ok: 'O bispo captura a Dama com xeque descoberto da torre.',
      },
      {
        section: 'Xeque duplo',
        fen: 'rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',
        say: `**Xeque duplo**: a peça que se mexe dá xeque **e** descobre outro xeque. É a tática mais forte do xadrez: não dá para bloquear dois xeques nem capturar as duas peças — **só o rei pode fugir**.

Réti × Tartakower (1910): mate em 2!`,
        ask: 'Bg5+',
        hint: 'O bispo dá xeque e descobre a torre de d1.',
        reply: 'Kc7',
        shapes: ['d1d8:r'],
      },
      {
        say: 'Termine:',
        ask: 'Bd8#',
        ok: '**Mate!** Lição: rei na coluna aberta + peça na frente da sua torre = cuidado com descobertos.',
      },
    ],
  },
  {
    id: 'tat-defensor',
    title: 'Remoção do defensor, sobrecarga e desvio',
    kind: 'tatica',
    school: 'fundamentos',
    minutes: 10,
    summary: 'Tire de cena a peça que defende tudo — capturando, sobrecarregando ou atraindo-a para outra casa.',
    steps: [
      {
        section: 'Remover o defensor',
        say: `Muitas vezes uma posição inteira se apoia numa única peça defensora. **Remova o defensor** (capturando-o) e o que ele protegia cai.`,
        fen: 'r2q1rk1/ppp2ppp/3p1n2/6B1/8/3Q4/PP3PPP/RB3RK1 w - - 0 1',
        shapes: ['d3h7:o', 'b1h7:o', 'f6h7:g'],
      },
      {
        say: 'A Dama e o bispo de b1 miram h7 (bateria). Só o cavalo de f6 defende. Remova-o!',
        ask: 'Bxf6',
        hint: 'O bispo de g5 captura o defensor.',
        reply: 'g6',
        ok: 'Se {...Qxf6} ou {...gxf6}, {Qxh7#}. As pretas fecharam a diagonal com {...g6}...',
      },
      {
        say: '...mas agora a Dama preta ficou pendurada.',
        ask: 'Bxd8',
        ok: 'Remoção do defensor: um capturou, o outro ficou indefeso.',
      },
      {
        section: 'Sobrecarga',
        fen: '3r2k1/5ppp/8/3n4/8/8/1Q3PPP/3R2K1 w - - 0 1',
        say: `**Sobrecarga**: uma peça tem **dois trabalhos** ao mesmo tempo. Obrigue-a a fazer um deles e o outro fica descoberto.

A torre de d8 defende o cavalo de d5 **e** a 8ª fileira. Explore isso!`,
        ask: 'Rxd5',
        reply: 'Rxd5',
        hint: 'Capture o cavalo: se a torre recapturar, ela abandona a 8ª fileira.',
      },
      {
        say: 'A torre saiu da 8ª fileira. Mate em 2!',
        ask: 'Qb8+',
        reply: 'Rd8',
      },
      {
        say: 'Finalize:',
        ask: 'Qxd8#',
        ok: 'A torre preta não conseguia defender o cavalo e o corredor ao mesmo tempo.',
      },
      {
        section: 'Desvio (atração)',
        fen: '4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16',
        say: `**Desvio**: forçar uma peça defensora a ir para outra casa — normalmente com um sacrifício que ela é obrigada a aceitar.

Partida da Ópera (Morphy, 1858). O cavalo de d7 defende d8. Desvie-o!`,
        ask: 'Qb8+',
        reply: 'Nxb8',
        hint: 'Um sacrifício de Dama com xeque.',
      },
      {
        say: 'Mate em 1:',
        ask: 'Rd8#',
        ok: '**Mate!** O cavalo foi desviado para b8 e não defende mais d8.',
      },
    ],
  },
  {
    id: 'tat-mates',
    title: 'Padrões de mate: corredor, sufocado, Boden e árabe',
    kind: 'tatica',
    school: 'fundamentos',
    minutes: 10,
    summary: 'Os mates que aparecem toda hora — reconheça o padrão e o cálculo fica fácil.',
    steps: [
      {
        section: 'Mate no corredor',
        fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
        say: 'O rei preto está preso atrás dos próprios peões. Mate em 1:',
        ask: 'Rd8#',
        ok: '**Mate no corredor.** Por isso, quando houver tempo, faça "respiro" para o seu rei ({h3}).',
      },
      {
        fen: '4r1k1/3q1ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1',
        say: 'Agora a 8ª fileira está defendida pela torre de e8 (apoiada pela Dama). Elimine a defesa — mate em 2!',
        ask: 'Qxe8+',
        reply: 'Qxe8',
        hint: 'Sacrifique a Dama em e8.',
      },
      {
        say: 'Mate:',
        ask: 'Rxe8#',
      },
      {
        section: 'Mate sufocado',
        fen: 'r5k1/pp4pp/8/6N1/8/3Q4/PP4PP/6K1 w - - 0 1',
        say: `**Mate sufocado**: o cavalo dá mate num rei cercado pelas **próprias peças**. O roteiro clássico ("legado de Philidor"): xeque, xeque duplo, sacrifício de Dama, mate.

Comece com um xeque de Dama na diagonal do rei.`,
        ask: ['Qc4+', 'Qd5+'],
        reply: 'Kh8',
      },
      {
        say: 'Xeque de cavalo:',
        ask: 'Nf7+',
        reply: 'Kg8',
      },
      {
        say: 'Xeque duplo (cavalo + Dama):',
        ask: 'Nh6+',
        reply: 'Kh8',
      },
      {
        say: 'O sacrifício:',
        ask: 'Qg8+',
        reply: 'Rxg8',
      },
      {
        say: 'Mate!',
        ask: 'Nf7#',
        ok: '**Mate sufocado!** O rei está cercado pela torre e pelos peões.',
      },
      {
        section: 'Mate de Boden',
        fen: '2kr4/p2n1ppp/8/8/5B2/8/PPP2PPP/4KB2 w - - 0 1',
        say: 'Rei rocado na ala da dama, com peças próprias em d8 e d7. Dois bispos em diagonais cruzadas: mate em 1.',
        ask: 'Ba6#',
        ok: '**Mate de Boden.**',
        shapes: ['a6c8:r', 'f4b8:r'],
      },
      {
        section: 'Mate árabe',
        fen: '7k/R7/5N2/8/8/8/8/6K1 w - - 0 1',
        say: 'Torre e cavalo contra o rei no canto. Mate em 1:',
        ask: 'Rh7#',
        ok: `**Mate árabe** (um dos padrões mais antigos, do xatranje árabe).

Treine esses padrões na seção **Puzzles** — reconhecer o desenho do mate é metade do cálculo.`,
      },
    ],
  },
  {
    id: 'tat-combinacoes',
    title: 'Combinações clássicas: Anderssen, Steinitz e Botvinnik',
    kind: 'tatica',
    school: 'classica',
    minutes: 10,
    summary: 'Os golpes mais famosos da história, como exercícios: Imortal, Sempre-Viva, Steinitz e Botvinnik.',
    steps: [
      {
        section: 'A Imortal (1851)',
        fen: 'r1bk2nr/p2p1pNp/n2B4/1p1NP2P/6P1/3P1Q2/P1P1K3/q5b1 w - - 1 22',
        say: 'Anderssen já entregou duas torres e um bispo. Agora: mate em 2!',
        ask: 'Qf6+',
        reply: 'Nxf6',
        hint: 'A Dama se sacrifica com xeque em f6.',
      },
      {
        say: 'Mate com uma peça menor:',
        ask: 'Be7#',
        ok: '**A Imortal.** Combinação = sacrifício + sequência forçada (xeques, capturas, ameaças).',
      },
      {
        section: 'A Sempre-Viva (1852)',
        fen: '1r2k1r1/pbppnp1p/1b3P2/8/Q7/B1PB1q2/P4PPP/3R2K1 w - - 0 21',
        say: 'Anderssen × Dufresne. Mate em 4, começando com um sacrifício de Dama!',
        ask: 'Qxd7+',
        reply: 'Kxd7',
        hint: 'A Dama captura em d7 com xeque.',
      },
      {
        say: 'Xeque duplo:',
        ask: 'Bf5+',
        reply: 'Ke8',
      },
      {
        say: 'Mais um xeque com o bispo:',
        ask: 'Bd7+',
        reply: 'Kf8',
      },
      {
        say: 'Mate:',
        ask: 'Bxe7#',
        ok: '**A Sempre-Viva.**',
      },
      {
        section: 'Steinitz (1895)',
        fen: 'r1r1k3/pp1qn2p/5pp1/3p2N1/6Q1/8/PP3PPP/2R1R1K1 w - - 2 22',
        say: 'Steinitz × von Bardeleben. O lance mais famoso da escola clássica:',
        ask: 'Rxe7+',
        hint: 'A torre invade com xeque em e7.',
        ok: 'A torre não pode ser capturada: {Qxe7} perde para {Rxc8+} e {Kxe7} para {Re1+}.',
      },
      {
        section: 'Botvinnik (1938)',
        fen: '8/p3q1kp/1p2Pnp1/3pQ3/2pP4/1nP3N1/1B4PP/6K1 w - - 5 30',
        say: 'Botvinnik × Capablanca. O peão de e6 quer coroar, mas a Dama preta vigia e7. Desvie-a!',
        ask: 'Ba3',
        hint: 'O bispo se oferece na diagonal a3–f8.',
        reply: 'Qxa3',
      },
      {
        say: 'A Dama preta saiu. Agora, o cavalo:',
        ask: 'Nh5+',
        reply: 'gxh5',
      },
      {
        say: 'Xeque de Dama:',
        ask: 'Qg5+',
        reply: 'Kf8',
      },
      {
        say: 'Capture o cavalo de f6 com xeque.',
        ask: 'Qxf6+',
        ok: 'O peão de e6 avança para e7 e coroa. **Cálculo concreto** — a marca da escola soviética que Botvinnik fundou.',
      },
    ],
  },
];
