# ♞ Academia de Xadrez

Plataforma pessoal para aprender xadrez, roda na sua VPS e instala no celular como app (PWA). Foi feita para quem está por volta de **800 no blitz** e quer subir com método. Você estuda:

- **aberturas e defesas com os nomes** (em português, com código ECO);
- **estratégias de meio-jogo**, **táticas** e **finais**;
- **partidas de mestres** comentadas.

O plano de estudos segue as **três escolas do xadrez: Clássica, Hipermoderna e Soviética**.

Tudo é ensinado num tabuleiro que funciona como o do Chess.com. O treinador fala com você num balão, desenha setas, pede o seu lance e explica por que um lance é bom ou ruim.

---

## O que tem dentro

| Área | O que você faz |
|---|---|
| **Hoje** | O botão **Iniciar**, que leva direto ao próximo passo da trilha, os próximos dias, as revisões pendentes e a sua sequência de dias |
| **Trilha** | O plano de estudos desenhado como um caminho ilustrado: 43 dias em 4 módulos (veja abaixo), com partidas de mestres intercaladas e uma medalha no fim de cada escola. Também pode ser vista como lista |
| **Aberturas** | 20 lições de aberturas e defesas, o seu repertório (brancas, pretas contra 1.e4 e contra 1.d4) e uma enciclopédia com **3.865 nomes** de aberturas |
| **Explorador** | Você joga os lances e ele mostra o nome da abertura e as continuações conhecidas |
| **Treino de linhas** | Repetição espaçada, no estilo Chessable/"Drill" do Chess.com: o que você erra volta antes. Com ◀ ▶ você volta e avança nos lances e pode refazer a linha a partir de qualquer ponto |
| **Táticas** | 7 lições (garfo, cravada e espeto, ataque descoberto, remoção do defensor, padrões de mate, combinações e armadilhas de abertura), 32 puzzles próprios conferidos com o Stockfish e até 250 mil puzzles do Lichess, com rating que sobe e desce |
| **Finais** | Mates básicos, oposição, regra do quadrado, Lucena e Philidor, e prática contra o computador ("dê mate", "promova", "segure o empate") |
| **Partidas** | 11 partidas clássicas comentadas, com o modo **"Adivinhe o lance"** |
| **Análise** | Stockfish 19 no navegador (funciona offline), com barra de avaliação, 3 linhas e seta do melhor lance. Você pode jogar contra o computador (com **Voltar a jogada**) e importar FEN/PGN |
| **Perfil** | Importa suas partidas do Chess.com, mostra **as aberturas em que você mais perde** e a lição que resolve isso, e tem o **"Aprenda com seus erros"**, que transforma os seus erros graves em puzzles |

### O tabuleiro (fiel ao Chess.com)

- **Mover:** clique na peça e depois na casa, ou arraste. Os pontinhos mostram os lances legais e o anel mostra as capturas.
- **Desenhar:** botão direito + arrastar faz uma seta (a do cavalo sai em "L"). Botão direito numa casa marca a casa. Segure **Shift** para verde, **Ctrl** para azul e **Alt** para amarelo. Um clique esquerdo limpa tudo.
- **No celular:** toque no ✏️ embaixo do tabuleiro para desenhar com o dedo.
- **Durante o jogo:** a promoção abre em coluna para escolher a peça, e cada lance ganha um ícone de avaliação (✓ correto, ✗ errado, !! brilhante, ?? capivarada). Tem sons e animações.
- **Atalhos:** **F** vira o tabuleiro e **← →** andam pelos lances (também nos treinos e na solução dos puzzles).
- **Tema:** o marrom do Chess.com, com coordenadas nos cantos e destaque amarelo do último lance.

### O plano: as três escolas

