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

## Atualização forçada

O app confere `version.json` ao abrir, a cada 5 minutos e ao voltar pra tela. Se a versão rodando estiver atrás do `required`, aparece a tela **Atualização necessária** bloqueando o uso; o botão limpa cache/service worker e recarrega na versão nova. Sem rede, não bloqueia — usa a versão atual. Vale igual no PWA instalado e num futuro APK/TWA, porque os dois carregam este site.

Para forçar uma atualização numa publicação nova, subir os três juntos para a mesma versão nova:

1. `APP_VERSION` no `index.html`
2. o cache do `sw.js` (ex.: `subwoofer-3d-v18`)
3. `version` e `required` no `version.json`

Quem estiver numa versão anterior cai na tela de atualização e só volta depois de atualizar.

Na engrenagem de ajustes há um **teste de frequência** (20/30/40/50/60/80/100 Hz) para conferir a excursão por Hz: grave baixo excursiona fundo e lento, grave alto excursiona menos e mais rápido.

## APK offline

O APK de teste embute uma cópia do site: sem internet ele abre pela cópia embutida (mesma origem, então predefinições e a fonte APP com as músicas do aparelho funcionam igual) e a trava de atualização não bloqueia. Com internet, carrega o site do Pages e a atualização forçada vale normalmente. Playlist online e rádios FM precisam de rede; sem rede o LCD avisa **SEM INTERNET** em vez de tentar faixa por faixa.
