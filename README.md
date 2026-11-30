# StartADS: Mini-Hackathon Estudantil — Documentação do Projeto

## Acesse o site pelo celular

<img src="qrcode.png" alt="QR Code para acessar o StartADS" width="220">

## 1. Visão Geral

O **StartADS** é uma Landing Page interativa e educativa desenvolvida como projeto final de desenvolvimento web, com foco em apresentar o universo da programação e o curso superior de **Análise e Desenvolvimento de Sistemas (ADS)** para estudantes do Ensino Médio da rede **Seduc**.

### Contexto e Objetivo
* **Público-alvo:** Alunos do Ensino Médio que nunca programaram e não conhecem o curso de ADS.
* **Formato do evento:** Mini-Hackathon prático com duração de **2 horas**.
* **Proposta pedagógica:** Ensinar na própria página, de forma visual e passo a passo, como **HTML**, **CSS** e **JavaScript** funcionam juntos, despertando o interesse dos visitantes pela área de tecnologia sem precisar instalar nenhum programa.

### Cronograma da Disciplina
* **23/11/2026 a 30/11/2026:** Definição do tema, elaboração do wireframe, desenvolvimento do site e publicação no GitHub Pages.
* **02/12/2026:** Disponibilização do site publicado para navegação prática dos estudantes da Seduc.
* **03/12/2026:** Apresentação técnica explicando a arquitetura, os recursos utilizados, o funcionamento de cada seção e o papel da Inteligência Artificial no processo.

---

## 2. Estrutura de Arquivos

O projeto foi organizado de forma modular em três arquivos separados na pasta raiz, seguindo a boa prática de separação de responsabilidades (estrutura, estilo e comportamento):

```text
startads/
├── index.html   # Estrutura semântica, textos, seções e importação de CDNs
├── style.css    # Estilização visual, variáveis de cores e Tema Claro/Escuro
├── script.js    # Interatividade, missões do laboratório, formulário, cookies e AOS
└── README.md    # Documentação técnica e guia do projeto
```

* **`index.html`:** Contém todas as marcações HTML5 da Landing Page, o layout responsivo com classes do Bootstrap 5 e os atributos `data-aos` para animações.
* **`style.css`:** Define a identidade visual, tipografia, cartões, janela simulada de código e as variáveis CSS que permitem alternar o tema da página inteira dinamicamente.
* **`script.js`:** Controla a troca de tema, a gravação e leitura de cookies reais, a progressão das 4 etapas do laboratório interativo, a validação do formulário de inscrição e a inicialização da biblioteca AOS.

---

## 3. Tecnologias e Recursos Utilizados

| Recurso / Tecnologia | Tipo | Função no Projeto |
| :--- | :--- | :--- |
| **HTML5 Semântico** | Linguagem de marcação | Estruturação acessível da página usando `<header>`, `<main>`, `<section>`, `<article>`, `<footer>` e `<aside>`. |
| **CSS3 (com Variáveis)** | Folha de estilos | Aparência moderna, rolagem suave (`scroll-behavior: smooth`) e troca de cores entre Modo Claro e Modo Escuro. |
| **JavaScript (ES6)** | Linguagem de programação | Manipulação do DOM, eventos de clique/digitação, lógica condicional (`if/else`), validação de formulário e gerenciamento de cookies. |
| **Bootstrap 5 (CDN)** | Framework Front-end | Sistema de grid responsivo (*mobile-first*), barra de navegação adaptável (*menu hamburger*) e componentes de formulário. |
| **Bootstrap Icons (CDN)** | Biblioteca de ícones | Ícones vetoriais leves, eliminando a necessidade de imagens pesadas e melhorando o tempo de carregamento. |
| **AOS — Animate On Scroll (CDN)** | Biblioteca de animações | Animações de entrada disparadas conforme a rolagem da página (`fade-up`, `fade-left`, `fade-right`, `zoom-in`). |
| **Google Fonts (CDN)** | Tipografia | Uso das fontes *Plus Jakarta Sans* (leitura fluida) e *JetBrains Mono* (blocos de código). |
| **Cookies (`document.cookie`)** | Armazenamento no navegador | Persistência real do consentimento do usuário e da preferência de tema por 30 dias. |

---

## 4. Arquitetura e Seções da Landing Page

A página foi dividida em **8 blocos principais**, conectados por links âncora no menu superior:

1. **Cabeçalho (`<header>` / Navbar):**
   * Fixo no topo da tela (`fixed-top`) com efeito de transparência suave.
   * Possui logo do evento, links de navegação com rolagem suave, botão de alternância de **Tema Claro/Escuro** e menu responsivo (*hamburger*) que recolhe automaticamente após o clique em dispositivos móveis.
