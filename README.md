# Confrinho

Aplicativo (PWA) de economia pelo método japonês. Funciona no navegador, instala na tela inicial e abre offline.

## Arquivos (envie todos para a raiz do repositório)
`index.html`, `manifest.webmanifest`, `sw.js`, `capa.webp`, `icon-192.png`, `icon-512.png`, `maskable-512.png`, `apple-touch-icon.png`

## Publicar no GitHub Pages
1. Crie um repositório e envie os arquivos acima.
2. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Aguarde cerca de um minuto e abra `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Instalar no celular
- **Android (Chrome):** menu ⋮ → **Instalar app** (ou **Adicionar à tela inicial**).
- **iPhone (Safari):** botão Compartilhar → **Adicionar à Tela de Início**.

## Gerar APK ou AAB (opcional)
Com o site já publicado, abra https://www.pwabuilder.com, cole o endereço do GitHub Pages e escolha **Android**. Ele gera o pacote para instalar ou enviar à Play Store.

## Atualizar o app
Depois de mudar qualquer arquivo, aumente a versão em `sw.js` (`confrinho-v1` para `confrinho-v2`) para os celulares baixarem a novidade.