| Módulo | Duração | Conteúdo | Partidas |
|---|---|---|---|
| **0. Fundamentos** | 10 dias | O que separa os 800 dos 1200: checklist antes de cada lance, peças penduradas, princípios de abertura, mates básicos, armadilhas comuns e táticas essenciais | — |
| **1. Escola Clássica** | 14 dias | Steinitz e Tarrasch: centro com peões, desenvolvimento, colunas abertas, postos avançados. Aberturas: Italiana, Dois Cavalos, Ruy Lopez, Escocesa, Gambito do Rei, Gambito da Dama Recusado, Londres. Finais de peão | Imortal, Sempre-Viva, Ópera, Steinitz × Bardeleben, Imortal de Rubinstein |
| **2. Escola Hipermoderna** | 9 dias | Nimzowitsch e Réti: controlar o centro à distância, fianqueto, profilaxia. Aberturas: Réti/Inglesa, KIA, Índia do Rei, Nimzo-Índia, Grünfeld, Alekhine, Pirc/Moderna | Réti × Tartakower, Imortal do Zugzwang, Partida do Século |
| **3. Escola Soviética** | 10 dias | Botvinnik, Kotov, Karpov e Kasparov: dinamismo, iniciativa, cálculo de variantes ("árvore de lances"). Aberturas: Siciliana, Francesa, Caro-Kann, Eslava, repertório de brancas com 1.e4. Finais de torre | Botvinnik × Capablanca, O Polvo de Kasparov, Imortal de Kasparov |

Cada dia tem uma lição ou partida, quase sempre com alguns puzzles. Depois de cada lição, as linhas de abertura entram no treino de repetição espaçada.

---

## Instalar na VPS

O PWA (instalar na tela inicial, funcionar offline) **precisa de HTTPS**, então você precisa de um domínio ou subdomínio apontando para o IP da VPS (registro **A**).

