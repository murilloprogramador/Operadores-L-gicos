// 1. Validação de Login Simples (&&) 
// Crie um programa que receba o usuário e a senha em variáveis. Exiba a mensagem 
// "Acesso permitido" apenas se o usuário for exatamente "admin" e a senha for 
// "1234". 

let usuario = "admin";
let senha = "1234";

if (usuario === "admin" && senha === "1234") {
    console.log("Acesso permitido");
} else {
    console.log("Acesso negado");
}

//feito 

// 2. Entrada Gratuita no Parque (||) 
// Crie um programa que leia a idade de uma pessoa. O parque dá entrada gratuita 
// se a pessoa tiver menos de 6 anos ou tiver 60 anos ou mais. Exiba se a pessoa 
// paga ou entra de graça. 

let idade = 61;

if (idade < 6 || idade >= 60) {
    console.log("Entrada gratuita");
} else {
    console.log("Entrada paga");
}   

//feito

// 3. Verificação de Interruptor (!) 
// Crie um programa que tenha uma variável booleana lampadaAcesa. Use o 
// operador de negação para inverter o estado da lâmpada e exiba no console o novo 
// estado (se estava true, vira false e vice-versa). 


let lampadaAcesa = true;

lampadaAcesa = !lampadaAcesa;
console.log(lampadaAcesa);

//feito

// 4. Pode Dirigir? (&&) 
// Crie uma função que receba a idade de uma pessoa e uma variável booleana 
// temCarteira. A função deve retornar true apenas se a idade for maior ou igual a 18 
// e temCarteira for true.

let pessoaIdade = 20;
let temCarteira = true;

function podeDirigir(pessoaIdade, temCarteira) {
    return pessoaIdade >= 18 && temCarteira;
}

if (podeDirigir(pessoaIdade, temCarteira)) {
    console.log("Pode dirigir.");
} else {
    console.log("Não pode dirigir.");
}

//feito

 // 5. Desconto no Cinema (||) 
// O cinema dá desconto se o dia da semana for "quarta-feira" ou se o cliente for 
// "estudante". Crie um programa que receba o dia e a condição de estudante 
// (true/false) e informe se ele tem direito ao desconto. 


let dia = "quarta-feira";
let ehEstudante = true;

if (dia === "quarta-feira" || ehEstudante) {
        console.log("Você tem direito ao desconto.");
 } else {
        console.log("Você não tem direito ao desconto.");
 }

//feito

// 6. Alarme de Segurança (||) 
// Um sistema de alarme deve disparar se a portaAberta for true ou se a janelaAberta 
// for true. Escreva uma estrutura de condição que exiba "Alarme Disparado!" 
// quando qualquer uma das duas estiver aberta. 

let portaAberta = true;
let janelaAberta = false;
 
if (portaAberta || janelaAberta) {
    console.log("Alarme Disparado!");
 
} else {
    console.log("Alarme Desativado");
}
 
//feito

// 7. Número no Intervalo (&&) 
// Escreva um programa que receba um número e verifique se ele está no intervalo 
// entre 10 e 20 (inclusive). Exiba no console se o número está ou não no intervalo.


let numero = 9;

if (numero >= 10 && numero <= 20) {
    console.log("O número está no intervalo.");
} else {
    console.log("O número não está no intervalo.");
}

//feito

// 8. Aprovação Escolar Completa (&& e ||) 
// Um aluno é aprovado se tiver nota maior ou igual a 7 e frequencia maior ou igual a 
// 75%. Porém, se ele tiver nota menor que 7, mas tiver o trabalhoExtra como true e 
// frequencia maior ou igual a 75%, ele também é aprovado. Crie a lógica para 
// verificar a situação do aluno. 

let nota = 8;
let frequencia = 80;
let trabalhoExtra = true;

if (nota >= 7 && frequencia >= 75) {
    console.log("Aluno aprovado.");
} else if (nota < 7 && trabalhoExtra && frequencia >= 75) {
    console.log("Aluno aprovado com trabalho extra.");
} else {
    console.log("Aluno reprovado.");
}

//feito

// 9. Requisitos para Montanha-Russa (&& e !) 
// Para entrar em um brinquedo do parque, a pessoa precisa ter altura maior ou igual 
// a 1.50m e idade maior ou igual a 12 anos. Porém, se a pessoa tiver 
// problemaCardiaco igual a true, ela não pode andar de jeito nenhum. 


