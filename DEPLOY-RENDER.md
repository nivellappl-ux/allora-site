# Publicar o site ALLORA no Render

O projeto já está preparado: o ficheiro `render.yaml` diz ao Render como instalar, compilar e arrancar o site.

## 1. Pôr o código num repositório GitHub seu

O repositório atual aponta para o modelo original (`JCodesMore/ai-website-cloner-template`). Crie um repositório **seu** no GitHub (pode ser privado) e envie o projeto:

```powershell
git remote set-url origin https://github.com/<o-seu-utilizador>/allora-site.git
```

```powershell
git add -A
```

```powershell
git commit -m "Site ALLORA"
```

```powershell
git push -u origin master
```

## 2. Criar o serviço no Render

1. Entre em https://dashboard.render.com
2. **New → Blueprint** e escolha o repositório `allora-site`.
3. O Render lê o `render.yaml` e cria o serviço `allora-site` (Node, plano gratuito, região Frankfurt). Confirme com **Apply**.
4. O primeiro deploy demora alguns minutos. No fim, o site fica em `https://allora-site.onrender.com`.

O que o Render executa:

- **Build:** `npm ci && npm run build`, copiando `public/` e `.next/static/` para a pasta standalone.
- **Start:** `node .next/standalone/server.js`. A porta vem do Render pela variável `PORT`.
- **Node:** 24.14.1.

## 3. Domínio próprio (opcional)

No serviço: **Settings → Custom Domains → Add**, por exemplo `www.allora.co.ao`. Depois crie no DNS o registo CNAME que o Render indicar.

## Notas

- **Plano gratuito:** o serviço adormece após 15 minutos sem visitas e o primeiro acesso seguinte demora cerca de 30 a 50 s. Para ficar sempre ativo, mude para o plano *Starter*.
- **Música de fundo:** está em `public/audio/background.mp3`. Para trocar, substitua o ficheiro mantendo o nome.
- **Atualizações:** cada `git push` para `master` faz um novo deploy automático.
