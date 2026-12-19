# Subwoofer 3D — DN'S AUDIO

## ▶ Abrir o Subwoofer 3D

### https://castro7-7.github.io/subwoofer-3d/

Subwoofer 3D realista que reage à sua música, com rádio Pioneer funcional, tema preto, gravação e modo Tela limpa em tela cheia para gravar e postar no TikTok.

## Playlist automática de graves

Ao abrir, o Pioneer começa **silenciado**, sem fonte escolhida. Para ouvir a playlist, toque no botão **PLAYLIST** na fileira de teclas do rádio (tocar de novo sai dela): as faixas tocam uma atrás da outra (PREV/NEXT troca, fim da faixa pula sozinho, repeat/random no menu FUNCTION). Rádio real é no BAND, suas músicas no USB/AUX ou na fonte APP do APK pelo SRC. São faixas Creative Commons de netlabels, servidas pelo archive.org — nada de música comercial embutida.

- Kid Panda — Bass Factory, Dark Soul, Walking Dead (Ephedrina Netlabel, CC BY-NC-SA 3.0)
- Toronto Is Broken — Kusanagi, Get Up (IDMf Netlabel, CC BY-SA 3.0)
- Caballo — Dub Kong, Snake Charmer (LibreCommeLair, CC BY-NC-ND 3.0)
- Dans — This Thing (DNBB Recordings, CC BY-NC-ND 3.0)
- OICHO — Suck on Dub (LibreCommeLair, CC BY-NC-ND 3.0)

Suas músicas do aparelho continuam no USB/AUX, e as rádios reais no BAND/FM.

## Aba de músicas

Arraste o dedo para a **esquerda sobre o rádio** (na faixa preta, fora dos botões e do botão giratório): a tela desliza para a aba de músicas, com **lupa de pesquisa** no topo filtrando por título/artista. No APK, a lista traz **todas as músicas do aparelho** pela permissão de mídia, sem procurar nos arquivos; a playlist de graves online e as importadas também aparecem. Toque numa música para tocar na hora (PREV/NEXT e fim de faixa seguem a lista, faixa atual destacada). Arrastar de volta, botão voltar e toque fora fecham. Abrir a aba não toca nada sozinho. No navegador, todas as músicas do aparelho não são acessíveis — só no APK com permissão.

## Fumaça de sub queimando

Na engrenagem, **Fumaça** liga/desliga (com slider de intensidade) a fumaça como nos vídeos reais: ela não sai da frente do cone — escapa pelas janelas da cesta, pelo vão da bobina e ao redor do ímã, em filetes de vários pontos ao mesmo tempo. Núcleo denso branco perto da origem e véus finos cinza-azulados subindo em "S". A emissão pulsa com a fase do cone: recolhendo, expele a coluna espessa; avançando, sobram fios finos; a nuvem sobe por convecção e dissipa, com brilho laranja discreto da bobina quente tingindo a base. Parado, a fumaça densa desce/escorre devagar. Salvo no aparelho junto das outras predefinições.

Tecnicamente é um módulo independente na cena/loop existentes (sem segunda cena/renderer): sprites billboard instanciados (`InstancedBufferGeometry`, 1 draw call + 1 do brilho) com textura procedural de fumaça gerada em canvas — ruído fractal (FBM com domain warp) erodindo a silhueta, 4 variantes, sombreamento interno — alongados na direção do movimento, com rotação lenta, expansão e dissipação por idade, turbulência em escalas e vento configurável. Qualidade adaptável em três níveis (**Alto/Médio/Baixo**) seguindo o desempenho medido: cai a contagem de partículas se o fps cair, sem travar.

Parâmetros do módulo (`SMOKE_CONFIG` no `index.html`, ajustáveis em runtime sem reconstruir via `__sub.setSmokeConfig({...})` no console): `densidade`, `opacidade`, `emissao`, `subida`, `turbulencia`, `ventoX`/`ventoZ`, `tamanho`, `vida`, `dissipacao`, `area`, `corVeu`, `corNucleo`. Na engrenagem ficam o toggle e a intensidade, que é o que faz sentido ajustar no uso.

## Atualização forçada

O app confere `version.json` ao abrir, a cada 5 minutos e ao voltar pra tela. Se a versão rodando estiver atrás do `required`, aparece a tela **Atualização necessária** bloqueando o uso; o botão limpa cache/service worker e recarrega na versão nova. Sem rede, não bloqueia — usa a versão atual. Vale igual no PWA instalado e num futuro APK/TWA, porque os dois carregam este site.

Para forçar uma atualização numa publicação nova, subir os três juntos para a mesma versão nova:

1. `APP_VERSION` no `index.html`
2. o cache do `sw.js` (ex.: `subwoofer-3d-v19`)
3. `version` e `required` no `version.json`

Quem estiver numa versão anterior cai na tela de atualização e só volta depois de atualizar.

Na engrenagem de ajustes há um **teste de frequência** (20/30/40/50/60/80/100 Hz) para conferir a excursão por Hz: grave baixo excursiona fundo e lento, grave alto excursiona menos e mais rápido.

## APK offline

O APK de teste embute uma cópia do site: sem internet ele abre pela cópia embutida (mesma origem, então predefinições e a fonte APP com as músicas do aparelho funcionam igual) e a trava de atualização não bloqueia. Com internet, carrega o site do Pages e a atualização forçada vale normalmente. Playlist online e rádios FM precisam de rede; sem rede o LCD avisa **SEM INTERNET** em vez de tentar faixa por faixa.