> Sem domínio? Use o [sslip.io](https://sslip.io): para o IP `203.0.113.10`, o domínio `xadrez.203-0-113-10.sslip.io` já funciona.

### Opção A: Docker (recomendado)

Requisitos: Docker com o plugin Compose e as portas 80 e 443 liberadas no firewall.

```bash
git clone https://github.com/lucasaraujosgc-hue/chess.git
cd chess
cp .env.example .env
nano .env                    # preencha DOMAIN e APP_PASSWORD
docker compose up -d --build
```

Pronto: abra `https://SEU_DOMINIO`. O Caddy tira e renova o certificado HTTPS sozinho.

**Puzzles do Lichess** (opcional, mas recomendado): baixa uns 270 MB e leva alguns minutos.

```bash
docker compose exec app npm run import:puzzles
```

Por padrão, a importação guarda até 250 mil puzzles com rating de 600 a 2200. Para mudar, use `PUZZLE_MIN`, `PUZZLE_MAX` e `PUZZLE_LIMIT`, por exemplo:

```bash
docker compose exec -e PUZZLE_MAX=1800 app npm run import:puzzles
```

| Para… | Faça |
|---|---|
| **Atualizar** | `git pull && docker compose up -d --build` |
| **Fazer backup** | Copie a pasta `data/`. Está tudo em `data/academia.db`: progresso, puzzles, partidas do Chess.com e erros analisados |
| **Usar o Nginx/Traefik que já roda na VPS** | Apague o serviço `caddy` do `docker-compose.yml`, descomente a linha `ports: ["127.0.0.1:8080:8080"]` e aponte o seu proxy para `127.0.0.1:8080` |

### Opção B: sem Docker (Node + systemd)

Requisitos: **Node.js 22.15 ou mais novo** (`node -v`). Opcionalmente instale o Stockfish nativo (`sudo apt install stockfish`), que deixa a análise dos seus erros mais rápida.

```bash
sudo git clone https://github.com/lucasaraujosgc-hue/chess.git /opt/chess
cd /opt/chess
sudo npm ci && sudo npm run build
sudo cp .env.example .env && sudo nano .env
sudo useradd -r -s /usr/sbin/nologin xadrez && sudo chown -R xadrez /opt/chess
sudo cp deploy/academia-xadrez.service /etc/systemd/system/
sudo systemctl daemon-reload && sudo systemctl enable --now academia-xadrez
```

O app sobe em `http://127.0.0.1:8080`. Coloque um proxy com HTTPS na frente. Com o Caddy, basta isto:

```
xadrez.seudominio.com.br {
	reverse_proxy 127.0.0.1:8080
}
```

### Variáveis do `.env`

| Variável | Para quê |
|---|---|
| `DOMAIN` | Domínio do app (usado pelo Caddy) |
| `APP_PASSWORD` | Senha que protege o seu progresso e a API |
| `CHESSCOM_CONTACT` | Seu e-mail, enviado ao Chess.com ao baixar suas partidas (boa prática da API deles) |
| `ANALYSIS_DEPTH` | Profundidade do Stockfish na análise dos seus erros (8 é rápido, 14 é mais preciso) |
| `STOCKFISH_PATH` | Opcional: caminho de um Stockfish nativo |
| `HOST` | Opcional: endereço em que o servidor escuta (padrão `0.0.0.0`; o serviço systemd usa `127.0.0.1`) |

---

## Instalar o app no celular

1. Abra `https://SEU_DOMINIO`:
   - **Android (Chrome):** menu ⋮ → **Instalar app**.
   - **iPhone (Safari):** botão Compartilhar → **Adicionar à Tela de Início**.
   - **PC (Chrome/Edge):** ícone de instalar na barra de endereço.
2. Vá em **Perfil → Sincronização**, digite a senha (`APP_PASSWORD`) e toque em **Entrar**.

Com isso, o progresso fica salvo no servidor e sincroniza entre o celular e o computador. Sem internet o app continua funcionando e sincroniza quando a conexão volta.

### Suas partidas do Chess.com

Em **Perfil → Chess.com**, digite seu usuário e toque em **Importar**. As quase 10 mil partidas são baixadas em segundo plano pela API pública. Depois:

- **Estatísticas por abertura:** mostra onde você mais perde e qual lição estudar.
- **"Aprenda com seus erros":** o Stockfish do servidor procura os seus erros graves (lances que perdem 2,5 peões ou mais) e transforma cada um em puzzle. Eles aparecem em **Táticas → Meus erros**.

---

## Rotina sugerida (30 minutos por dia)

1. **Hoje:** a tarefa do plano (lição ou partida), uns 15 minutos.
2. **Revisões:** as linhas de abertura que estão vencendo, 5 minutos.
3. **Puzzles:** 10 minutos, sem pressa. Calcule até o fim antes de mexer.

Enquanto estuda, jogue partidas de **10 ou 15 minutos** além do blitz: é nelas que o que você aprende vira hábito.

---

## Desenvolvimento

```bash
npm install
npm run dev:server     # API em http://localhost:8080
npm run dev            # app em http://localhost:5173 (repassa /api para o servidor)
```

| Comando | O que faz |
|---|---|
| `npm run validate` | Confere todo o conteúdo: lances legais, mates, linhas e referências do plano |
| `npm run verify:engine` | Confere os puzzles com o Stockfish (cada lance tem que ser o melhor) |
| `npm run typecheck` | Checa os tipos do TypeScript |
| `npm run build` | Gera o PWA em `dist/` |
| `npm run openings` | Gera o JSON de aberturas a partir de `data/openings/*.tsv` |

Estrutura:

- `src/board/`: o tabuleiro (setas, arrastar, promoção, sons).
- `src/content/`: lições, partidas, puzzles e plano, em TypeScript fácil de editar.
- `src/views/`: as telas.
- `server/`: API (Express + SQLite), importadores do Chess.com e do Lichess, e Stockfish.

Para criar uma lição, copie uma existente em `src/content/lessons/` e rode `npm run validate`.

---

## Créditos e licenças

O código é **GPL-3.0-or-later** (veja `LICENSE`). Componentes de terceiros:

- **Stockfish 19** (GPLv3): pacote npm [`stockfish`](https://github.com/nmrugg/stockfish.js).
- **Peças** "mpchess", de Maxime Chupin (GPLv3+), recoloridas.
- **chess.js** (BSD-2-Clause).
- **Nomes de aberturas:** [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings) (CC0), traduzidos para o português.
- **Puzzles:** [base de puzzles do Lichess](https://database.lichess.org/#puzzles) (CC0).
- **Partidas do Chess.com:** baixadas pela API pública oficial.

Projeto pessoal, sem vínculo com o Chess.com ou com o Lichess.
