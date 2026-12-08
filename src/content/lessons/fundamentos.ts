import type { Lesson } from '../types';

// Módulo 0 — Fundamentos: o que separa os 800 dos 1200 é quase sempre aqui.

export const fundamentos: Lesson[] = [
  {
    id: 'metodo',
    title: 'Como estudar (e sair dos 800)',
    kind: 'metodo',
    school: 'fundamentos',
    minutes: 6,
    summary: 'Como usar o tabuleiro, a rotina diária e o checklist Xeques–Capturas–Ameaças.',
    steps: [
      {
        section: 'Bem-vindo',
        say: `Você já tem quase **10 mil partidas** de blitz — experiência não falta. O que segura o rating nos 800 quase nunca é falta de teoria: é **peça pendurada**, **tática simples que passou batido** e **pressa**.

Este plano ataca exatamente isso enquanto você aprende as aberturas, defesas, planos de meio-jogo e finais pelas três grandes escolas do xadrez: a **Clássica**, a **Hipermoderna** e a **Soviética**.`,
      },
      {
        say: `O tabuleiro funciona como o do Chess.com:
- **clique** na peça e depois na casa, ou **arraste**;
- os **pontinhos** mostram os lances legais (o anel aparece nas capturas);
- **botão direito + arrastar** desenha setas (com *Shift* fica verde); clique direito numa casa marca ela;
- no celular, toque no **lápis** embaixo do tabuleiro para desenhar.

Faça seu primeiro lance: avance o peão do rei duas casas.`,
        ask: 'e4',
        hint: 'É o peão da coluna "e", em frente ao rei.',
        reply: 'e5',
        ok: 'Isso! O treinador respondeu {e5}. Quando aparecer **"Sua vez"**, é você quem joga.',
      },
      {
        say: 'Agora desenvolva o cavalo do rei para f3 — ele ataca o peão de e5. Experimente arrastar a peça.',
        ask: 'Nf3',
        shapes: ['g1f3:g'],
        reply: 'Nc6',
      },
      {
        section: 'A rotina diária',
        say: `Cada dia de estudo tem até 4 partes (a tela **Hoje** monta tudo para você):

- **Aquecimento tático** — 5 a 10 puzzles do seu nível;
- **Revisão de aberturas** — as linhas que "vencem" hoje, no sistema de repetição espaçada (como no Anki);
- **Lição do plano** — abertura, defesa, plano de meio-jogo, final ou tática;
- **Partida comentada** — clássicos das três escolas, com o modo "adivinhe o lance".

20 minutos por dia rendem mais do que 3 horas no domingo.`,
      },
      {
        section: 'O checklist que vale pontos',
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        say: `Veja o que acontece quando alguém joga sem olhar as ameaças. As brancas jogam {f3}, as pretas {e5}...`,
        play: ['f3', 'e5'],
      },
      {
        say: '...e as brancas jogam {g4}?? sem perguntar "o que o adversário pode fazer agora?".',
        play: ['g4', 'Qh4#'],
        shapes: ['d8h4:r', 'e1:r'],
      },
      {
        say: `**Mate do Louco**, em 2 lances. O antídoto é um hábito simples, antes de CADA lance:

- **Xeques** — quais xeques eu tenho? E ele?
- **Capturas** — o que posso capturar? O que ele pode capturar?
- **Ameaças** — o que o último lance dele ameaça? O que o meu lance deixa desprotegido?

No blitz isso leva 2 segundos e evita a maioria das derrotas abaixo de 1200.`,
      },
      {
        say: `Duas sugestões práticas, já que você joga muito blitz:

- Jogue algumas partidas **rápidas (10 ou 15 min)** por semana: é nelas que o checklist vira hábito.
- No **Perfil**, informe seu usuário do Chess.com: o app importa suas partidas e mostra em quais aberturas você mais perde pontos — e qual lição estudar primeiro.

Pronto! Próximo passo: os princípios da abertura.`,
      },
    ],
  },

  {
    id: 'principios-abertura',
    title: 'Os princípios da abertura',
    kind: 'principios',
    school: 'fundamentos',
    minutes: 10,
    summary: 'Centro, desenvolvimento, segurança do rei e tempo — as regras que todas as escolas respeitam.',
    steps: [
      {
        section: 'As 4 metas da abertura',
        say: `Toda abertura, de qualquer escola, persegue as mesmas metas:

- **Controlar o centro** (as casas d4, e4, d5, e5);
- **Desenvolver** as peças menores (cavalos e bispos) para casas ativas;
- **Rocar** cedo e deixar o rei seguro;
- **Não perder tempo**: não mexer a mesma peça duas vezes sem motivo e não tirar a Dama cedo.

As escolas discordam sobre *como* controlar o centro — com peões (Clássica) ou com peças à distância (Hipermoderna) —, mas não sobre a importância dele.`,
        shapes: ['d4:g', 'e4:g', 'd5:g', 'e5:g'],
      },
      {
        say: 'Qual lance ocupa o centro com um peão e ainda abre caminho para a Dama e o Bispo?',
        ask: ['e4', 'd4'],
        hint: 'Um peão central avançando duas casas.',
        why: {
          a4: 'Lance de flanco: não disputa o centro.',
          h4: 'Lance de flanco: não disputa o centro e enfraquece o roque.',
          Nh3: 'Cavalo na borda controla poucas casas. Desenvolva em direção ao centro.',
          f3: 'Tira a melhor casa do cavalo e abre a diagonal do seu rei (lembra do Mate do Louco?).',
        },
        reply: 'e5',
        ok: 'Isso! Ocupar o centro com um peão é a ideia clássica. ({d4} também é ótimo — aqui seguimos com {e4}.)',
      },
      {
        say: 'Agora desenvolva uma peça **na direção do centro**, de preferência atacando algo.',
        ask: ['Nf3', 'Nc3'],
        hint: 'Os cavalos costumam sair antes dos bispos. Qual ataca o peão de e5?',
        why: {
          Qh5: 'A Dama cedo vira alvo: as peças adversárias vão se desenvolver atacando ela, ganhando tempo.',
          Qf3: 'A Dama cedo rouba a melhor casa do cavalo e vira alvo.',
          Bd3: 'O bispo em d3 bloqueia o peão de d2 e trava o seu desenvolvimento.',
        },
        reply: 'Nc6',
        ok: '{Nf3} desenvolve e ataca e5 — as pretas precisaram defender com {Nc6}.',
      },
      {
        say: 'Desenvolva o bispo do rei para uma diagonal ativa. Isso também prepara o roque.',
        ask: ['Bc4', 'Bb5'],
        hint: 'Mire o ponto mais fraco das pretas: f7 (só o rei o defende).',
        shapes: ['f7:r'],
        reply: 'Bc5',
        ok: 'O bispo em c4 mira f7, o ponto mais fraco das pretas no começo da partida.',
      },
      {
        say: 'Cavalo e bispo do rei já saíram. Qual é o próximo passo dos princípios?',
        ask: 'O-O',
        hint: 'Coloque o rei em segurança.',
        why: {
          Qe2: 'Não é ruim, mas o rei ainda está no centro. Primeiro a segurança!',
          d3: 'Lance útil, mas o rei ainda está no centro. Roque primeiro!',
        },
        reply: 'Nf6',
        ok: 'Roque feito: o rei está seguro e a torre ficou mais perto do centro.',
      },
      {
        say: `Repare no que as brancas conseguiram em 4 lances: **centro** ({e4}), **duas peças desenvolvidas**, **rei seguro**. O próximo plano clássico seria {c3} e {d4}, construindo um centro de peões.

A última meta da abertura é **conectar as torres**: tirar todas as peças da primeira fileira para que as torres se protejam uma à outra.`,
        shapes: ['c2c3:g', 'd2d4:g'],
      },
      {
        section: 'Ganhar tempo',
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        say: 'Agora o princípio do **tempo**. Na Defesa Escandinava, as pretas trazem a Dama cedo para o centro...',
        play: ['e4', 'd5', 'exd5', 'Qxd5'],
        shapes: ['d5:r'],
      },
      {
        say: 'Puna isso: desenvolva uma peça **atacando a Dama**.',
        ask: 'Nc3',
        hint: 'Um cavalo pode atacar d5.',
        why: { Qf3: 'Trocar damas desperdiça a chance de ganhar tempo.', c4: 'Ataca a Dama, mas não desenvolve nada e enfraquece d4.' },
        reply: 'Qa5',
        ok: 'A Dama precisou fugir de novo. Você desenvolveu uma peça e o adversário só mexeu a Dama: isso é **ganhar um tempo**.',
      },
      {
        say: 'Agora ocupe o centro com o outro peão central.',
        ask: 'd4',
        reply: 'Nf6',
      },
      {
        say: 'E desenvolva o outro cavalo.',
        ask: 'Nf3',
        reply: 'Bf5',
      },
      {
        say: `Compare: as brancas têm 2 cavalos fora e o centro; as pretas gastaram 3 lances com a Dama.

**Resumo dos princípios:**
- Peão central primeiro ({e4}/{d4});
- Cavalos antes dos bispos, sempre em direção ao centro;
- Roque cedo;
- Dama em casa até as peças menores saírem;
- Cada lance deve desenvolver, ocupar o centro ou proteger o rei.

Na próxima lição: o erro nº 1 dos 800 — peças penduradas.`,
      },
    ],
  },

  {
    id: 'pecas-penduradas',
    title: 'Peças penduradas e a contagem',
    kind: 'principios',
    school: 'fundamentos',
    minutes: 10,
    summary: 'Como achar peças desprotegidas, contar atacantes e defensores e salvar as suas.',
    steps: [
      {
        section: 'Peça pendurada',
        say: `Uma peça está **pendurada** quando pode ser capturada sem custo: está atacada e **não tem defensor**, ou é atacada por uma peça de **valor menor**.

Valores aproximados: peão 1, cavalo 3, bispo 3, torre 5, Dama 9.

Nesta posição as pretas acabaram de jogar {Qh4}, ameaçando {Qxf2#}. Mas olhe com atenção...`,
        fen: 'r1b1k1nr/pppp1ppp/2n5/2b1p3/2B1P2q/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 6 5',
        shapes: ['h4f2:r', 'c5f2:r'],
      },
      {
        say: 'Ache a peça pendurada e capture-a.',
        ask: ['Nxh4', 'Bxf7+'],
        hint: 'O cavalo de f3 ataca uma casa na coluna h...',
        ok: 'A Dama estava de graça! Antes de entrar em pânico com uma ameaça, veja se dá para **capturar a peça que ameaça**.',
      },
      {
        section: 'Contando atacantes e defensores',
        fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4',
        orientation: 'black',
        say: `Agora você está de pretas. As brancas jogaram {Ng5}. Conte: o peão de **f7** é atacado **duas vezes** (cavalo e bispo) e defendido **uma vez** (só pelo rei).

2 atacantes contra 1 defensor = o peão cai, e com ele vem um ataque perigoso (o famoso *Fried Liver*).`,
        shapes: ['g5f7:r', 'c4f7:r', 'f7:r'],
      },
      {
        say: 'Qual lance resolve o problema bloqueando o bispo e contra-atacando no centro?',
        ask: 'd5',
        hint: 'Um peão central pode cortar a diagonal c4–f7.',
        why: {
          Bc5: 'Contra-ataca f2, mas {Bxf7+} vem primeiro com xeque.',
          Qe7: 'Defende f7, mas a Dama fica passiva e as brancas seguem com vantagem.',
          Nxe4: 'Ganha um peão, mas {Bxf7+} desaloja o rei.',
          h6: 'Expulsa o cavalo devagar demais: {Nxf7} ou {Bxf7+} vêm antes.',
        },
        reply: 'exd5',
        ok: '{d5}! Fecha a diagonal do bispo. As brancas capturaram — e agora o bispo de c4 é quem está em perigo...',
      },
      {
        section: 'Salve sua peça',
        say: 'As pretas atacam o bispo com {Na5}. De brancas: o bispo de c4 está atacado. Salve-o (de preferência ganhando tempo).',
        play: ['Na5'],
        orientation: 'white',
        shapes: ['a5c4:r'],
        ask: ['Bb5+', 'd3'],
        hint: 'Um xeque que tira o bispo da mira é ainda melhor.',
        why: {
          Be2: 'Salva o bispo, mas é passivo. Há um lance com xeque.',
          Bb3: 'O bispo continua atacado pelo cavalo: {Nxb3}.',
          Qe2: 'O bispo continua pendurado.',
        },
        reply: 'c6',
        ok: 'Peça salva e com xeque. Regra de ouro: **antes de fazer seu plano, veja se alguma peça sua está atacada**.',
      },
      {
        section: 'A Dama que ataca de longe',
        fen: 'rnbqkbnr/p3pppp/8/1p6/2pP4/4P3/1P3PPP/RNBQKBNR w KQkq - 0 6',
        say: `Uma armadilha do Gambito da Dama Aceito: as pretas tentaram segurar o peão a mais com {b5} e {c6}, e depois capturaram {cxb5}.

Olhe a grande diagonal **h1–a8**: ela ficou toda aberta. Qual peça preta está desprotegida no fim dela?`,
        shapes: ['a8:r'],
      },
      {
        say: 'Ataque a torre indefesa (e ganhe material).',
        ask: 'Qf3',
        hint: 'A Dama de d1 alcança a grande diagonal h1–a8 em um único lance.',
        ok: 'A torre de a8 está atacada e não há boa defesa: as brancas ganham material. Peça **sem defensor** no fim de uma diagonal aberta é alvo clássico.',
        shapes: ['f3a8:g'],
      },
      {
        say: `**Checklist anti-peça-pendurada** (faça antes de cada lance):

- Alguma peça minha está atacada? Ela tem defensores suficientes?
- O lance que vou fazer **deixa** alguma peça sem defesa?
- Alguma peça do adversário está solta? (*Peças soltas caem*, dizia o mestre John Nunn.)

Isso, mais as táticas da seção **Táticas**, é o caminho mais rápido para os 1000–1200.`,
      },
    ],
  },

  {
    id: 'mate-dama',
    title: 'Mate com Dama e Rei',
    kind: 'final',
    school: 'fundamentos',
    minutes: 8,
    summary: 'A técnica do "caixote": empurrar o rei para a borda sem afogar e dar o mate.',
    steps: [
      {
        section: 'A técnica',
        fen: '8/8/8/4k3/8/8/8/3QK3 w - - 0 1',
        say: `Dama e Rei contra Rei sozinho **sempre** ganha — mas muita gente já empatou por **afogamento**. A técnica:

1. Use a Dama para prender o rei adversário num **retângulo** cada vez menor (a Dama a um "salto de cavalo" do rei é um ótimo padrão);
2. Quando ele estiver na **borda**, pare de apertar e **traga o seu rei**;
3. Dê mate com a Dama **protegida pelo Rei**, ou na borda com os reis frente a frente.`,
        shapes: ['d1d3', 'd3:g'],
      },
      {
        say: 'Primeiro o rei branco se aproxima, enquanto a Dama vigia. {Qd6+} empurra o rei preto para trás e corta a 6ª fileira.',
        play: ['Kf2', 'Kf6', 'Qd6+', 'Kf7', 'Ke3', 'Kg8'],
        shapes: ['d6:g'],
      },
      {
        say: 'O rei branco continua subindo. A Dama não precisa dar xeques: basta **cortar** fileiras e colunas.',
        play: ['Kf4', 'Kf7', 'Kf5', 'Kg7', 'Qc7+', 'Kh8', 'Kf6', 'Kg8'],
        shapes: ['c7:g', 'f6:g'],
      },
      {
        say: 'O rei preto está preso no canto e o seu rei chegou. Dê o mate!',
        ask: 'Qg7#',
        hint: 'A Dama pode encostar no rei preto, protegida pelo seu rei.',
        ok: 'Xeque-mate! A Dama "beija" o rei, protegida pelo rei branco.',
      },
      {
        section: 'Padrões de mate',
        fen: '6k1/8/6K1/8/8/8/8/Q7 w - - 0 1',
        say: 'Os reis estão frente a frente (oposição). Mate em 1:',
        ask: ['Qa8#', 'Qg7#'],
        ok: 'Os dois mates funcionam: na 8ª fileira (o rei branco cobre f7-g7-h7) ou "beijando" o rei, com a Dama protegida.',
      },
      {
        fen: 'k7/8/1K6/8/8/8/8/7Q w - - 0 1',
        say: 'Rei no canto. Mate em 1:',
        ask: ['Qh8#', 'Qb7#'],
        ok: 'Perfeito.',
      },
      {
        section: 'Cuidado com o afogamento!',
        fen: '7k/8/5Q2/8/8/8/8/6K1 w - - 0 1',
        say: `**Afogamento** (empate!) acontece quando o lado que joga **não está em xeque** e **não tem nenhum lance legal**.

Veja o erro clássico: as brancas "apertam" mais um pouco com {Qf7}?? ...`,
        play: ['Qf7'],
        shapes: ['h8:r', 'g8:y', 'g7:y', 'h7:y'],
      },
      {
        say: `O rei preto não está em xeque, mas não tem casas: **empate**. Para evitar: quando o rei adversário tiver só 2 ou 3 casas, **pare de apertar e traga o seu rei** — e antes de cada lance pergunte "ele ainda tem lance?".

Agora pratique contra o computador: dê mate a partir de uma posição aberta.`,
      },
    ],
    practice: [
      {
        title: 'Dama e Rei contra Rei',
        fen: '8/8/3k4/8/8/8/8/4K2Q w - - 0 1',
        side: 'w',
        goal: 'mate',
        say: 'Dê mate em até 15 lances, sem afogar.',
      },
      {
        title: 'Rei no centro',
        fen: '8/8/8/4k3/8/8/8/Q3K3 w - - 0 1',
        side: 'w',
        goal: 'mate',
        say: 'Rei preto no meio do tabuleiro. Use o "caixote".',
      },
    ],
  },

  {
    id: 'mate-torre',
    title: 'Mate com Torre e Rei',
    kind: 'final',
    school: 'fundamentos',
    minutes: 8,
    summary: 'Oposição dos reis e o lance de espera: o mate mais importante dos finais.',
    steps: [
      {
        section: 'O padrão final',
        fen: '4k3/8/4K3/8/8/8/8/R7 w - - 0 1',
        say: 'Com Torre, o mate só sai na **borda**, com os reis em **oposição** (frente a frente, separados por uma casa). Mate em 1:',
        ask: 'Ra8#',
        ok: 'O rei branco tira d7, e7 e f7; a torre ataca toda a 8ª fileira.',
        shapes: ['e6:g', 'e8:r'],
      },
      {
        section: 'O lance de espera',
        fen: '4k3/7R/3K4/8/8/8/8/8 b - - 0 1',
        say: `Às vezes o rei adversário foge da oposição. A técnica: a torre **corta** o rei numa fileira e o seu rei se aproxima. Quando precisar, a torre faz um **lance de espera** para obrigar o rei inimigo a entrar em oposição.

As pretas jogam:`,
        play: ['Kf8', 'Ke6', 'Kg8', 'Kf6', 'Kf8'],
        shapes: ['h7:g'],
      },
      {
        say: 'O rei preto em f8, o branco em f6: **oposição**! Agora sim, mate em 1:',
        ask: 'Rh8#',
        ok: 'Mate! O rei branco em f6 cobre e7, f7 e g7; a torre fecha a 8ª fileira.',
      },
      {
        section: 'Técnica completa',
        fen: '8/8/8/3k4/8/8/8/R3K3 w - - 0 1',
        say: `Resumo da técnica (o "caixote"):
- A torre corta o rei numa área: {Ra4} prende o rei acima da 4ª fileira;
- O seu rei sobe para apoiar;
- Quando os reis ficarem em oposição, xeque com a torre empurra uma fileira;
- Se o rei inimigo fugir da oposição, faça um lance de espera com a torre (longe do rei dele!).

Agora é com você: pratique contra o computador.`,
        shapes: ['a1a4:g'],
      },
    ],
    practice: [
      {
        title: 'Torre e Rei contra Rei',
        fen: '8/8/8/3k4/8/8/8/R3K3 w - - 0 1',
        side: 'w',
        goal: 'mate',
        say: 'Dê mate em até 25 lances.',
      },
    ],
  },

  {
    id: 'mate-escada',
    title: 'Mate da escada (duas torres)',
    kind: 'final',
    school: 'fundamentos',
    minutes: 5,
    summary: 'Duas torres (ou Dama e Torre) se revezam e empurram o rei até a borda.',
    steps: [
      {
        section: 'A escada',
        fen: '8/8/8/6k1/8/8/1R6/R5K1 w - - 0 1',
        say: 'Com duas peças pesadas o mate é fácil e nem precisa do rei: uma torre **corta** a fileira e a outra dá **xeque**, subindo como uma escada.',
        play: ['Rb4', 'Kh5', 'Ra5+', 'Kg6', 'Rb6+', 'Kh7', 'Ra7+', 'Kg8'],
        shapes: [],
      },
      {
        say: 'O rei preto chegou à 8ª fileira. Termine a escada:',
        ask: 'Rb8#',
        ok: 'Mate! Se o rei inimigo se aproximar das torres para atacá-las, afaste-as para o outro lado do tabuleiro (longe dele) e continue.',
      },
      {
        fen: '6k1/8/8/8/8/8/Q7/1R4K1 w - - 0 1',
        say: 'Dama e Torre: mesmo padrão. Mate em 2 — primeiro corte a 7ª fileira.',
        ask: ['Qa7', 'Rb7'],
        reply: 'Kf8',
        hint: 'Prenda o rei na 8ª fileira.',
      },
      {
        say: 'Agora o mate:',
        ask: 'Rb8#',
        ok: 'É a escada: corta, xeque, corta, xeque. (Cuidado: {Qa8+} aqui não é mate — a 7ª fileira ficaria livre.)',
      },
    ],
  },

  {
    id: 'armadilhas',
    title: 'Armadilhas que todo jogador de blitz precisa conhecer',
    kind: 'tatica',
    school: 'fundamentos',
    minutes: 14,
    summary: 'Mate do Pastor, Mate de Légal, Blackburne Shilling, armadilha do Elefante e do Gambito Englund.',
    steps: [
      {
        section: 'Mate do Pastor',
        say: 'O golpe que mais aparece abaixo de 1000: Dama e bispo contra **f7**.',
        play: ['e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'Nf6', 'Qxf7#'],
        shapes: ['h5f7:r', 'c4f7:r'],
      },
      {
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        orientation: 'black',
        say: 'Agora você é das pretas e vai **se defender** corretamente.',
        play: ['e4', 'e5', 'Qh5', 'Nc6', 'Bc4'],
        shapes: ['h5f7:r', 'c4f7:r'],
      },
      {
        say: 'Ameaça: {Qxf7#}. Defenda f7 — de preferência **atacando a Dama**.',
        ask: ['g6', 'Qe7', 'Qf6'],
        hint: 'Um peão pode bloquear a diagonal e atacar a Dama ao mesmo tempo.',
        why: { Nf6: 'Ataca a Dama, mas não defende f7: {Qxf7#}!', Nh6: 'Defende f7, mas o cavalo na borda fica ruim. Há algo melhor.', d6: 'Não defende f7: {Qxf7#}.' },
        reply: 'Qf3',
        ok: '{g6} defende e ataca a Dama. Mas ela volta ameaçando f7 de novo...',
      },
      {
        say: 'Ameaça de novo: {Qxf7#}. Defenda **desenvolvendo** uma peça.',
        ask: ['Nf6', 'Qf6', 'Qe7'],
        hint: 'Um cavalo em f6 bloqueia a coluna f.',
        reply: 'Ne2',
        ok: 'Defesa com desenvolvimento! Logo as pretas jogam {Nd4} ou {d5} atacando a Dama de novo e ganham tempo. Contra quem tenta o Pastor, você sai **à frente** no desenvolvimento.',
      },
      {
        section: 'Mate de Légal',
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        orientation: 'white',
        say: 'Uma das armadilhas mais antigas (Légal, século XVIII). As pretas cravam o cavalo com o bispo... e acham que a cravada é absoluta.',
        play: ['e4', 'e5', 'Nf3', 'd6', 'Bc4', 'Bg4', 'Nc3', 'g6'],
        shapes: ['g4d1:r'],
      },
      {
        say: 'A cravada de {Bg4} é só **relativa** (atrás do cavalo está a Dama, não o rei). Capture o peão de e5 mesmo assim!',
        ask: 'Nxe5',
        hint: 'O cavalo pode sair, oferecendo a Dama.',
        reply: 'Bxd1',
        ok: 'As pretas caíram: capturaram a Dama!',
      },
      {
        say: 'Agora o golpe. Xeque!',
        ask: 'Bxf7+',
        reply: 'Ke7',
      },
      {
        say: 'Mate em 1:',
        ask: 'Nd5#',
        ok: '**Mate de Légal!** Três peças menores dão mate com a Dama adversária ainda no tabuleiro. Lição: cravada relativa não é cravada absoluta.',
      },
      {
        section: 'Armadilha Blackburne Shilling',
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        orientation: 'black',
        say: 'Agora de pretas: um "presente" que pega muita gente no blitz. Depois de {3...Nd4} as brancas veem o peão de e5 livre...',
        play: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nd4', 'Nxe5'],
        shapes: ['e5:r'],
      },
      {
        say: 'Ataque duplo: ataque o cavalo de e5 e o peão de g2 ao mesmo tempo.',
        ask: 'Qg5',
        reply: 'Nxf7',
        ok: 'As brancas ignoraram e atacaram a torre e a Dama com o cavalo...',
      },
      {
        say: 'Siga atacando! Capture com ameaça.',
        ask: 'Qxg2',
        reply: 'Rf1',
      },
      {
        say: 'Xeque!',
        ask: 'Qxe4+',
        reply: 'Be2',
      },
      {
        say: 'Mate em 1:',
        ask: 'Nf3#',
        ok: '**Mate sufocado** no meio do tabuleiro. (Se as brancas jogassem {7.Qe2}, ainda perderiam material.) Por isso: quando o "presente" parecer bom demais, procure a pegadinha.',
      },
      {
        section: 'Armadilha do Elefante',
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        orientation: 'black',
        say: 'No Gambito da Dama Recusado, as brancas acham que o cavalo de f6 está cravado e ganham um peão em d5...',
        play: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Nbd7', 'cxd5', 'exd5', 'Nxd5'],
        shapes: ['g5d8:r'],
      },
      {
        say: 'O cavalo de f6 **não** está cravado de verdade. Capture!',
        ask: 'Nxd5',
        reply: 'Bxd8',
        ok: 'As brancas pegaram a Dama... mas veja o que vem.',
      },
      {
        say: 'Xeque com o bispo!',
        ask: 'Bb4+',
        reply: 'Qd2',
      },
      {
        say: 'Capture a Dama branca.',
        ask: 'Bxd2+',
        reply: 'Kxd2',
      },
      {
        say: 'E recupere o bispo:',
        ask: 'Kxd8',
        ok: 'Resultado: as pretas ficaram com **uma peça a mais**. Essa é a Armadilha do Elefante.',
      },
      {
        section: 'Gambito Englund',
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        orientation: 'black',
        say: 'Por fim, um gambito duvidoso ({1...e5} contra {1.d4}) que esconde uma armadilha famosa. Não recomendo usá-lo, mas é bom conhecer.',
        play: ['d4', 'e5', 'dxe5', 'Nc6', 'Nf3', 'Qe7', 'Bf4'],
      },
      {
        say: 'Xeque que ataca o peão de b2:',
        ask: 'Qb4+',
        reply: 'Bd2',
      },
      {
        say: 'Capture b2 (agora a torre de a1 está ameaçada).',
        ask: 'Qxb2',
        reply: 'Bc3',
        ok: 'As brancas atacaram a Dama achando que ganhariam tempo...',
      },
      {
        say: 'Lance surpreendente: crave o bispo!',
        ask: 'Bb4',
        reply: 'Qd2',
      },
      {
        say: 'Capture o bispo...',
        ask: 'Bxc3',
        reply: 'Qxc3',
      },
      {
        say: '...e dê mate!',
        ask: 'Qc1#',
        ok: `Mate! Resumo das armadilhas:
- **Pastor**: defenda f7 atacando a Dama;
- **Légal**: cravada relativa pode ser quebrada;
- **Blackburne Shilling**: desconfie de presentes;
- **Elefante**: veja se a "cravada" é real;
- **Englund**: Dama do adversário passeando = cuidado com sua torre e com a 1ª fileira.`,
      },
    ],
  },
];
