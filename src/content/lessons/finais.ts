import type { Lesson } from '../types';

// Finais — a disciplina que Capablanca recomendava primeiro e que a escola soviética
// (Averbakh, Dvoretsky) transformou em treino diário.

export const finais: Lesson[] = [
  {
    id: 'final-torre',
    title: 'Finais de torre: Lucena e Philidor',
    kind: 'final',
    school: 'sovietica',
    minutes: 12,
    summary: 'As duas posições que todo jogador precisa saber: como vencer (Lucena, "a ponte") e como empatar (Philidor, "a 3ª fileira").',
    steps: [
      {
        section: 'Por que finais de torre?',
        say: `Os **finais de torre** são os mais comuns do xadrez (aparecem em mais da metade dos finais). Duas posições resolvem a maioria deles:

- **Lucena** — o lado mais forte vence "construindo uma ponte";
- **Philidor** — o lado mais fraco empata "na 3ª fileira" e depois dando xeques por trás.

A frase famosa (atribuída a Tarrasch): *todos os finais de torre são empate* — exagero, mas mostra como a defesa ativa é forte.`,
      },
      {
        section: 'Lucena: construir a ponte',
        fen: '1K6/1P2k3/8/8/8/8/r7/3R4 w - - 0 1',
        say: `O rei branco está na frente do peão em b8, mas não consegue sair: a torre preta dá xeques pela lateral. O rei preto está **cortado** pela torre na coluna d.

O segredo: levar a torre para a **4ª fileira** para depois bloquear os xeques — "construir a ponte".`,
        ask: ['Rd4', 'Rd5', 'Kc7'],
        hint: 'A torre vai para d4.',
        ok: 'Torre na 4ª fileira. Agora o rei sai e, quando os xeques chegarem, a torre se interpõe em b4.',
        shapes: ['d4b4:g'],
      },
      {
        say: 'Veja a técnica (as pretas esperam e dão xeques):',
        play: ['Ke6', 'Kc7', 'Rc2+', 'Kb6', 'Rb2+', 'Kc6', 'Rc2+', 'Kb5', 'Rb2+', 'Rb4'],
        shapes: ['b4:g', 'b7:g'],
      },
      {
        say: '**A ponte está pronta**: a torre branca em b4 bloqueia os xeques e o peão vai coroar. Guarde o roteiro: torre na 4ª fileira, rei sai, torre bloqueia.',
      },
      {
        section: 'Philidor: a defesa na 3ª fileira',
        fen: '4k3/7R/1r6/3KP3/8/8/8/8 w - - 0 1',
        orientation: 'black',
        say: `Agora você defende de pretas. A torre preta está na **3ª fileira do lado dela** (a 6ª do tabuleiro), impedindo que o rei branco avance para a 6ª. Esta é a **posição de Philidor** (1777).

Enquanto o peão estiver em e5, mantenha a torre na 6ª fileira. As brancas avançam o peão...`,
        play: ['e6'],
        shapes: ['b6:g'],
      },
      {
        say: 'O peão avançou para e6: agora o rei branco **não tem mais abrigo** na 6ª. Hora de mudar a torre de lugar — para dar xeques por trás!',
        ask: ['Rb1', 'Rb3', 'Rb5+'],
        hint: 'A torre vai para longe, na 1ª fileira (ou continua na coluna b), para dar xeques pela retaguarda.',
        why: { Rb7: 'Passivo: a torre presa na 8ª/7ª fileira perde.', Kf8: 'O rei sai da frente do peão — perigoso.' },
        ok: 'A torre vai dar xeques por trás: o rei branco não consegue se esconder e a posição é empate.',
      },
      {
        say: `**Resumo**:
- **Lucena** (atacante): rei na frente do peão, rei inimigo cortado → torre na 4ª fileira e ponte;
- **Philidor** (defensor): torre na 3ª fileira enquanto o peão não avança; quando avançar, xeques por trás;
- regra geral: **torre ativa** e **torres atrás dos peões passados** (regra de Tarrasch).

Pratique contra o computador.`,
      },
    ],
    practice: [
      { title: 'Lucena: vença com a ponte', fen: '1K6/1P2k3/8/8/8/8/r7/3R4 w - - 0 1', side: 'w', goal: 'promote', say: 'Construa a ponte e promova o peão.' },
      { title: 'Philidor: segure o empate', fen: '4k3/7R/1r6/3KP3/8/8/8/8 b - - 0 1', side: 'b', goal: 'hold', say: 'Mantenha a torre na 6ª fileira; quando o peão avançar, xeques por trás. Sobreviva 25 lances.' },
    ],
  },
  {
    id: 'final-tecnica',
    title: 'Técnica de finais: rei ativo, duas fraquezas e "não se apresse"',
    kind: 'final',
    school: 'sovietica',
    minutes: 8,
    summary: 'Os princípios práticos dos treinadores soviéticos para converter (ou salvar) finais.',
    steps: [
      {
        section: 'O rei é uma peça de ataque',
        fen: '8/5k2/8/8/8/8/5K2/8 w - - 0 1',
        say: `No meio-jogo o rei se esconde; no **final ele vira uma peça forte** (vale mais ou menos uma peça menor). Com as Damas fora do tabuleiro, **centralize o rei** imediatamente.

Lembre-se da lição de rei e peão: oposição e casas-chave decidem tudo.`,
        shapes: ['f2e3:g', 'e3e4:g'],
      },
      {
        section: 'O princípio das duas fraquezas',
        say: `Uma fraqueza só raramente basta para vencer: o defensor coloca as peças na defesa dela. O **princípio das duas fraquezas** (muito ensinado por treinadores soviéticos): crie uma **segunda fraqueza** do outro lado do tabuleiro. As peças defensoras não conseguem cuidar das duas ao mesmo tempo.

Exemplo típico: pressione um peão isolado e, quando as peças do adversário estiverem amarradas, crie um peão passado na outra ala.`,
      },
      {
        section: 'Não se apresse',
        say: `A regra de **Shereshevsky** (treinador bielorrusso): numa posição ganha, **não se apresse**. Melhore todas as peças, coloque peões nas casas certas (de cor oposta ao bispo adversário, por exemplo), repita lances se precisar para ganhar tempo no relógio — e só então faça a ruptura decisiva.

No blitz isso se traduz em: **com vantagem, simplifique e elimine contra-jogo**, em vez de buscar o mate mais bonito.`,
      },
      {
        section: 'Finais de empate que você precisa reconhecer',
        say: `Saiba quando o adversário pode empatar (e quando **você** pode se salvar):
- **Bispos de cores opostas**: com peões a mais, muitas vezes ainda é empate — o defensor bloqueia nas casas da cor do seu bispo;
- **Bispo errado + peão de torre**: se o bispo não controla a casa de promoção (canto) e o rei defensor chega lá, é empate;
- **Rei e peão de torre** contra rei no canto: empate;
- **Torre contra torre e peão** com o rei defensor na frente do peão: geralmente empate (Philidor).`,
      },
      {
        fen: '8/6k1/8/8/7P/8/8/5K1B w - - 0 1',
        say: 'Exemplo do **bispo errado**: a casa de promoção do peão de h é **h8, uma casa escura**, mas o bispo branco é de casas **claras** — ele nunca vai controlar h8. Com o rei preto no canto, é **empate**, mesmo com peça e peão a mais. (Com um bispo de casas escuras, seria vitória fácil.)',
        shapes: ['h8:r', 'g7:y'],
      },
      {
        say: 'Pratique: um final de rei e peão — use a oposição.',
      },
    ],
    practice: [
      { title: 'Rei e peão: centralize e vença', fen: '8/8/4k3/8/3K4/4P3/8/8 w - - 0 1', side: 'w', goal: 'promote', say: 'Use a oposição ({Ke4}!) e promova.' },
    ],
  },
];
