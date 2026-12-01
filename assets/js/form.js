// CONTACT FORM

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");

    if (!form) return;

    const submitButton = form.querySelector(".btn-submit");
    const fallbackEmail = "geral@clinicabemestar.pt";
    const emailConfig = {
        publicKey: "PUBLIC_KEY_AQUI",
        serviceId: "SERVICE_ID_AQUI",
        templateId: "TEMPLATE_ID_AQUI",
    };

    function setStatus(message, type = "") {
        if (!status) return;

        status.textContent = message;
        status.dataset.status = type;
    }

    function isEmailJsConfigured() {
        return (
            typeof emailjs !== "undefined" &&
            emailConfig.publicKey !== "PUBLIC_KEY_AQUI" &&
            emailConfig.serviceId !== "SERVICE_ID_AQUI" &&
            emailConfig.templateId !== "TEMPLATE_ID_AQUI"
        );
    }

    function getFormValue(name) {
        return new FormData(form).get(name)?.toString().trim() || "";
    }

    function buildMailtoUrl() {
        const nome = getFormValue("nome");
        const email = getFormValue("email");
        const telefone = getFormValue("telefone");
        const mensagem = getFormValue("mensagem");
        const subject = encodeURIComponent(`Pedido de contacto - ${nome || "Website"}`);
        const body = encodeURIComponent([
            `Nome: ${nome}`,
            `Email: ${email}`,
            `Telefone: ${telefone || "N\u00e3o indicado"}`,
            "",
            "Mensagem:",
            mensagem,
        ].join("\n"));

        return `mailto:${fallbackEmail}?subject=${subject}&body=${body}`;
    }

    form.addEventListener("submit", function(e) {
        e.preventDefault();
        setStatus("");

        if (!isEmailJsConfigured()) {
            window.location.href = buildMailtoUrl();
            setStatus("O envio autom\u00e1tico ainda n\u00e3o est\u00e1 ativo. Abrimos o email para concluir o contacto.", "info");
            return;
        }

        emailjs.init(emailConfig.publicKey);

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "A enviar...";
        }

        emailjs.sendForm(
            emailConfig.serviceId,
            emailConfig.templateId,
            this
        ).then(() => {
            setStatus("Agradecemos a sua mensagem! Receber\u00e1 uma resposta da nossa equipa no prazo de 24 a 48 horas \u00fateis.", "success");
            form.reset();
        }, (error) => {
            setStatus("Erro ao enviar. Tente novamente ou contacte por telefone.", "error");
            console.error(error);
        }).finally(() => {
            if (!submitButton) return;

            submitButton.disabled = false;
            submitButton.textContent = "Enviar mensagem";
        });
    });

    const proposalToggle = document.getElementById("proposalFormToggle");
    const proposalPanel = document.getElementById("proposalFormPanel");
    const enterpriseForm = document.getElementById("enterpriseProposalForm");
    const enterpriseStatus = document.getElementById("enterpriseFormStatus");
    const enterpriseSuccess = document.getElementById("enterpriseProposalSuccess");

    if (proposalToggle && proposalPanel) {
        proposalToggle.addEventListener("click", () => {
            const isOpen = proposalToggle.getAttribute("aria-expanded") === "true";
            proposalPanel.hidden = isOpen;
            proposalToggle.setAttribute("aria-expanded", String(!isOpen));

            if (!isOpen) {
                proposalPanel.querySelector("input")?.focus();
            }
        });
    }

    function setEnterpriseStatus(message, type = "") {
        if (!enterpriseStatus) return;

        enterpriseStatus.textContent = message;
        enterpriseStatus.dataset.status = type;
    }

    function buildEnterpriseMailtoUrl() {
        const values = new FormData(enterpriseForm);
        const nome = values.get("nome")?.toString().trim() || "Website";
        const subject = encodeURIComponent(`Pedido de proposta empresarial - ${nome}`);
        const body = encodeURIComponent([
            `Nome: ${nome}`,
            `Cargo/fun\u00e7\u00e3o: ${values.get("cargo")?.toString().trim() || "N\u00e3o indicado"}`,
            `Empresa: ${values.get("empresa")?.toString().trim() || "N\u00e3o indicada"}`,
            `Email: ${values.get("email")?.toString().trim() || "N\u00e3o indicado"}`,
            `Telefone: ${values.get("telefone")?.toString().trim() || "N\u00e3o indicado"}`,
            "",
            "Desafios e objetivos:",
            values.get("mensagem")?.toString().trim() || "",
        ].join("\n"));

        return `mailto:${fallbackEmail}?subject=${subject}&body=${body}`;
    }

    if (enterpriseForm) {
        const submitButton = enterpriseForm.querySelector("[type=submit]");

        enterpriseForm.addEventListener("submit", function(e) {
            e.preventDefault();
            setEnterpriseStatus("");

            if (!isEmailJsConfigured()) {
                window.location.href = buildEnterpriseMailtoUrl();
                setEnterpriseStatus("O envio autom\u00e1tico ainda n\u00e3o est\u00e1 ativo. Abrimos o email para concluir o pedido.", "info");
                return;
            }

            emailjs.init(emailConfig.publicKey);

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "A enviar...";
            }

            emailjs.sendForm(emailConfig.serviceId, emailConfig.templateId, this).then(() => {
                enterpriseForm.reset();
                enterpriseForm.hidden = true;
                if (enterpriseSuccess) enterpriseSuccess.hidden = false;
            }, (error) => {
                setEnterpriseStatus("Erro ao enviar. Tente novamente ou contacte-nos pelos contactos da cl\u00ednica.", "error");
                console.error(error);
            }).finally(() => {
                if (!submitButton) return;

                submitButton.disabled = false;
                submitButton.textContent = "Enviar pedido";
            });
        });
    }
});
