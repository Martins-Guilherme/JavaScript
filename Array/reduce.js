const catalogo = [
  { id: 20, nome: "Fone Bluetooth", preco: 250, emPromocao: false },
  { id: 21, nome: "Webcam HD", preco: 180, emPromocao: true },
  { id: 22, nome: "Microfone Condensador", preco: 600, emPromocao: true },
  { id: 23, nome: "Hub USB", preco: 50, emPromocao: false },
  { id: 24, nome: "Ring Light", preco: 120, emPromocao: true },
];
const prodPromocao = catalogo
  .filter((item) => item.emPromocao)
  .reduce((acc, current) => acc + current.preco, 0);

console.log(prodPromocao);
