const titulo = document.querySelector("#titulo-principal");
const subTitulo = document.querySelector("#paragrafo-inicial");

const interacao = document.querySelector("#titulo-principal");

function boasVindas() {
  titulo.innerText = "Bem-vindo ao DOM!";
  subTitulo.innerText = "Agora eu sei como o JavaScript interage com a página.";
}

interacao.addEventListener("click", () => boasVindas());
