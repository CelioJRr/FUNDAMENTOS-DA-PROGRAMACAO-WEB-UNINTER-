// Menu responsivo
const botaoMenu = document.getElementById("botao-menu");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", function () {
  menu.classList.toggle("ativo");
});

// Fecha o menu ao clicar em um link
const linksMenu = document.querySelectorAll(".menu a");

linksMenu.forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("ativo");
  });
});

// Formulário
const formulario = document.getElementById("formulario-contato");
const nome = document.getElementById("nome");
const email = document.getElementById("email");
const mensagem = document.getElementById("mensagem");

const erroNome = document.getElementById("erro-nome");
const erroEmail = document.getElementById("erro-email");
const erroMensagem = document.getElementById("erro-mensagem");
const mensagemRetorno = document.getElementById("mensagem-retorno");

// Validação simples de e-mail
function validarEmail(valorEmail) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(valorEmail);
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  // Limpa mensagens antigas
  erroNome.textContent = "";
  erroEmail.textContent = "";
  erroMensagem.textContent = "";
  mensagemRetorno.textContent = "";

  let estaValido = true;

  // Nome
  if (nome.value.trim() === "") {
    erroNome.textContent = "Informe seu nome.";
    estaValido = false;
  }

  // E-mail
  if (email.value.trim() === "") {
    erroEmail.textContent = "Informe seu e-mail.";
    estaValido = false;
  } else if (!validarEmail(email.value.trim())) {
    erroEmail.textContent = "Digite um e-mail válido.";
    estaValido = false;
  }

  // Mensagem
  if (mensagem.value.trim() === "") {
    erroMensagem.textContent = "Digite sua mensagem.";
    estaValido = false;
  } else if (mensagem.value.trim().length < 10) {
    erroMensagem.textContent = "A mensagem precisa ter pelo menos 10 caracteres.";
    estaValido = false;
  }

  // Simulação de envio
  if (estaValido) {
    mensagemRetorno.textContent = "Mensagem enviada com sucesso! (simulação)";
    formulario.reset();
  }
});