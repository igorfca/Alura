alert('Boas vindas ao jogo do número secreto');
let numeroSecreto = Math.floor(Math.random() * 100);
console.log(numeroSecreto);
let chute;
let tentativas = 1;


while(chute != numeroSecreto){
    chute = prompt('Escolha um número de 1 até 100');
    if (chute == numeroSecreto){       
        break;
    }else{
        tentativas ++;
        if(chute > numeroSecreto){
            alert(`O número secreto é menor que ${chute}`);
        }else{
            alert(`O número secreto é maior que ${chute}`);
        }
    }  
}

let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
alert(`Você acertou! é ${numeroSecreto}`);
alert(`Você acertou em ${tentativas} ${palavraTentativa}`);


/*
Peça ao usuário para inserir seu nome usando prompt. Em seguida, mostre um alerta de boas-vindas usando esse nome.
-------------------------------------
let nome = prompt('Qual é seu nome?')
alert(`Boas-vindas, ${nome}!`)
---------------------------------------------
Crie uma mensagem que informa o usuário sobre o saldo da conta, usando uma template string para incluir o valor do saldo.
-----------------------------------------------
let saldo = 1000;
alert(`O seu saldo é de R$${saldo}`)
---------------------------------------------------
Crie um sistema de pontuação para um jogo. Se a pontuação for maior ou igual a 100, mostre "Parabéns, você venceu!". Caso contrário, mostre "Tente novamente para ganhar.".
----------------------------------------
let pontuacao = prompt('Qual foi sua pontuação?')
if(pontuacao >= 100){
    alert('Parábens, você venceu!')
}else{
    alert('Tente novamente para ganhar!')
}
----------------------------------------
Verifique se um número digitado pelo usuário é positivo ou negativo. Mostre um alerta informando.
-----------------------------------------------
let numero = prompt('Digite um número:')
if(numero >= 0){
    alert('Numero positivo')
}else{
    alert('Numero Negativo')
}

Pergunte ao usuário qual é o dia da semana. Se a resposta for "Sábado" ou "Domingo", mostre "Bom fim de semana!". Caso contrário, mostre "Boa semana!".    
----------------------------------------------------
let diaDaSemana = prompt('Qual dia da semana é ?')
if(diaDaSemana == 'Sábado' && 'Domingo'){
    alert('Bom Final de semana')
}else{
    alert('Boa semana!')
}
------------------------------------------------------
1.Crie um contador que comece em 1 e vá até 10 usando um loop while. Mostre cada número.
let numero = 0;
while(numero < 10){  
    numero++ 
    console.log(numero);
}
    ----------------------------------------------
2.Crie um contador que começa em 10 e vá até 0 usando um loop while. Mostre cada número.
 let numero = 11
 while(numero > 0){
    numero--
    console.log(numero);
 }
    ------------------------------------------------------
3.Crie um programa de contagem regressiva. Peça um número e conte deste número até 0, usando um loop while no console do navegador.    
let numero = prompt('Digite um numero');

while (numero >= 0){    
    console.log(numero);
    numero--
}
-----------------------------------------------------
4.Crie um programa de contagem progressiva. Peça um número e conte de 0 até esse número, usando um loop while no console do navegador.
let numero = prompt('Digite um número');
let contador = 0;

while(contador <= numero){
    
    console.log(contador);
    contador++
}
Crie um programa que utilize o console.log para exibir uma mensagem de boas-vindas.  
----------------------------
console.log('Bem-vindo, dev!');
------------------------------
Crie uma variável chamada "nome" e atribua a ela o seu nome. Em seguida, utilize o console.log para exibir a mensagem "Olá, [seu nome]!" no console do navegador.
-----------------------------
let nome = 'Igor';
console.log(`Olá, ${nome}!`);
-----------------------------
Crie uma variável chamada "nome" e atribua a ela o seu nome. Em seguida, utilize o alert para exibir a mensagem "Olá, [seu nome]!" .
-----------------------------
let nome = 'Igor';
alert(`Olá, ${nome}!`);
------------------------------
Utilize o prompt e faça a seguinte pergunta: Qual a linguagem de programação que você mais gosta?. Em seguida, armazene a resposta em uma variável e mostre no console do navegador.
---------------------------------------------------------
let linguaPreferida = prompt('Qual sua linguagem preferida em programação?')
console.log(linguaPreferida)
----------------------------------------------------------
Crie uma variável chamada "valor1" e outra chamada "valor2", atribuindo a elas valores numéricos de sua escolha. Em seguida, realize a soma desses dois valores e armazene o resultado em uma terceira variável chamada "resultado". Utilize o console.log para mostrar a mensagem "A soma de [valor1] e [valor2] é igual a [resultado]." no console.
----------------------------------------
let valor1 = 5;
let valor2 = 5;
let resultado = valor1 + valor2;

console.log(`A soma de ${valor1} e ${valor2} é igual a ${resultado}!`);
-------------------------------------------
Crie uma variável chamada "valor1" e outra chamada "valor2", atribuindo a elas valores numéricos de sua escolha. Em seguida, realize a subtração desses dois valores e armazene o resultado em uma terceira variável chamada "resultado". Utilize o console.log para mostrar a mensagem "A diferença entre [valor1] e [valor2] é igual a [resultado]." no console.
--------------------------------------------------------------
let valor1 = 5;
let valor2 = 3;
let resultado = valor1 - valor2;

console.log(`A diferença entre ${valor1} e ${valor2} é igual a ${resultado}.`);
---------------------------------------------------------
Peça ao usuário para inserir sua idade com prompt. Com base na idade inserida, utilize um if para verificar se a pessoa é maior ou menor de idade, exibindo uma mensagem apropriada no console.
------------------------------------------------------
let idade = prompt('Qual é a sua idade?')
if(idade >=18){
    console.log('Você é maior de idade.')
}else{
    console.log('Você é menor de idade.')
}
------------------------------------------------------
Crie uma variável "numero" e peça um valor com prompt verifique se é positivo, negativo ou zero. Use if-else para imprimir a respectiva mensagem.
-------------------------------------------------------
let numero = prompt('Digite um número')
if(numero > 0){
    console.log('Positivo')
}
else if(numero < 0){
    console.log('Negativo')
}else{
    
    console.log('zero')
}
----------------------------------------------------------------
Use um loop while para imprimir os números de 1 a 10 no console.
----------------------------------------------------------------
let numero = 1
let contador = 11
while(numero < contador){
    console.log(`${numero}`)
    numero++
}
------------------------------------------------------------------
Crie uma variável "nota" e atribua um valor numérico a ela. Use if-else para determinar se a nota é maior ou igual a 7 e exiba "Aprovado" ou "Reprovado" no console.
------------------------------------------------------------------
let nota = prompt('Qual a sua nota?');

if(nota >= 7){
    console.log('Você foi aprovado!')
}else{
    console.log('Você reprovou!')
}
---------------------------------------------------------------------
Use o Math.random para gerar qualquer número aleatório e exiba esse número no console.
--------------------------------------------------------------------
let numero = Math.floor(Math.random() * 5);
console.log(numero)
-----------------------------------------------
Use o Math.random para gerar um número inteiro entre 1 e 10 e exiba esse número no console.
---------------------------------------------------------------------

----------------------------------------------------------
Use o Math.random para gerar um número inteiro entre 1 e 1000 e exiba esse número no console.
---------------------------------------------------------
let numero = Math.floor(Math.random() * 1000 + 1);
console.log(numero)
*/