2. **Hero Section (`#inicio`):**
   * Capa de impacto convidando alunos sem experiência a escreverem sua primeira linha de código em 2 horas.
   * Contém dois botões de Chamada para Ação (CTAs): ir direto para as missões práticas ou garantir vaga na inscrição.
   * Apresenta uma janela visual simulando um editor de código com saída de terminal.
3. **Cronograma Express (`#cronograma`):**
   * Organizado em 3 cards responsivos que dividem o evento de 2 horas em etapas objetivas:
     * **30 minutos:** Lógica sem mistério.
     * **1 hora:** Mão na massa com mentores de ADS.
     * **30 minutos:** Demonstração e papo aberto sobre carreira.
4. **Laboratório Interativo por Missões (`#laboratorio`):**
   * Recurso central do site, dividido em **4 etapas progressivas** com preview ao vivo, código gerado em tempo real e caixas de explicação didática:
     * **Missão 1 — HTML (Estrutura):** O visitante altera os textos das tags `<h1>` e `<p>` e lê o que é HTML e o que são tags de abertura/fechamento.
     * **Missão 2 — CSS (Estilo):** O visitante escolhe a cor (`background-color`) e o arredondamento (`border-radius`) do botão, entendendo como o CSS altera o visual sem mudar o HTML.
     * **Missão 3 — JavaScript (Ação):** O visitante define seu nome na variável `let nome` e clica 3 vezes no botão para acionar a estrutura condicional `if (cliques >= 3)`.
     * **Etapa 4 — Resumo Final:** Exibe simultaneamente os blocos de HTML, CSS e JavaScript criados pelo aluno, consolidando como as três tecnologias trabalham juntas.
5. **Vitrine "O que é ADS?" (`#sobre-ads`):**
   * Explica o curso de Análise e Desenvolvimento de Sistemas em linguagem acessível para jovens, destacando 4 pilares: Sites & Apps, Bancos de Dados, Lógica & Tecnologia e Carreira em Alta.
6. **Formulário de Inscrição (`#inscricao`):**
   * Captura de leads com campos simples (Nome completo, E-mail/WhatsApp, Nível de experiência e Escola/Série opcional).
   * Validação no lado do cliente sem recarregar a página, com retorno visual de erro ou confirmação personalizada.
7. **Rodapé (`<footer>`):**
   * Resumo do projeto, links rápidos de navegação, créditos das tecnologias utilizadas e botão **Gerenciar Cookies** para reabrir o banner de preferências a qualquer momento.
8. **Banner de Aviso de Cookies (`<aside>`):**
   * Banner fixo na parte inferior da tela que permite aceitar todos os cookies ou manter apenas os essenciais, gravando a escolha real no navegador.

---

## 5. Funcionamento Técnico (Resumo para Explicação)

### 5.1. Sistema de Tema Claro e Escuro
* No arquivo `style.css`, as cores do site são definidas em dois blocos de variáveis CSS: `[data-theme="light"]` e `[data-theme="dark"]`.
* Quando o usuário clica no botão `#btnTema`, o `script.js` altera os atributos `data-theme` e `data-bs-theme` da tag `<html>` e salva a preferência em um cookie.

### 5.2. Gerenciamento de Cookies Reais
O projeto utiliza duas funções próprias em `script.js` baseadas na API nativa `document.cookie`:
* `salvarCookie(nome, valor, dias)`: cria o cookie com data de expiração em UTC, `path=/` e `SameSite=Lax`.
* `lerCookie(nome)`: lê a string de cookies do navegador e recupera o valor salvo.

**Cookies criados pela aplicação:**
* `startads_cookies`: registra se o usuário clicou em `"aceito"` ou `"essenciais"`.
* `startads_tema`: armazena `"light"` ou `"dark"` para manter o tema escolhido ao recarregar a página.

### 5.3. Troca de Etapas no Laboratório
A função `mostrarMissao(numero)` controla a visibilidade das 4 etapas utilizando a classe utilitária `d-none` do Bootstrap:
* Esconde todas as etapas (`classList.add("d-none")`) e exibe apenas a missão ativa (`classList.remove("d-none")`).
* Atualiza os blocos de código exibidos na janela escura e usa `textContent` nos textos digitados pelo aluno para evitar interpretações indesejadas de HTML na tela.

### 5.4. Validação do Formulário
No evento `submit` do formulário `#formInscricao`:
* `evento.preventDefault()` impede o recarregamento padrão do navegador.
* O script verifica se o nome tem ao menos 3 caracteres, o contato ao menos 6 e se um nível de experiência foi selecionado.
* Aplica as classes `.is-invalid` ou `.is-valid` do Bootstrap e, se estiver tudo correto, oculta o formulário e exibe o bloco `#mensagemSucesso` com o primeiro nome do participante.

