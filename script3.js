let pratos = Array.from({ length: 8 }, (_, i) => {
    return prompt(`Digite o nome do ${i + 1}º prato:`);
});


console.log("--- CARDÁPIO CADASTRADO ---");
for (let i = 0; i < pratos.length; i++) {
    console.log(`${i + 1} - ${pratos[i]}`);
}


function pesquisarPrato() {
    let busca = prompt("Digite o nome do prato que deseja pesquisar:");
    let posicao = pratos.indexOf(busca);

    if (posicao !== -1) {
        console.log(`O prato "${busca}" está cadastrado na posição ${posicao}.`);
    } else {
        console.log(`O prato "${busca}" não está cadastrado.`);
    }
}


function substituirPrato() {
    let pratoAntigo = prompt("Digite o nome do prato que deseja substituir:");
    let posicao = pratos.indexOf(pratoAntigo);

    if (posicao !== -1) {
        let novoPrato = prompt(`Digite o novo prato para colocar no lugar de "${pratoAntigo}":`);
        pratos.splice(posicao, 1, novoPrato);
        console.log("Prato substituído com sucesso!");
        console.log("Cardápio atualizado:", pratos);
    } else {
        console.log(`Não foi possível substituir: o prato "${pratoAntigo}" não foi encontrado.`);
    }
}


function exibirOrdemInversa() {
    console.log("--- CARDÁPIO EM ORDEM INVERSA ---");
    [...pratos].reverse().forEach(prato => {
        console.log(prato);
    });
}


pesquisarPrato();
substituirPrato();
exibirOrdemInversa();