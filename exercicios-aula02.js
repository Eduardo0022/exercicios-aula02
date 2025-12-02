// EXERCÍCIO 1: CALCULADORA SIMPLES

const somar = (a, b) => a + b;
const subtrair = (a, b) => a - b;
const multiplicar = (a, b) => a * b;

const dividir = (a, b) => {
    if (b === 0) {
        return "Erro: divisão por zero";
    }
    return a / b;
};

// Testes:
console.log("=== EXERCÍCIO 1 ===");
console.log(somar(5, 3));           
console.log(subtrair(10, 4));       
console.log(multiplicar(3, 7));     
console.log(dividir(15, 3));        
console.log(dividir(10, 0));        



// EXERCÍCIO 2: CLASSIFICAÇÃO DE IDADE

function classificarIdade(idade) {
    if (idade < 0) {
        return "Idade inválida";
    } else if (idade <= 12) {
        return "Criança";
    } else if (idade <= 17) {
        return "Adolescente";
    } else if (idade <= 64) {
        return "Adulto";
    } else {
        return "Idoso";
    }
}

// Testes:
console.log("\n=== EXERCÍCIO 2 ===");
console.log(classificarIdade(-5));   
console.log(classificarIdade(8));    
console.log(classificarIdade(15));   
console.log(classificarIdade(30));   
console.log(classificarIdade(70));   



// EXERCÍCIO 3: TABUADA

function exibirTabuada(numero, ate = 10) {
    console.log(`Tabuada do ${numero}:`);

    for (let i = 1; i <= ate; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }
}

// Testes:
console.log("\n=== EXERCÍCIO 3 ===");
exibirTabuada(7);



/* EXERCÍCIO 4: CONTADOR DE PARES E ÍMPARES */

function contarParesImpares(numeros) {
    let pares = 0;
    let impares = 0;

    for (const numero of numeros) {
        if (numero % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
    }

    return { pares, impares };
}

// Testes:
console.log("\n=== EXERCÍCIO 4 ===");
console.log(contarParesImpares([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
console.log(contarParesImpares([2, 4, 6, 8]));
console.log(contarParesImpares([1, 3, 5, 7, 9]));



/* EXERCÍCIO 5: VALIDADOR DE SENHA (BÔNUS) */

function validarSenha(senha) {
    const temTamanho = senha.length >= 8;
    const temMaiuscula = senha !== senha.toLowerCase();
    const temMinuscula = senha !== senha.toUpperCase();
    const temNumero = /\d/.test(senha);

    return temTamanho && temMaiuscula && temMinuscula && temNumero;
}

// Testes:
console.log("\n=== EXERCÍCIO 5 (BÔNUS) ===");
console.log(validarSenha("Abc12345"));
console.log(validarSenha("abc12345"));
console.log(validarSenha("ABC12345"));
console.log(validarSenha("AbcDefgh"));
console.log(validarSenha("Abc123"));



/* EXERCÍCIO 6: CONVERSOR DE TEMPERATURA (BÔNUS) */

const arredondar = (n) => Math.round(n * 100) / 100;

function celsiusParaFahrenheit(celsius) {
    return arredondar(celsius * 9/5 + 32);
}

function fahrenheitParaCelsius(fahrenheit) {
    return arredondar((fahrenheit - 32) * 5/9);
}

function celsiusParaKelvin(celsius) {
    return arredondar(celsius + 273.15);
}

// Testes:
console.log("\n=== EXERCÍCIO 6 (BÔNUS) ===");
console.log(celsiusParaFahrenheit(0));      
console.log(celsiusParaFahrenheit(100));    
console.log(fahrenheitParaCelsius(32));     
console.log(fahrenheitParaCelsius(212));    
console.log(celsiusParaKelvin(0));          
console.log(celsiusParaKelvin(100));        


