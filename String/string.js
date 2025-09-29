// const codigoDoProduto = "PROD-20231026-V1.2";

// function analisarCodigo(codigo) {
//   const destruc = codigo.trim().split("-");
//   return {
//     codigo: destruc[0],
//     data: destruc[1],
//     versao: destruc[2],
//   };
// }
// console.log(analisarCodigo(codigoDoProduto));

//  Desafio: slice() includes() indexOf()
// const url1 = "https://www.google.com/search";
// const url2 = "https://developer.mozilla.org";
// const url4 = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
// const url3 = "http://inseguro.com";

// function processarUrl(url) {
//   if (!url.includes("https://")) {
//     return "A URL não é segura";
//   }
//   let newURL = url.slice(8);
//   const cutOff = newURL.indexOf("/");

//   if (cutOff > 0) {
//     return newURL.toLowerCase().slice(0, cutOff);
//   }
//   return newURL.toLowerCase();
// }
// console.log(processarUrl(url1));
// console.log(processarUrl(url2));
// console.log(processarUrl(url3));
// console.log(processarUrl(url4));

//  Métodos de String para Substituição e Formatação
const email1 = "joao.silva.dev@gmail.com";
const email2 = "maria.souza@hotmail.com";

function formatarNomeDeUsuario(email) {
  const cutOff = email.indexOf("@");
  let newEmail = email.slice(0, cutOff);
  let nomeCompleto = newEmail.replace(/\./g, " ");
  const palavra = nomeCompleto.split(" ");
  novaFrase = palavra
    .map((palavra) => palavra.charAt(0).toUpperCase() + palavra.slice(1))
    .join(" ");
  return novaFrase;
}

console.log(formatarNomeDeUsuario(email1));
// Saída esperada: "Joao Silva Dev"

console.log(formatarNomeDeUsuario(email2));
// Saída esperada: "Maria Souza"
