let opcao = Number(prompt(`
    Escolha uma opção
    ================= 
    [1] Salgado
    [2] Bebidas
    [3] Lanches
    [4] Sobremesas
    [5] Sair
    
    ==================,`))

    switch(opcao) {
        case 1:
            alert("Salgado")
    let sacolaSalgado = Number(prompt(`
        Qual salgado deseja comprar?
        =======================
        [1] Coxinha
        [2] esfiha
        [3] Kibe
        [4] bolinha de quiejo
        
        ======================`))
        switch (sacolaSalgado) {
            case 1:
                let unidadadeCoxinha = Number(prompt("Quantas unidades de coxinha você deseja comprar?"))
                let totalCompracoxinha = unidadadeCoxinha * 5 
                alert(`${unidadadeCoxinha} Und total = ${totalCompra}`)
                break;

             case 2:
                let unidadadeEsfiha = Number(prompt("Quantas unidades de coxinha você deseja comprar?"))
                let totalCompraesfiha = unidadadeEsfiha * 5 
                alert(`${unidadadeEsfiha} Und total = ${totalCompra}`)
                break;

                 case 3:
                let unidadadeKibe = Number(prompt("Quantas unidades de coxinha você deseja comprar?"))
                let totalComprakibe = unidadadeKibe * 5 
                alert(`${unidadadeCoxinha} Und total = ${totalCompra}`)
                break;

                case 4:
                let unidadadeBolinhaDEqueijo = Number(prompt("Quantas unidades de coxinha você deseja comprar?"))
                let totalCompraBolinhaDEqueijo = unidadadeBolinhaDEqueijo * 5 
                alert(`${unidadadeCoxinha} Und total = ${totalCompra}`)
                break;

        default:
            alert("Não existe essa opção")

        }
            
         case 2:
            alert("Bebidas")
            let sacolaBebidas = Number(prompt(`
        Qual Bebidas deseja comprar?
        =======================
        [1] Coca Cola
        [2] Guarana
        [3] Pepsi
        [4] Fanta
        
        ======================`))
            break;
            switch (sacolaSalgado) {
            case 1:
                let unidadadeCoxinha = Number(prompt("Quantas unidades de coxinha você deseja comprar?"))
                let totalCompracoxinha = unidadadeCoxinha * 5 
                alert(`${unidadadeCoxinha} Und total = ${totalCompra}`)
                break;

             case 2:
                let unidadadeEsfiha = Number(prompt("Quantas unidades de coxinha você deseja comprar?"))
                let totalCompraesfiha = unidadadeEsfiha * 5 
                alert(`${unidadadeEsfiha} Und total = ${totalCompra}`)
                break;

                 case 3:
                let unidadadeKibe = Number(prompt("Quantas unidades de coxinha você deseja comprar?"))
                let totalComprakibe = unidadadeKibe * 5 
                alert(`${unidadadeCoxinha} Und total = ${totalCompra}`)
                break;

                case 4:
                let unidadadeBolinhaDEqueijo = Number(prompt("Quantas unidades de coxinha você deseja comprar?"))
                let totalCompraBolinhaDEqueijo = unidadadeBolinhaDEqueijo * 5 
                alert(`${unidadadeCoxinha} Und total = ${totalCompra}`)
                break;

        default:
            alert("Não existe essa opção")

        }
         case 3:
            alert("Lanches")
            let sacolaLanches = Number(prompt(`
        Qual Lanches deseja comprar?
        =======================
        [1] X- Tudo
        [2] X- egg
        [3] X - Bacon
        [4] X - Salada
        
        ======================`))
            break;
         case 4:
            alert("Sobremesas")
            let sacolaSobremesas = Number(prompt(`
        Qual Sobremesa deseja comprar?
        =======================
        [1] Petit Geteau
        [2] sorvete
        [3] Torta de limão
        [4] Torta de Chocolate
        
        ======================`))
            break;
         case 5:
            alert("Sistema finalizado")
            break;}