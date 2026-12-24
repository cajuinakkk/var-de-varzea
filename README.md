# VAR de Várzea

Simulador de árbitro de futebol de várzea, em pixel art isométrico, para navegador. O maior desafio é sobreviver ao campeonato municipal.

## Como rodar

Abra `index.html` no navegador. Não há instalação nem etapa de build.

## Controles

- WASD, setas ou segurar o dedo/mouse no campo: correr
- O resto é nos botões do painel

## Arquivos

| Arquivo | O que tem |
|---|---|
| `lances.js` | Os 10 lances da partida avulsa e os textos dos finais |
| `lances-extra.js` | Lances da carreira e versões alternativas (`VARIANTES`) |
| `lances-mais.js` | Segunda leva de lances e versões da carreira |
| `carreira.js` | Dificuldades, times, campeonatos, loja e recados |
| `times-reais.js` | Clubes, uniformes e craques-paródia da tela "Escolher o jogo" |
| `acao.js` | Eventos de sobrevivência e talentos da carreira |
| `bairro.js` | O bairro entre os jogos: mapa, lugares, moradores e pistas |
| `bonecos.js` | Personagens em pixel art desenhados por código: poses, corpos, rostos e uniformes |
| `sprites.js` | Atlas de objetos e ícones, gerado a partir de `arte/` por `ferramentas/gera_sprites.py` |
| `campo.js` | Desenho do campo, bonecos, torcida e luz |
| `jogo.js` | Regras, telas, som e salvamento |
| `estilo.css` | Visual do painel |

O formato de um lance está explicado no topo de `lances.js`. Títulos de lance precisam ser únicos.

Para mexer na dificuldade, edite `DIFICULDADES` no topo de `carreira.js`.

As decisões certas foram conferidas com as [Regras do Jogo da IFAB](https://www.theifab.com/laws/latest/), edição 2026/27.
