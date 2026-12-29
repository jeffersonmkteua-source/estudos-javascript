let produtos = [ "Notebook","Mouse","Teclado","Monitor"];
let preço = 150;
let quantidade = 2;
function calcularvenda(preço,quantidade){
    let total = preço*quantidade;
    return total;
}
let resultado = calcularvenda(preço, quantidade);
let segundaVenda = calcularvenda(150, 4);
    console.log (produtos);
    console.log (preço);
    console.log(quantidade);
    console.log(resultado);
    console.log(segundaVenda);

    if (segundaVenda > 500 ){
        let valorComDesconto = segundaVenda - 50;
        console.log(valorComDesconto);

    }
    else {
        console.log("Compra sem desconto");
    }
    
