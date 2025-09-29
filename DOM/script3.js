const paragrafo = document.querySelector("#paragrafo-inicial");
const botao = document.querySelector("#alternar-estilo");

botao.addEventListener("click", () => paragrafo.classList.toggle("destaque"));
