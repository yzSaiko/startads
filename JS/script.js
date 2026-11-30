/* =====================================================================
   1. FUNÇÕES PARA SALVAR E LER COOKIES REAIS (document.cookie)
   Permitem gravar dados no navegador e conferir na aba Application.
   ===================================================================== */
function salvarCookie(nome, valor, dias) {
  const data = new Date();
  data.setTime(data.getTime() + (dias * 24 * 60 * 60 * 1000));
  const validade = "expires=" + data.toUTCString();
  document.cookie = nome + "=" + valor + "; " + validade + "; path=/; SameSite=Lax";
}

function lerCookie(nome) {
  const nomeBusca = nome + "=";
  const cookies = document.cookie.split(";");

  for (let i = 0; i < cookies.length; i++) {
    const item = cookies[i].trim();
    if (item.indexOf(nomeBusca) === 0) {
      return item.substring(nomeBusca.length);
    }
  }
  return "";
}

/* =====================================================================
   2. TEMA CLARO E ESCURO (LIGHT / DARK MODE)
   Troca o atributo data-theme na tag <html> e salva a escolha no cookie.
   ===================================================================== */
const paginaHtml = document.documentElement;
const btnTema = document.getElementById("btnTema");
const iconeTema = document.getElementById("iconeTema");
const textoTema = document.getElementById("textoTema");

function aplicarTema(tema) {
  paginaHtml.setAttribute("data-theme", tema);
  paginaHtml.setAttribute("data-bs-theme", tema);

  if (tema === "dark") {
    iconeTema.className = "bi bi-sun-fill text-warning";
    textoTema.textContent = "Claro";
  } else {
    iconeTema.className = "bi bi-moon-stars-fill";
    textoTema.textContent = "Escuro";
  }
}

// Ao abrir o site, verifica se o usuário já salvou o tema escuro no cookie
if (lerCookie("startads_tema") === "dark") {
  aplicarTema("dark");
} else {
  aplicarTema("light");
}

// Quando clicar no botão de tema, alterna entre claro e escuro
btnTema.addEventListener("click", function () {
  const temaAtual = paginaHtml.getAttribute("data-theme");

  if (temaAtual === "dark") {
    aplicarTema("light");
    salvarCookie("startads_tema", "light", 30);
  } else {
    aplicarTema("dark");
    salvarCookie("startads_tema", "dark", 30);
  }
});

/* =====================================================================
   3. BANNER DE AVISO DE COOKIES
   Aparece somente se o usuário ainda não escolheu aceitar/recusar.
   ===================================================================== */
const bannerCookies = document.getElementById("bannerCookies");
const btnAceitarCookies = document.getElementById("btnAceitarCookies");
const btnRecusarCookies = document.getElementById("btnRecusarCookies");
const btnGerenciarCookies = document.getElementById("btnGerenciarCookies");

if (lerCookie("startads_cookies") === "") {
  bannerCookies.classList.add("visivel");
}

btnAceitarCookies.addEventListener("click", function () {
  const temaAtual = paginaHtml.getAttribute("data-theme");
  salvarCookie("startads_cookies", "aceito", 30);
  salvarCookie("startads_tema", temaAtual, 30);
  bannerCookies.classList.remove("visivel");
});

btnRecusarCookies.addEventListener("click", function () {
  salvarCookie("startads_cookies", "essenciais", 30);
  bannerCookies.classList.remove("visivel");
});

// Botão no rodapé para reabrir o banner durante a apresentação
btnGerenciarCookies.addEventListener("click", function () {
  bannerCookies.classList.add("visivel");
});

/* =====================================================================
   4. LABORATÓRIO INTERATIVO POR MISSÕES (HTML -> CSS -> JS -> RESUMO)
   ===================================================================== */
let missaoAtual = 1;
let corEscolhida = "#4f46e5";
let nomeCorEscolhida = "Roxo Tech";
let totalCliques = 0;

// Elementos dos 4 passos (lado esquerdo)
const passos = [
  document.getElementById("passo1"),
  document.getElementById("passo2"),
  document.getElementById("passo3"),
  document.getElementById("passo4")
];

