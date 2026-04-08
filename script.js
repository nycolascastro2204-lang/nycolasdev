function calcularOrcamento() {
  const tipoProjeto = Number(document.getElementById("tipoProjeto").value);
  const paginas = Number(document.getElementById("paginas").value);
  const integracoes = Number(document.getElementById("integracoes").value);
  const design = Number(document.getElementById("design").value);
  const prazo = Number(document.getElementById("prazo").value);

  let total = tipoProjeto + paginas + integracoes + design;
  total = total * prazo;

  const valorFinal = Math.round(total);

  document.getElementById("resultado").textContent =
    valorFinal.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

  const mensagem = `Olá, vi a calculadora do site e meu orçamento estimado foi de ${valorFinal.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })}. Quero falar sobre meu projeto.`;

  const link = `https://wa.me/5531994939905?text=${encodeURIComponent(mensagem)}`;
  document.getElementById("whatsappLink").href = link;
}

function enviarBriefingWhatsApp() {
  const nomeCliente = document.getElementById("nomeCliente").value.trim();
  const nomeNegocio = document.getElementById("nomeNegocio").value.trim();
  const segmento = document.getElementById("segmento").value.trim();
  const tipoBriefing = document.getElementById("tipoBriefing").value;
  const objetivo = document.getElementById("objetivo").value.trim();
  const referencias = document.getElementById("referencias").value.trim();
  const valorEstimado = document.getElementById("resultado").textContent.trim();

  const mensagem = `Olá! Quero solicitar um projeto.%0A%0A` +
    `Nome: ${nomeCliente || "-"}%0A` +
    `Negócio: ${nomeNegocio || "-"}%0A` +
    `Segmento: ${segmento || "-"}%0A` +
    `Tipo de projeto: ${tipoBriefing || "-"}%0A` +
    `Objetivo: ${objetivo || "-"}%0A` +
    `Referências: ${referencias || "-"}%0A` +
    `Estimativa vista no site: ${valorEstimado || "-"}`;

  window.open(`https://wa.me/5531994939905?text=${mensagem}`, "_blank");
}

const elementosAnimados = document.querySelectorAll(".animar");

function mostrarElementosAoRolar() {
  const alturaTela = window.innerHeight;

  elementosAnimados.forEach((elemento) => {
    const topoElemento = elemento.getBoundingClientRect().top;

    if (topoElemento < alturaTela - 80) {
      elemento.classList.add("mostrar");
    }
  });
}

const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

function aplicarTema(tema) {
  if (tema === "dark") {
    body.classList.add("dark");
    themeIcon.className = "fa-solid fa-sun";
  } else {
    body.classList.remove("dark");
    themeIcon.className = "fa-solid fa-moon";
  }
}

themeToggle.addEventListener("click", () => {
  const temaAtual = body.classList.contains("dark") ? "dark" : "light";
  const novoTema = temaAtual === "dark" ? "light" : "dark";

  aplicarTema(novoTema);
  localStorage.setItem("theme", novoTema);
});

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");
const menuIcon = menuToggle.querySelector("i");
const menuLinks = menu.querySelectorAll("a");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("ativo");
  menuIcon.className = menu.classList.contains("ativo")
    ? "fa-solid fa-xmark"
    : "fa-solid fa-bars";
});

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("ativo");
    menuIcon.className = "fa-solid fa-bars";
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioCards = document.querySelectorAll(".portfolio-visual-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    portfolioCards.forEach((card) => {
      const category = card.dataset.category;
      card.style.display = filter === "all" || category === filter ? "block" : "none";
    });
  });
});

const modal = document.getElementById("portfolioModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");
const openModalButtons = document.querySelectorAll(".open-modal");

openModalButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.title;
    modalText.textContent = button.dataset.text;
    modal.classList.add("ativo");
  });
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("ativo");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("ativo");
  }
});

window.addEventListener("scroll", mostrarElementosAoRolar);

window.addEventListener("load", () => {
  const temaSalvo = localStorage.getItem("theme") || "light";
  aplicarTema(temaSalvo);
  mostrarElementosAoRolar();
  calcularOrcamento();
});