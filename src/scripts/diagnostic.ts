import { site } from "../data/site";

interface DiagnosticOption {
  text: string;
  score: 0 | 1 | 2;
}

interface DiagnosticQuestion {
  service: string;
  question: string;
  options: DiagnosticOption[];
}

const questions: DiagnosticQuestion[] = [
  {
    service: "Perfil da Empresa no Google",
    question: "Quando alguém busca no Google pelo que você vende, sua empresa aparece?",
    options: [
      { text: "Não aparece, ou não sei", score: 2 },
      { text: "Aparece, mas atrás dos concorrentes", score: 1 },
      { text: "Sim, aparece bem no topo", score: 0 },
    ],
  },
  {
    service: "Fotos 360° e tour virtual",
    question: "O cliente consegue ver o interior do seu negócio pelo Google antes de visitar?",
    options: [
      { text: "Não, não tenho fotos do espaço", score: 2 },
      { text: "Tenho fotos comuns, sem tour virtual", score: 1 },
      { text: "Sim, já tenho tour em 360 graus", score: 0 },
    ],
  },
  {
    service: "Site ou landing page",
    question: "Sua empresa tem um site próprio hoje?",
    options: [
      { text: "Não tenho site", score: 2 },
      { text: "Tenho, mas é antigo ou lento no celular", score: 1 },
      { text: "Sim, site atual e rápido", score: 0 },
    ],
  },
  {
    service: "Tráfego pago",
    question: "Você já anuncia para atrair clientes novos?",
    options: [
      { text: "Nunca anunciei", score: 2 },
      { text: "Já anunciei, mas sem constância", score: 1 },
      { text: "Anuncio com frequência e acompanho", score: 0 },
    ],
  },
  {
    service: "Identidade visual",
    question: "Sua marca tem logo e visual padronizado em todos os canais?",
    options: [
      { text: "Não tenho logo definido", score: 2 },
      { text: "Tenho logo, mas cada canal usa um visual", score: 1 },
      { text: "Sim, tudo segue o mesmo padrão", score: 0 },
    ],
  },
  {
    service: "Design para redes sociais",
    question: "Com que frequência seu perfil nas redes sociais recebe publicações novas?",
    options: [
      { text: "Quase nunca publico", score: 2 },
      { text: "Publico de vez em quando, sem padrão visual", score: 1 },
      { text: "Publico toda semana com visual padronizado", score: 0 },
    ],
  },
];

const body = document.getElementById("quiz-body");
const stepElement = document.getElementById("quiz-step");
const progressBar = document.getElementById("quiz-bar");

if (body && stepElement && progressBar) {
  let step = 0;
  let answers: Array<number | undefined> = [];

  const render = (): void => {
    stepElement.textContent = `PERGUNTA ${step + 1} DE ${questions.length}`;
    progressBar.style.width = `${(step / questions.length) * 100}%`;

    const item = questions[step];
    const selected = answers[step];
    const options = item.options
      .map(
        (option, index) =>
          `<button type="button" class="opt${selected === index ? " sel" : ""}" data-index="${index}" aria-pressed="${selected === index}">${option.text}</button>`,
      )
      .join("");

    body.innerHTML = `
      <h3><span class="n">0${step + 1}</span> ${item.question}</h3>
      <div class="opts">${options}</div>
      <div class="quiz-nav">
        <button type="button" class="btn btn-dark" id="quiz-back" ${step === 0 ? "disabled" : ""}>← Voltar</button>
        <span class="hint">${selected === undefined ? "Escolha uma opção para avançar." : "Ótimo. Pode avançar ou trocar a resposta."}</span>
        <button type="button" class="btn btn-orange btn-next" id="quiz-next" ${selected === undefined ? "disabled" : ""}>
          ${step === questions.length - 1 ? "Ver meu resultado" : "Avançar →"}
        </button>
      </div>
    `;

    body.querySelectorAll<HTMLButtonElement>(".opt").forEach((button) => {
      button.addEventListener("click", () => {
        answers[step] = Number(button.dataset.index);
        render();
      });
    });

    document.getElementById("quiz-back")?.addEventListener("click", () => {
      if (step > 0) {
        step -= 1;
        render();
      }
    });

    document.getElementById("quiz-next")?.addEventListener("click", () => {
      if (answers[step] === undefined) return;
      if (step < questions.length - 1) {
        step += 1;
        render();
      } else {
        renderResult();
      }
    });
  };

  const chips = (services: string[], className: string): string =>
    services.length
      ? `<div class="chips">${services.map((service) => `<span class="chip ${className}">${service}</span>`).join("")}</div>`
      : '<p style="color:var(--muted);margin:0">Nenhum serviço nesta faixa.</p>';

  const renderResult = (): void => {
    stepElement.textContent = "SEU RESULTADO";
    progressBar.style.width = "100%";

    const essential: string[] = [];
    const recommended: string[] = [];
    const ready: string[] = [];
    const lines: string[] = [];

    questions.forEach((item, index) => {
      const answer = item.options[answers[index] ?? 0];
      if (answer.score === 2) essential.push(item.service);
      else if (answer.score === 1) recommended.push(item.service);
      else ready.push(item.service);
      lines.push(`• ${item.question} Resposta: ${answer.text}.`);
    });

    const message = [
      "Olá! Fiz o diagnóstico no site da GPT Marketing Digital e quero conversar sobre o resultado.",
      "",
      `Essenciais agora: ${essential.join(", ") || "nenhum"}.`,
      `Recomendados: ${recommended.join(", ") || "nenhum"}.`,
      `Já em dia: ${ready.join(", ") || "nenhum"}.`,
      "",
      "Minhas respostas:",
      ...lines,
    ].join("\n");

    body.innerHTML = `
      <h3>Diagnóstico da sua empresa</h3>
      <p style="color:var(--muted)">Com base nas suas respostas, este é o mapa de prioridades da sua presença digital agora.</p>
      <div class="result-group"><h4 style="color:#b35c00">Essenciais agora</h4>${chips(essential, "ess")}</div>
      <div class="result-group"><h4 style="color:#0e7d99">Recomendados</h4>${chips(recommended, "rec")}</div>
      <div class="result-group"><h4 style="color:#2c5b2c">Já em dia</h4>${chips(ready, "ok")}</div>
      <div class="quiz-nav">
        <button type="button" class="btn btn-dark" id="quiz-restart">Refazer o diagnóstico</button>
        <a class="btn btn-orange btn-next" target="_blank" rel="noopener" href="https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}">Enviar resultado no WhatsApp</a>
      </div>
    `;

    document.getElementById("quiz-restart")?.addEventListener("click", () => {
      step = 0;
      answers = [];
      render();
    });
  };

  render();
}
