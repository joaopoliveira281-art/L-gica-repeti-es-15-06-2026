//PEGANDO ELEMENTOS DO DOM
const divFor = document.querySelector('#div')


//ESTRUTURA DE REPETIÇÕES
for (i = 0; i < 10; i++){
    console.log(i)
    divFor.innerHTML += `${i} <br>`
}

//CONTADOR E ACUMULADOR
const inputNum = document.querySelector(`#num1`)
const btnNUm1 = document.querySelector(`#btn-num1`)
const divResult = document.querySelector(`#result-cont-acum`)

let cont = 0, contPar = 0, contImpar = 0
let acum = 0.0

btnNUm1.addEventListener(`click`, (evt)=>{
let numDigitado = Number(inputNum1.value)

//DECLARAÇÃO DE CONTADOR
cont++
//DECLARAÇÃO DE ACUMULADOR
acum += numDigitado

if(numDigitado % 2 == 0){
    contPar++
}else{
    contImpar++
}

divResult.innerHTML - `Total de números digitado $(cont) <br> A soma dos números digitados ${acum} <br>
Total de número Par digitado: ${contPar} <br>
Total de número impar digitado: ${contImpar} <br>`

inputNum1.value = ``
})

//REPETIÇÃO COM WHILE
const inputFrase = document.querySelector(`#msg`)
const inputNumRepeticao = document.querySelector(`#numRepeticao`)
const btnExibir = document.querySelector(`#btn-exibir`)
const divResultFrase = document.querySelector(`#result-frase`)

let contFrase = 0
let totalRepeticao = 0

btnExibir.addEventListener(`click`, (evt)=>{
    totalRepeticao = Number(inputNumRepeticao.value)

    while(totalRepeticao > contFrase){
        divResultFrase.innerHTML += `${contFrase + 1} - $
        {inputFrase.value} <br>`
        contFrase++
    }
})

//COLEÇÃO DE DAOS - ARRAY
transporte = [`Bicicleta`, `Carro`, `Moto`, `Onibus`, `Avião`, `Tototo`]

for (i = 0; i < transporte.length; i++){
    console.log(transporte[i])
}

//FOR IN
const divForin = document.querySelector('#div-forin')

for(let poss in transporte[pos]){
    console.log(transporte[pos])
    diviForin.innerHTML += `${transporte[pos]} <br>`
}

//FOR OF
const divForof = document.querySelector('#div-forof')

for(let elem of transporte){
    divForof.innerHTML += '${elem} <br>'
}

//COLEÇÃO DE PESSOAS - ARRAY DE OBJETO
const pessoas = [
    {nome: 'Maria', idade: 18, renda: 15000},
    {nome: 'Josefina', idade: 23, renda:18000},
    {nome: 'Chicó', idade: 32, renda: 1.50},
    {nome: 'João Grilo', idade: 34, renda: 2.20}
]

for(let indiceObjPessoa){
    console.log(pessoas[indiceObjPessoa].nome, pessoas[indiceObjPessoa].
        [indiceObjPessoa].renda)
}

console.log('-------------------LISTA POR FOR OF---------------------------')
for(let pessoa of pessoas){
    console.log(pessoa.nome, pessoa.idade, pessoa.renda)
}

//FOREACH
const divForeach = document.querySelector('#div-foreach')