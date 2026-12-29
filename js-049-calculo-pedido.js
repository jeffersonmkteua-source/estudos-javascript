let produto = "Teclado";
let preço = 100;
let quantidade = 3;
function calcularpedido(preço, quantidade) {
  let total = preço * quantidade;
  return total;
  
}
let resultado = calcularpedido(preço, quantidade);
console.log("Produto: " + produto);
  console.log("Valor total: R$ " + resultado);