### 5.5. Animações AOS
Ao final do `script.js`, a biblioteca é inicializada com:
```javascript
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 750,
    once: true,
    offset: 50
  });
}
```
A verificação `typeof AOS !== "undefined"` garante que o restante do JavaScript continue funcionando sem erros no Console caso o usuário esteja sem conexão com a CDN.

---

## 6. Uso de Inteligência Artificial no Projeto

Em conformidade com as diretrizes do projeto, a Inteligência Artificial foi utilizada como **ferramenta de apoio ao desenvolvimento**, mantendo o autor no controle das decisões técnicas e pedagógicas:

* **Papel do autor:** Definição do tema (*StartADS*), adaptação da proposta para alunos iniciantes da Seduc em um evento de 2 horas, decisão de separar o código em 3 arquivos (`index.html`, `style.css` e `script.js`), melhoria do laboratório para funcionar em missões progressivas com explicações didáticas, execução de testes locais no VS Code/Live Server e correção do carregamento dos arquivos.
* **Onde a IA atuou:** Apoio na estruturação inicial do HTML com Bootstrap 5, na organização das variáveis CSS para o tema claro/escuro, na escrita comentada da lógica das missões em JavaScript e na revisão desta documentação.
* **Por que foi utilizada:** Para agilizar a codificação de estruturas repetitivas e permitir maior foco no aprendizado, na clareza didática do conteúdo e nas validações de qualidade do site.

---

## 7. Como Executar e Publicar

### 7.1. Execução Local (VS Code + Live Server)
1. Coloque `index.html`, `style.css` e `script.js` na mesma pasta.
2. Abra a pasta no **Visual Studio Code**.
3. Instale a extensão **Live Server**.
4. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.

> **Nota técnica:** Evite testar abrindo o arquivo diretamente pelo explorador (`file://`), pois os navegadores costumam restringir a gravação de `document.cookie` fora de um servidor HTTP/HTTPS. Use sempre o Live Server (`127.0.0.1:5500`) ou o link do GitHub Pages.

### 7.2. Publicação no GitHub Pages
1. Crie um repositório público no GitHub (ex.: `startads-hackathon`).
2. Faça o upload dos arquivos `index.html`, `style.css`, `script.js` e `README.md` na branch `main`.
3. Acesse **Settings > Pages** no repositório.
4. Em **Source**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
5. Aguarde cerca de 1 minuto e acesse o link gerado (`https://seu-usuario.github.io/startads-hackathon/`).

---

## 8. Checklist de Testes e Validações (Chrome DevTools)

Antes da apresentação, valide os 6 critérios técnicos utilizando o **Chrome DevTools (`F12`)**:

- [X] **1. Responsividade (`Ctrl + Shift + M`):** Testar em resoluções de celular (iPhone/Pixel), tablet (iPad) e desktop, verificando o menu *hamburger* e a ausência de barra de rolagem horizontal.
- [X] **2. Visual e CSS (Aba `Elements`):** Inspecionar a tag `<html>` ao clicar no botão de tema e confirmar a mudança de `data-theme="light"` para `data-theme="dark"`.
- [X] **3. Erros de Scripts (Aba `Console`):** Recarregar a página (`F5`) e confirmar ausência de mensagens de erro em vermelho.
- [ ] **4. Carregamento e Requisições (Aba `Network`):** Marcar *Disable cache*, recarregar (`F5`) e verificar status `200` para `index.html`, `style.css`, `script.js` e CDNs (Bootstrap, Icons, AOS e Google Fonts).
- [X] **5. Desempenho, Acessibilidade e SEO (Aba `Lighthouse`):** Executar auditoria em modo *Mobile* e *Desktop* para validar boas práticas e contraste.
- [X] **6. Cookies (Aba `Application > Storage > Cookies`):** Aceitar os cookies, alternar o tema e confirmar a presença dos registros `startads_cookies` e `startads_tema` com seus respectivos valores.

---

## 9. Glossário Rápido

* **Landing Page:** Site de página única desenhado com um objetivo claro (neste caso, ensinar o básico de código e convidar para o evento).
* **HTML e Tags:** Linguagem que cria a estrutura da página por meio de etiquetas entre `< >` (como `<h1>` para título e `<p>` para parágrafo).
* **CSS e Variáveis:** Linguagem que define o visual; variáveis CSS guardam valores reutilizáveis (como cores) para facilitar o Tema Claro/Escuro.
* **JavaScript e DOM:** Linguagem que traz interatividade; o DOM é a ponte que permite ao JS ler e alterar elementos do HTML ao vivo.
* **CDN (Content Delivery Network):** Servidor externo usado para carregar bibliotecas prontas (Bootstrap, AOS e ícones) diretamente por link.
* **Design Mobile-First:** Estratégia de construir o layout pensando primeiro em telas pequenas de celular e adaptando para telas maiores.
* **Cookie:** Pequeno arquivo de texto salvo no navegador para lembrar escolhas do visitante entre uma visita e outra.