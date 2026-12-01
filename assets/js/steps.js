document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.16 });
    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("visible"));
  }

  const proposal = document.getElementById("proposta");
  const proposalTrigger = document.querySelector('a[href="#proposta"]');

  if (proposal && proposalTrigger) {
    proposal.hidden = true;
    proposalTrigger.setAttribute("aria-controls", "proposta");
    proposalTrigger.setAttribute("aria-expanded", "false");

    proposalTrigger.addEventListener("click", (event) => {
      event.preventDefault();
      const willOpen = proposal.hidden;
      proposal.hidden = !willOpen;
      proposalTrigger.setAttribute("aria-expanded", String(willOpen));
      proposalTrigger.textContent = willOpen ? "Fechar formulário" : "Solicitar proposta";

      if (willOpen) {
        proposal.scrollIntoView({ behavior: "smooth", block: "start" });
        window.setTimeout(() => proposal.querySelector("input")?.focus(), 450);
      }
    });
  }

  const profiles = {
    ines: { name: "Inês Ribeiro", role: "Psicóloga", audience: "Informação a confirmar", format: "Presencial e online — a confirmar", areas: "Áreas de interesse e intervenção a completar." },
    joana: { name: "Joana Alcaide", role: "Psicóloga", audience: "Informação a confirmar", format: "Presencial e online — a confirmar", areas: "Áreas de interesse e intervenção a completar." }
  };
  const panel = document.getElementById("profilePanel");
  const fields = { name: document.getElementById("profileName"), role: document.getElementById("profileRole"), audience: document.getElementById("profileAudience"), format: document.getElementById("profileFormat"), areas: document.getElementById("profileAreas") };
  const close = () => { panel.classList.remove("is-open"); panel.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
  document.querySelectorAll("[data-profile]").forEach((button) => button.addEventListener("click", () => {
    const profile = profiles[button.dataset.profile];
    Object.keys(fields).forEach((key) => { fields[key].textContent = profile[key]; });
    panel.classList.add("is-open"); panel.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    panel.querySelector(".profile-close").focus();
  }));
  document.querySelectorAll("[data-close-profile]").forEach((button) => button.addEventListener("click", close));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && panel.classList.contains("is-open")) close(); });

  const serviceDescriptions = {
    "Psiquiatria": "Consulta de especialidade médica dedicada à avaliação, diagnóstico, prevenção e tratamento das patologias da saúde mental e do comportamento. Através de uma abordagem clínica fundamentada, visa o restabelecimento do equilíbrio neurobiológico e a estabilização da pessoa.",
    "Psicologia": "Espaço de consulta e intervenção psicoterapêutica dedicado a ajudar a compreender pensamentos, gerir emoções e superar desafios pessoais. Através de estratégias científicas e de um acompanhamento seguro, apoia o desenvolvimento pessoal e o bem-estar emocional em todas as fases da vida.",
    "Terapia da Fala": "Consulta focada na prevenção, avaliação e reabilitação de alterações na comunicação, linguagem oral ou escrita, fala e voz. Apoia também, de forma especializada, as dificuldades associadas à mastigação e deglutição, promovendo a autonomia e a autoconfiança de crianças e adultos.",
    "Terapia Ocupacional": "Especialidade direcionada para ajudar pessoas com dificuldades físicas, sensoriais ou cognitivas a realizar as suas atividades diárias. O objetivo é desenvolver competências funcionais e adaptar o ambiente para que cada pessoa alcance a máxima independência e autonomia no seu dia a dia."
  };
  const servicePanel = document.createElement("aside");
  servicePanel.className = "profile-panel service-panel";
  servicePanel.setAttribute("aria-hidden", "true");
  servicePanel.innerHTML = '<div class="backdrop" data-close-service></div><section class="profile-dialog" role="dialog" aria-modal="true" aria-labelledby="serviceName"><button class="profile-close" data-close-service aria-label="Fechar serviço">×</button><p class="eyebrow">Serviços STEPS</p><h2 id="serviceName"></h2><p class="service-full-text"></p><a class="btn solid service-appointment" href="#marcacao">Marcar consulta</a></section>';
  document.body.append(servicePanel);
  const closeService = () => { servicePanel.classList.remove("is-open"); servicePanel.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
  servicePanel.querySelectorAll("[data-close-service]").forEach((button) => button.addEventListener("click", closeService));
  servicePanel.querySelector(".service-appointment").addEventListener("click", closeService);
  document.querySelectorAll(".service-grid article").forEach((card) => {
    const title = card.querySelector("h3").textContent.trim();
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-label", `Ver detalhes sobre ${title}`);
    const openService = () => {
      servicePanel.querySelector("#serviceName").textContent = title;
      servicePanel.querySelector(".service-full-text").textContent = serviceDescriptions[title];
      servicePanel.classList.add("is-open"); servicePanel.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
      servicePanel.querySelector(".profile-close").focus();
    };
    card.addEventListener("click", openService);
    card.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openService(); } });
  });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && servicePanel.classList.contains("is-open")) closeService(); });

  const valueDetails = {
    "Missão": "A nossa missão é prestar cuidados de saúde especializados e integrados nas áreas da Saúde Mental e do Desenvolvimento Humano. Através de equipas multidisciplinares qualificadas, atuamos na prevenção, diagnóstico e reabilitação, garantindo tratamentos baseados na evidência científica para melhorar a funcionalidade e o bem-estar de quem nos procura.",
    "Visão": "Pretendemos consolidar a clínica como uma unidade de saúde de referência, reconhecida pela excelência técnica dos seus profissionais e pelo rigor das suas intervenções. Ambicionamos ser a escolha de confiança de clientes e parceiros institucionais na prestação de cuidados especializados em Saúde Mental e Desenvolvimento.",
    "Valores": "<ul><li><strong>Rigor e evidência científica</strong>Atuação pautada pela competência técnica, atualização contínua e aplicação de práticas baseadas na evidência científica.</li><li><strong>Abordagem integrada</strong>Cooperação e articulação permanente entre as diferentes especialidades para garantir uma resposta abrangente e eficaz.</li><li><strong>Intervenção individualizada e personalizada</strong>Adequação de cada intervenção e plano clínico a cada indivíduo, assegurando cuidados de saúde diferenciados e direcionados às necessidades específicas do cliente.</li><li><strong>Ética e Segurança Clínica</strong>Compromisso com a transparência, integridade, sigilo profissional e cumprimento das diretrizes das respetivas Ordens Profissionais e da Entidade Reguladora da Saúde.</li></ul>"
  };
  const valuesPanel = document.createElement("aside");
  valuesPanel.className = "profile-panel values-panel";
  valuesPanel.setAttribute("aria-hidden", "true");
  valuesPanel.innerHTML = '<div class="backdrop" data-close-values></div><section class="profile-dialog" role="dialog" aria-modal="true" aria-labelledby="valuesPanelName"><button class="profile-close" data-close-values aria-label="Fechar">×</button><p class="eyebrow">STEPS</p><h2 id="valuesPanelName"></h2><div class="values-full-text"></div></section>';
  document.body.append(valuesPanel);
  const closeValues = () => { valuesPanel.classList.remove("is-open"); valuesPanel.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
  valuesPanel.querySelectorAll("[data-close-values]").forEach((button) => button.addEventListener("click", closeValues));
  document.querySelectorAll(".values-grid article").forEach((card) => {
    const title = card.querySelector("h3").textContent.trim();
    card.classList.add("interactive-value");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-label", `Ler ${title}`);
    card.insertAdjacentHTML("beforeend", '<small class="card-more">Ler mais <b>→</b></small>');
    const openValues = () => {
      valuesPanel.querySelector("#valuesPanelName").textContent = title;
      valuesPanel.querySelector(".values-full-text").innerHTML = valueDetails[title];
      valuesPanel.classList.add("is-open"); valuesPanel.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
      valuesPanel.querySelector(".profile-close").focus();
    };
    card.addEventListener("click", openValues);
    card.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openValues(); } });
  });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && valuesPanel.classList.contains("is-open")) closeValues(); });

  document.querySelectorAll("#contactForm, #enterpriseProposalForm").forEach((form) => form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = form.querySelector(".form-status");
    status.dataset.status = "success";
    status.textContent = form.id === "enterpriseProposalForm" ? "Pedido submetido com sucesso! Entraremos em contacto nas próximas 24 a 48 horas úteis." : "Agradecemos a sua mensagem! Receberá uma resposta da nossa equipa no prazo de 24 a 48 horas úteis.";
    form.reset();
  }));
});