// Botões indicadores no topo do laboratório
const indicadores = [
  document.getElementById("indicadorPasso1"),
  document.getElementById("indicadorPasso2"),
  document.getElementById("indicadorPasso3"),
  document.getElementById("indicadorPasso4")
];

// Blocos de código (lado direito)
const blocoCodigo1 = document.getElementById("blocoCodigo1");
const blocoCodigo2 = document.getElementById("blocoCodigo2");
const blocoCodigo3 = document.getElementById("blocoCodigo3");

// Controles da Missão 1 (HTML)
const inputTitulo = document.getElementById("inputTitulo");
const inputSubtitulo = document.getElementById("inputSubtitulo");
const explicacaoPasso1 = document.getElementById("explicacaoPasso1");

// Controles da Missão 2 (CSS)
const botoesCor = document.querySelectorAll(".cor-opcao");
const inputBorda = document.getElementById("inputBorda");
const valorBorda = document.getElementById("valorBorda");
const explicacaoPasso2 = document.getElementById("explicacaoPasso2");

// Controles da Missão 3 (JS)
const inputNomeDev = document.getElementById("inputNomeDev");
const explicacaoPasso3 = document.getElementById("explicacaoPasso3");
const nomeResumoFinal = document.getElementById("nomeResumoFinal");

// Elementos da tela de resultado (Preview)
const previewTitulo = document.getElementById("previewTitulo");
const previewSubtitulo = document.getElementById("previewSubtitulo");
const previewBotao = document.getElementById("previewBotao");
const previewStatusJS = document.getElementById("previewStatusJS");

// Spans dentro do código gerado (usamos textContent por ser simples e seguro)
const codTitulo = document.getElementById("codTitulo");
const codSubtitulo = document.getElementById("codSubtitulo");
const codCor = document.getElementById("codCor");
const codBorda = document.getElementById("codBorda");
const codNome = document.getElementById("codNome");
const codCliques = document.getElementById("codCliques");

// Função que troca de uma missão para outra
function mostrarMissao(numero) {
  missaoAtual = numero;

  // Esconde todos os passos e mostra apenas o passo escolhido
  for (let i = 0; i < passos.length; i++) {
    passos[i].classList.add("d-none");
    indicadores[i].classList.remove("ativo");
  }
  passos[numero - 1].classList.remove("d-none");
  indicadores[numero - 1].classList.add("ativo");

  // Decide quais blocos de código aparecem na janela escura ao lado
  blocoCodigo1.classList.add("d-none");
  blocoCodigo2.classList.add("d-none");
  blocoCodigo3.classList.add("d-none");

  if (numero === 1) {
    blocoCodigo1.classList.remove("d-none");
    previewStatusJS.textContent = "Dica: você está na Missão 1 (HTML). Edite os textos ao lado!";
  } else if (numero === 2) {
    blocoCodigo2.classList.remove("d-none");
    previewStatusJS.textContent = "Dica: agora você está na Missão 2 (CSS). Teste cores e bordas!";
  } else if (numero === 3) {
    blocoCodigo3.classList.remove("d-none");
    atualizarMissaoJS();
  } else if (numero === 4) {
    // No resumo final, mostra os 3 códigos juntos (HTML + CSS + JS)
    blocoCodigo1.classList.remove("d-none");
    blocoCodigo2.classList.remove("d-none");
    blocoCodigo3.classList.remove("d-none");
    nomeResumoFinal.textContent = inputNomeDev.value.trim() || "Estudante";
    previewStatusJS.textContent = "Projeto completo! HTML + CSS + JavaScript trabalhando juntos.";
  }
}

// Atualiza o preview e a explicação da Missão 1 (HTML)
function atualizarMissaoHTML() {
  const titulo = inputTitulo.value.trim() || "Meu Primeiro Site";
  const subtitulo = inputSubtitulo.value.trim() || "Escreva um parágrafo aqui";

  previewTitulo.textContent = titulo;
  previewSubtitulo.textContent = subtitulo;
  codTitulo.textContent = titulo;
  codSubtitulo.textContent = subtitulo;

  explicacaoPasso1.innerHTML =
    "<strong>O que você acabou de fazer:</strong><br>" +
    "Você colocou texto dentro das tags <code>&lt;h1&gt;</code> (título) e <code>&lt;p&gt;</code> (parágrafo). " +
    "Note que toda tag abre assim <code>&lt;h1&gt;</code> e fecha com uma barra <code>&lt;/h1&gt;</code>. O HTML organiza esse conteúdo na tela!";
}

