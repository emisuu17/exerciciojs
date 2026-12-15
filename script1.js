let cidades = []

for (let i = 0; i < 10; i++) {
    const nomeCidade = prompt(`digite o nome da cidade:`)
    cidades.push(nomeCidade)
}

alert(cidades)
alert(`Primeira Cidade:${cidades[0]}`)
alert(`ultima cidade:${cidades[9]}`)

if (new Set(cidades).size !== cidades.length) {
    alert('há um valor repetido')


} else {
    alert('todos os valores são unicos')
}

let nomeOriginal = prompt('digite um nome cadastrado:')
let novoNome = prompt('digite um novo nome:')



for (let i = 0; i < cidades.length; i++) {
    if (cidades[i] === nomeOriginal) {
        cidades[i] = novoNome;
        break
    }

}

alert(cidades)
