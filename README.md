# Portfólio de Lucas Carvalho de Medeiros

Site estático. O HTML (com CSS embutido) fica em `index.html`, as interações em `interactions.js` e as fotos e vídeos em `media/`. Não precisa instalar dependências, configurar variáveis ou compilar.

## Publicar na Vercel

1. Extraia o ZIP. Envie `index.html`, `interactions.js` e a pasta `media/` para a raiz de um repositório Git.
2. No painel da Vercel, importe esse repositório em **Add New → Project**.
3. Em **Framework Preset**, escolha **Other**. Deixe o comando de build vazio e use a raiz do projeto como pasta de saída. Se já houver uma configuração apontando para `dist` ou `public`, remova-a ou defina a saída como `.`.
4. Clique em **Deploy** e teste o endereço de produção em uma janela anônima.

Se já usa a CLI da Vercel, também pode rodar `vercel --prod` na pasta extraída, usando as mesmas configurações.

## Testar localmente

Abra `index.html` ou rode `python -m http.server 8000` nessa pasta e acesse http://localhost:8000.