// Atualiza o preview e a explicação da Missão 2 (CSS)
function atualizarMissaoCSS() {
  const borda = inputBorda.value + "px";

  previewBotao.style.backgroundColor = corEscolhida;
  previewBotao.style.borderRadius = borda;

  valorBorda.textContent = borda;
  codCor.textContent = corEscolhida;
  codBorda.textContent = borda;

  explicacaoPasso2.innerHTML =
    "<strong>O que você acabou de fazer:</strong><br>" +
    "Você usou CSS no seletor <code>button</code>! A propriedade <code>background-color</code> pintou o botão de <strong>" +
    nomeCorEscolhida + " (" + corEscolhida + ")</strong> e <code>border-radius</code> deixou os cantos com <strong>" +
    borda + "</strong>. Sem mudar uma letra do HTML, o visual mudou completamente!";
}

// Atualiza o preview e a explicação da Missão 3 (JavaScript)
function atualizarMissaoJS() {
  const nome = inputNomeDev.value.trim() || "Estudante";

  codNome.textContent = nome;
  codCliques.textContent = totalCliques;

  if (totalCliques === 0) {
    previewStatusJS.textContent = "Cliques: 0 de 3. Clique no botão colorido acima!";
    explicacaoPasso3.innerHTML =
      "<strong>Como o JavaScript está agindo:</strong><br>" +
      "A variável <code>nome</code> guardou <strong>\"" + nome + "\"</strong> e <code>cliques</code> começa em <strong>0</strong>. " +
      "Agora clique no botão ao lado para disparar o evento de clique!";
  } else if (totalCliques < 3) {
    previewStatusJS.textContent = "Cliques: " + totalCliques + " de 3. Continue clicando!";
    explicacaoPasso3.innerHTML =
      "<strong>Boa! O JS detectou seu clique:</strong><br>" +
      "Cada clique soma +1 na variável <code>cliques</code> (agora vale <strong>" + totalCliques + "</strong>). " +
      "O computador testou <code>if (cliques >= 3)</code> e viu que ainda falta pouco!";
  } else {
    previewStatusJS.textContent = "Mandou bem, " + nome + "! Você atingiu " + totalCliques + " cliques!";
    explicacaoPasso3.innerHTML =
      "<strong>Missão cumprida com lógica!</strong><br>" +
      "A condição <code>if (cliques >= 3)</code> virou verdadeira! Então o JavaScript juntou o texto com a variável <code>nome</code> e exibiu a mensagem personalizada automaticamente.";
  }
}

// Eventos da Missão 1 (HTML)
inputTitulo.addEventListener("input", atualizarMissaoHTML);
inputSubtitulo.addEventListener("input", atualizarMissaoHTML);

// Eventos da Missão 2 (CSS)
botoesCor.forEach(function (botao) {
  botao.addEventListener("click", function () {
    botoesCor.forEach(function (b) { b.classList.remove("ativa"); });
    botao.classList.add("ativa");
    corEscolhida = botao.getAttribute("data-cor");
    nomeCorEscolhida = botao.getAttribute("data-nome");
    atualizarMissaoCSS();
  });
});

inputBorda.addEventListener("input", atualizarMissaoCSS);

// Eventos da Missão 3 (JS)
inputNomeDev.addEventListener("input", atualizarMissaoJS);

previewBotao.addEventListener("click", function () {
  if (missaoAtual === 1 || missaoAtual === 2) {
    previewStatusJS.textContent = "Este botão ainda não tem ação! Avance até a Missão 3 (JavaScript) para dar vida a ele.";
  } else {
    totalCliques = totalCliques + 1;
    atualizarMissaoJS();
  }
});