let altura = 1.55
let idadeMontanhaRussa = 13;
let problemaCardiaco = false;               

if (problemaCardiaco === true) {
    console.log("Você não pode andar de montanha-russa devido a problemas cardíacos.");
} else {
    if (altura >= 1.50 && idadeMontanhaRussa >= 12) {
        console.log("Você pode andar de montanha-russa.");
    } else {
        console.log("Você não atende aos requisitos para entrar no brinquedo.");
    }
}

//feito

// 10. Regra de Frete Grátis (&&, || e !) 
// Uma loja online oferece frete grátis se o valorCompra for maior que R$ 100 ou se o 
// cliente for membroVIP. No entanto, o frete grátis não se aplica se a entrega for para 
// zonaRural. Crie o programa que retorne se o cliente tem direito ao frete grátis.

let valorCompra = 150;
let membroVIP = true;
let zonaRural = false;

if ((valorCompra > 100 || membroVIP) && !zonaRural) {
    console.log("Você tem direito ao frete grátis.");
}   
//feito

// 11. Sugestão de Vestuário 
// Crie um programa que receba a temperatura atual e uma informação se está 
// chovendo ou não (true ou false). Se a temperatura for menor que 15 graus ou se 
// estiver chovendo, o programa deve exibir a mensagem "Leve um casaco". Caso 
// contrário, deve exibir "Vestuário livre".

let temperatura = 25;
let chovendo = false;

if (temperatura < 15 || chovendo){
    console.log("Leve um casaco")
} else {
    console.log("Vestuário livre")
}

//feito

// 12. Acesso à Piscina do Clube 
// Um clube só permite o uso da piscina se o sócio estiver vestindo traje adequado 
// (true/false) e estiver com o exame médico em dia (true/false). Crie um programa 
// que receba essas duas informações e exiba se a entrada na piscina está permitida 
// ou negada.

let trajeAdequado = true
let exameMedicoEmDia = true

if(trajeAdequado && exameMedicoEmDia){
    console.log("Entrada na piscina permitida.")
} else {
    console.log("Entrada na piscina negada.")
}  

//feito

// 13. Funcionamento da Loja 
// Uma loja funciona apenas de segunda a sexta-feira, no horário das 8h às 18h. Crie 
// um programa que receba o dia da semana e a hora atual (número inteiro) e informe 
// se a loja está aberta ou fechada. 

let Dia= "segunda-feira"
let hora = 10

if((Dia === "segunda-feira" || Dia === "terça-feira" || Dia === "quarta-feira" || Dia === "quinta-feira" || Dia === "sexta-feira") && (hora >= 8 && hora <= 18)){
    console.log("A loja está aberta.")
}  else {
    console.log("A loja está fechada.")
}

//feito

// 14. Validação de Formulário 
// Um site exige que, para enviar um cadastro, o campo de e-mail não esteja vazio 
// (diferente de "") e que o usuário tenha marcado a opção de aceitar os termos de 
// serviço (true). Crie uma função que receba o e-mail e a confirmação dos termos e 
// retorne se o formulário é válido para envio.

function validarFormulario(email, aceitouTermos) {

    if(email !== "" && aceitouTermos === true){
        return "Formulário válido para envio.";
    } else {
        return "Formulário inválido para envio.";
    }       
}

console.log(validarFormulario("user@example.com", true));
console.log(validarFormulario("", true));

//feito

// 15. Vaga Preferencial no Estacionamento 
// Um shopping possui vagas reservadas. O motorista tem direito a estacionar nessa 
// vaga se tiver 60 anos ou mais ou se possuir a credencial PNE (Pessoa com 
// Necessidade Especial). No entanto, existe uma regra geral do local: nenhum tipo 
// de caminhão pode estacionar nessas vagas, independentemente da condição do 
// motorista. Crie um programa que receba a idade do motorista, se ele possui a 
// credencial (true/false) e o tipo de veículo, informando se a parada na vaga é 
// permitida.

let idadeMotorista = 70
let possuiCredencial = false
let tipoVeiculo = "carro"

if((idadeMotorista >= 60 || possuiCredencial) && tipoVeiculo !== "caminhão"){
    console.log("Parada na vaga permitida.")
} else {
    console.log("Parada na vaga negada.")       
}

//feito