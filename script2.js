let Passageiros = [];

for (let i = 0; i < 5; i++) {
    let nome = prompt("Insira um nome:");
    alunos.push(nome);
}

function pesquisa() {
    let pesquisarNome = prompt("Digite um nome para pesquisar:");
    let posicao = Passageiros.indexOf(pesquisarNome);

    if (posicao !== -1) {
        console.log(`Esse nome está na lista e sua posição (índice) é ${posicao}`);
    } else {
        console.log("Esse nome não está na lista");
    }
}



function letraNome(){
    let letra =  prompt('digite uma letra:')

    let encontrados = Passageiros.filter(nome => nome.startsWith(letra));

    if (encontrados.length > 0) {
        console.log(`Passageiros que começam com "${letra.toUpperCase()}":`);
        console.log(encontrados); // Linha 28: igual ao nome declarado acima
    } else {
        console.log(`Nenhum passageiro começa com a letra "${letra.toUpperCase()}".`);
    }

}


function maiorNome() {
    if (alunos.length === 0) {
        console.log("A lista está vazia.");
        return;
    }

    let maior = alunos.reduce((atualMaior, nome) => 
        nome.length > atualMaior.length ? nome : atualMaior
    );

    console.log(`O passageiro com o maior nome é "${maior}" (${maior.length} caracteres).`);
}

maiorNome();


function contarVogais() {
    let vogais = ["a", "e", "i", "o", "u"];

    let iniciadosPorVogal = Passageiros.filter(nome => 
        vogais.includes(nome[0].toLowerCase())
    );

    console.log(`Total de passageiros com nome iniciado por vogal: ${iniciadosPorVogal.length}`);
}

contarVogais();


pesquisa(); // Chama a função para ela executar
letraNome()

console.log(alunos)