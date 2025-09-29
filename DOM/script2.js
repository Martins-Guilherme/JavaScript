const paragrafo = document.querySelector("#paragrafo-inicial");

paragrafo.addEventListener("mouseover", () => (paragrafo.style.color = "red"));
paragrafo.addEventListener("mouseout", () => (paragrafo.style.color = "black"));
