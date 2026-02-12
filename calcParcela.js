let valor = 500;
let parcela = 5;

for(let contador = 1; contador <= parcela; contador++) {
    let valorParcela = valor / contador;
    console.log(`Valor da parcela ${contador}: R$ ${valorParcela.toFixed(2)}`);
}