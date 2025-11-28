const form = document.getElementById("formFuncionario");
const graficoSetorCtx = document.getElementById("graficoSetor").getContext("2d");
const graficoSatisfacaoCtx = document.getElementById("graficoSatisfacao").getContext("2d");

const nivelInput = document.getElementById("nivel");
const valorNivel = document.getElementById("valorNivel");
const satisfacaoInput = document.getElementById("satisfacao");
const valorSatisfacao = document.getElementById("valorSatisfacao");

let respostas = [];

// Atualiza valores dos ranges em tempo real
nivelInput.addEventListener("input", () => valorNivel.textContent = nivelInput.value);
satisfacaoInput.addEventListener("input", () => valorSatisfacao.textContent = satisfacaoInput.value);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const cargo = document.getElementById("cargo").value;
  const setor = document.getElementById("setor").value;
  const nivel = parseInt(nivelInput.value);
  const satisfacao = parseInt(satisfacaoInput.value);

  respostas.push({ nome, cargo, setor, nivel, satisfacao });

  atualizarGraficos();

  form.reset();
  nivelInput.value = 3;
  valorNivel.textContent = 3;
  satisfacaoInput.value = 5;
  valorSatisfacao.textContent = 5;

  alert("Resposta enviada com sucesso!");
});

let graficoSetor;
let graficoSatisfacao;

function atualizarGraficos() {
  const contagem = {};
  const somaSatisfacao = {};
  const qtdSatisfacao = {};

  respostas.forEach(r => {
    contagem[r.setor] = (contagem[r.setor] || 0) + 1;
    somaSatisfacao[r.setor] = (somaSatisfacao[r.setor] || 0) + r.satisfacao;
    qtdSatisfacao[r.setor] = (qtdSatisfacao[r.setor] || 0) + 1;
  });

  const setores = Object.keys(contagem);
  const totais = Object.values(contagem);
  const medias = setores.map(s => somaSatisfacao[s] / qtdSatisfacao[s]);

  // Gráfico 1 - Distribuição por setor
  if (graficoSetor) graficoSetor.destroy();
  graficoSetor = new Chart(graficoSetorCtx, {
    type: "bar",
    data: {
      labels: setores,
      datasets: [{
        label: "Número de funcionários",
        data: totais,
        backgroundColor: "#000"
      }]
    },
    options: {
      responsive: true,
      scales: { y: { beginAtZero: true } }
    }
  });

  // Gráfico 2 - Satisfação média
  if (graficoSatisfacao) graficoSatisfacao.destroy();
  graficoSatisfacao = new Chart(graficoSatisfacaoCtx, {
    type: "bar",
    data: {
      labels: setores,
      datasets: [{
        label: "Satisfação média",
        data: medias,
        backgroundColor: "#555"
      }]
    },
    options: {
      responsive: true,
      scales: { y: { suggestedMax: 10 } }
    }
  });
}
