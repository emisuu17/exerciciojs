let playlist = [];

for (let i = 0; i < 10; i++) {
    let musica = prompt(`Digite o nome da ${i + 1}ª música:`);
    playlist.push(musica);
}

function exibirPlaylist() {
    console.log("--- PLAYLIST COMPLETA ---");
    playlist.forEach((musica, i) => {
        console.log(`${i + 1} - ${musica}`);
    });
}


function exibirOrdemInversa() {
    console.log("--- PLAYLIST EM ORDEM INVERSA ---");
    [...playlist].reverse().forEach(musica => {
        console.log(musica);
    });
}


function pesquisarMusica() {
    let busca = prompt("Digite o nome da música que deseja procurar:");
    let posicao = playlist.indexOf(busca);

    if (posicao !== -1) {
        console.log(`A música "${busca}" está na playlist na posição ${posicao + 1} (índice ${posicao}).`);
    } else {
        console.log(`A música "${busca}" não está cadastrada na playlist.`);
    }
}


console.log("--- TOP 3 MÚSICAS ---");
let top3 = playlist.slice(0, 3);
top3.forEach((musica, i) => {
    console.log(`${i + 1}º lugar: ${musica}`);
});


exibirPlaylist();
exibirOrdemInversa();
pesquisarMusica();