// Botões de avançar, voltar e reiniciar missões
document.getElementById("btnIrPasso2").addEventListener("click", function () { mostrarMissao(2); });
document.getElementById("btnVoltarPasso1").addEventListener("click", function () { mostrarMissao(1); });
document.getElementById("btnIrPasso3").addEventListener("click", function () { mostrarMissao(3); });
document.getElementById("btnVoltarPasso2").addEventListener("click", function () { mostrarMissao(2); });
document.getElementById("btnFinalizarLab").addEventListener("click", function () { mostrarMissao(4); });

document.getElementById("btnReiniciarLab").addEventListener("click", function () {
  inputTitulo.value = "Olá, Mundo! Meu primeiro site";
  inputSubtitulo.value = "Estou aprendendo ADS na prática!";
  inputBorda.value = 12;
  inputNomeDev.value = "Estudante";
  corEscolhida = "#4f46e5";
  nomeCorEscolhida = "Roxo Tech";
  totalCliques = 0;

  botoesCor.forEach(function (b, indice) {
    b.classList.toggle("ativa", indice === 0);
  });

  atualizarMissaoHTML();
  atualizarMissaoCSS();
  atualizarMissaoJS();
  mostrarMissao(1);
});

// Permite clicar direto nos botões 1, 2, 3, 4 no topo do laboratório
indicadores.forEach(function (botao, indice) {
  botao.addEventListener("click", function () {
    mostrarMissao(indice + 1);
  });
});

// Inicia o laboratório com os valores padrão
atualizarMissaoHTML();
atualizarMissaoCSS();
atualizarMissaoJS();
mostrarMissao(1);

/* =====================================================================
   5. VALIDAÇÃO DO FORMULÁRIO DE INSCRIÇÃO
   Verifica os campos obrigatórios antes de mostrar a confirmação.
   ===================================================================== */
const formInscricao = document.getElementById("formInscricao");
const mensagemSucesso = document.getElementById("mensagemSucesso");
const nomeConfirmado = document.getElementById("nomeConfirmado");
const btnNovaInscricao = document.getElementById("btnNovaInscricao");

formInscricao.addEventListener("submit", function (evento) {
  evento.preventDefault(); // Impede a página de recarregar

  const campoNome = document.getElementById("nome");
  const campoContato = document.getElementById("contato");
  const campoExperiencia = document.getElementById("experiencia");

  let valido = true;

  if (campoNome.value.trim().length < 3) {
    campoNome.classList.add("is-invalid");
    valido = false;
  } else {
    campoNome.classList.remove("is-invalid");
    campoNome.classList.add("is-valid");
  }

  if (campoContato.value.trim().length < 6) {
    campoContato.classList.add("is-invalid");
    valido = false;
  } else {
    campoContato.classList.remove("is-invalid");
    campoContato.classList.add("is-valid");
  }

  if (campoExperiencia.value === "") {
    campoExperiencia.classList.add("is-invalid");
    valido = false;
  } else {
    campoExperiencia.classList.remove("is-invalid");
    campoExperiencia.classList.add("is-valid");
  }

  if (valido) {
    nomeConfirmado.textContent = campoNome.value.trim().split(" ")[0];
    formInscricao.classList.add("d-none");
    mensagemSucesso.classList.remove("d-none");
  }
});

btnNovaInscricao.addEventListener("click", function () {
  formInscricao.reset();
  formInscricao.querySelectorAll(".is-valid, .is-invalid").forEach(function (campo) {
    campo.classList.remove("is-valid", "is-invalid");
  });
  mensagemSucesso.classList.add("d-none");
  formInscricao.classList.remove("d-none");
});

/* =====================================================================
   6. FECHAR MENU MOBILE AO CLICAR EM UM LINK
   ===================================================================== */
const linksMenu = document.querySelectorAll("#menuPrincipal .nav-link");
const menuMobile = document.getElementById("menuPrincipal");

linksMenu.forEach(function (link) {
  link.addEventListener("click", function () {
    if (menuMobile.classList.contains("show")) {
      const collapse = bootstrap.Collapse.getOrCreateInstance(menuMobile);
      collapse.hide();
    }
  });
});

/* =====================================================================
   7. INICIALIZAÇÃO DO AOS (ANIMATE ON SCROLL - OBRIGATÓRIO)
   ===================================================================== */
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 750,
    once: true,
    offset: 50
  });
}