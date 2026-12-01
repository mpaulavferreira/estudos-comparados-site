# Como colocar o site no ar e ligar o painel de edição

São 4 passos, uns 30 minutos no total, e tudo é gratuito. Você só precisa clicar e copiar e colar.
O site vai ficar num endereço de teste (algo como `estudos-comparados.pages.dev`). O endereço oficial
`estudoscomparados.unb.br` continua mostrando o site antigo até a migração do conteúdo terminar.

> **Dica:** crie as contas com o **e-mail institucional do projeto**, não com o pessoal.
> Assim, quando a equipe mudar, ninguém perde o acesso.

---

## Passo 1. Criar a conta no Cloudflare (a hospedagem)

1. Abra **https://dash.cloudflare.com/sign-up** e crie a conta com o e-mail do projeto.
2. Confirme o e-mail que o Cloudflare enviar.
3. Não precisa cadastrar cartão nem domínio. Se ele oferecer um plano, escolha **Free**.

## Passo 2. Ligar o site ao Cloudflare

1. No menu da esquerda, clique em **Workers e Pages** (em inglês, *Workers & Pages*).
2. Clique em **Criar** (*Create*), escolha a aba **Pages** e depois **Importar um repositório Git**
   (*Import an existing Git repository*).
3. Clique em **Conectar GitHub**. Na janela do GitHub, escolha **Only select repositories**,
   marque `estudos-comparados-site` e clique em **Install & Authorize**.
4. De volta ao Cloudflare, selecione `estudos-comparados-site` e clique em **Começar a configuração**.
5. Preencha assim:
   - **Nome do projeto:** `estudos-comparados` (vira o endereço `estudos-comparados.pages.dev`)
   - **Branch de produção:** `main`
   - **Predefinição de framework:** `Astro`
   - **Comando de build:** `npm run build`
   - **Diretório de saída:** `dist`
6. Clique em **Salvar e implantar**. Em uns 2 minutos aparece o link do site. Pronto, está no ar!

Se aparecer um erro, copie a mensagem e mande no projeto. Quase sempre é a regra de dados avisando algo.

## Passo 3. Atualização diária dos números (e o botão "atualizar agora")

1. No Cloudflare, dentro do projeto `estudos-comparados`, vá em **Configurações** › **Builds** ›
   **Deploy hooks** e clique em **Adicionar**.
2. Nome: `atualizar-diariamente`. Branch: `main`. Clique em **Salvar** e **copie o link** que aparecer.
   (Esse link é como uma chave: não compartilhe.)
3. No GitHub, abra o repositório › **Settings** › **Secrets and variables** › **Actions** ›
   **New repository secret**.
4. Name: `CLOUDFLARE_DEPLOY_HOOK`. Secret: cole o link. Clique em **Add secret**.

A partir daí o site se atualiza sozinho todo dia às 6h (horário de Brasília).
Para atualizar na hora: no GitHub, aba **Actions** › **Atualizar site** › **Run workflow**.

Quando a aba pública da planilha de totais existir: no Google Sheets, **Arquivo › Compartilhar ›
Publicar na Web**, escolha **só a aba pública** e o formato **CSV**, e copie o link. No Cloudflare,
**Configurações › Variáveis e segredos › Adicionar**, nome `TOTAIS_CSV_URL`, valor: o link.
O site recusa a planilha se ela tiver qualquer coluna além das 4 permitidas.

## Passo 4. Ligar o painel de edição (Pages CMS)

1. Abra **https://app.pagescms.org** e clique em **Sign in with GitHub**.
2. Clique em **Install the GitHub app**, escolha **Only select repositories**, marque
   `estudos-comparados-site` e confirme.
3. Escolha o repositório e o branch `main`. O painel já aparece pronto, com Países, Histórias,
   Novidades e Biblioteca.
4. Para chamar alguém da equipe: no painel, **Settings** › **Collaborators**, digite o e-mail da
   pessoa e clique em **Invite**. A pessoa entra pelo link do e-mail, **sem precisar de conta no GitHub**.

Como a equipe edita: escolhe o item, preenche o formulário e clica em **Save**. Tudo nasce como
**rascunho**. Para publicar, a coordenação desmarca "Rascunho" e salva. O site atualiza em 1 ou 2 minutos.

---

## Mais tarde: quando o repositório for para a conta institucional

1. No GitHub: **Settings** › **Transfer ownership** e escolha a conta institucional.
2. No Cloudflare: **Configurações › Builds › Repositório Git › Gerenciar** e reconecte o repositório
   na conta nova. O endereço do site não muda.
3. No Pages CMS: instale o app do GitHub de novo na conta nova (passo 4.2). Os colaboradores
   precisarão ser convidados de novo.
4. O segredo `CLOUDFLARE_DEPLOY_HOOK` vai junto com o repositório; não precisa refazer.

## Mais tarde: apontar o domínio oficial

Só depois que o conteúdo do site antigo estiver migrado. No Cloudflare, **Domínios personalizados ›
Configurar domínio** e digitar `estudoscomparados.unb.br`. O Cloudflare mostra um registro (CNAME)
que a equipe de TI da UnB precisa cadastrar. A partir daí o site novo passa a aparecer no Google.
