"use strict";

/* 1) Alternância de tema claro/escuro (com memória no navegador) */
(function () {
  var root = document.documentElement;
  var button = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (button) {
      button.textContent = theme === "dark" ? "Tema claro" : "Tema escuro";
      button.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* ignora */ }
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));

  if (button) {
    button.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) { /* ignora */ }
    });
  }
})();

/* 2) Ano atual no rodapé */
(function () {
  var year = document.getElementById("year");
  if (year) { year.textContent = new Date().getFullYear(); }
})();

/* 3) Filtro de projetos por categoria */
(function () {
  var buttons = document.querySelectorAll("[data-filter]");
  var cards = document.querySelectorAll("[data-category]");
  if (!buttons.length) { return; }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      cards.forEach(function (card) {
        var show = filter === "todos" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });
})();

/* 4) Validação do formulário de contato */
(function () {
  var form = document.getElementById("contact-form");
  if (!form) { return; }

  var feedback = document.getElementById("form-feedback");

  function setError(id, message) {
    document.getElementById(id + "-error").textContent = message;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = form.elements["nome"].value.trim();
    var email = form.elements["email"].value.trim();
    var message = form.elements["mensagem"].value.trim();
    var valid = true;

    setError("nome", ""); setError("email", ""); setError("mensagem", "");
    feedback.textContent = "";

    if (name.length < 2) { setError("nome", "Informe seu nome."); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("email", "Informe um e-mail válido."); valid = false; }
    if (message.length < 10) { setError("mensagem", "Escreva pelo menos 10 caracteres."); valid = false; }

    if (valid) {
      feedback.textContent = "Obrigado, " + name + "! Sua mensagem foi validada com sucesso.";
      form.reset();
    }
  });
})();
