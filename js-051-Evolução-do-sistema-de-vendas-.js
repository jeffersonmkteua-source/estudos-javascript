let produtos =[ "Notebook","Mouse","Teclado","Monitor"];
produtos.splice(1,1);
let opção = 2;
switch (opção) {
    case 1:
        console.log(produtos);
        break;
        case 2:
            console.log(produtos.length);
            break;
            case 3:
                console.log("Sistema encerrado");
                break;
                default:
                    console.log("Opção invalida!");
}
