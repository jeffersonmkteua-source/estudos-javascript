let produtos = ["Notebook", "Teclado", "Mouse", "Monitor"];
let preco = 150;
let quantidade = 3;
function calcularVenda(preco, quantidade) {
  let total = preco * quantidade;
  return total;
}
let resultado = calcularVenda(preco, quantidade);
let segundaVenda = calcularVenda(150, 4);
console.log(produtos);
console.log(preco);
console.log(quantidade);
console.log(resultado);
console.log(segundaVenda);
if (segundaVenda > 500) {
  let valorComDesconto = segundaVenda - 50;
  console.log(valorComDesconto);
} else {
  console.log("Não recebe desconto");
}
let opção = 7;
switch (opção) {
  case 1:
    console.log(produtos);
    break;

  case 2:
    console.log(quantidade);
    break;

  case 3:
    console.log(resultado);
    break;

  case 4:
    console.log(segundaVenda);
    break;

  case 5:
    console.log("encerrar venda");
    break;
  case 6:
    produtos.splice(2, 1);
    console.log(produtos);
    break;
  case 7:
    console.log(produtos.length);
    break;
  default:
    console.log("opção invalida");
    break;
}
