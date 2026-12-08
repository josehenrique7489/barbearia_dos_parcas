// CONFIGURAÇÃO: informe o WhatsApp da barbearia com DDI + DDD + número.
// Exemplo: 5561999999999 (não use espaços, parênteses ou traços).
const WHATSAPP_NUMBER = "SEU_NUMERO_AQUI";
const WHATSAPP_MESSAGE = "Olá! Gostaria de saber mais sobre os serviços da Barbearia dos Parças.";

document.getElementById("anoAtual").textContent = new Date().getFullYear();

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    if (!/^\\d{12,13}$/.test(WHATSAPP_NUMBER)) {
      alert("Configure o número do WhatsApp no arquivo js/script.js antes de usar este botão.");
      return;
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
});

// Fecha o menu mobile após clicar em um link de navegação.
document.querySelectorAll("#menuPrincipal .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("menuPrincipal");
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
