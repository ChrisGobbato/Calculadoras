function calcularIMC() {
  const peso = parseFloat(document.getElementById("imc-peso").value);
  const alturaCm = parseFloat(document.getElementById("imc-altura").value);
  const resultado = document.getElementById("imc-resultado");

  if (isNaN(peso) || isNaN(alturaCm) || peso <= 0 || alturaCm <= 0) {
    resultado.innerHTML = ""; 
    return;
  }

  const altura = alturaCm / 100; 
  const imc = peso / (altura * altura);

  let classificacao = "";
  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc < 25) {
    classificacao = "Peso normal";
  } else if (imc < 30) {
    classificacao = "Sobrepeso";
  } else if (imc < 35) {
    classificacao = "Obesidade grau I";
  } else if (imc < 40) {
    classificacao = "Obesidade grau II";
  } else {
    classificacao = "Obesidade grau III";
  }

  resultado.innerHTML =
    "Seu IMC é <strong>" + imc.toFixed(2).replace(".", ",") + "</strong><br>" +
    "Classificação: " + classificacao;
}

function calcularTMB() {
  const sexo = document.getElementById("tmb-sexo").value;
  const peso = parseFloat(document.getElementById("tmb-peso").value);
  const altura = parseFloat(document.getElementById("tmb-altura").value);
  const idade = parseInt(document.getElementById("tmb-idade").value);
  const resultado = document.getElementById("tmb-resultado");

  if (isNaN(peso) || isNaN(altura) || isNaN(idade) || peso <= 0 || altura <= 0 || idade <= 0) {
    resultado.innerHTML = ""; 
    return;
  }

  let tmb = 0;
  if (sexo === "masculino") {
    tmb = 66.5 + (13.75 * peso) + (5.003 * altura) - (6.755 * idade);
  } else {
    tmb = 655.1 + (9.563 * peso) + (1.850 * altura) - (4.676 * idade);
  }

  resultado.innerHTML =
    "Sua taxa metabólica basal é de <strong>" + Math.round(tmb) + " kcal por dia</strong>.<br>" +
    "Essa é a energia que o corpo gasta só para se manter em repouso.";
}

function formatarReais(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calcularINSS(salario) {
  const teto = 8475.55;

  if (salario > teto) {
    salario = teto;
  }

  if (salario <= 1621.00) {
    return salario * 0.075;
  } else if (salario <= 2902.84) {
    return salario * 0.09 - 24.32;
  } else if (salario <= 4354.27) {
    return salario * 0.12 - 111.40;
  } else {
    return salario * 0.14 - 198.49;
  }
}

function calcularIRRF(bruto, baseCalculo) {
  let imposto = 0;

  if (baseCalculo <= 2428.80) {
    imposto = 0;
  } else if (baseCalculo <= 2826.65) {
    imposto = baseCalculo * 0.075 - 182.16;
  } else if (baseCalculo <= 3751.05) {
    imposto = baseCalculo * 0.15 - 394.16;
  } else if (baseCalculo <= 4664.68) {
    imposto = baseCalculo * 0.225 - 675.49;
  } else {
    imposto = baseCalculo * 0.275 - 908.73;
  }

  if (bruto <= 5000) {
    imposto = 0;
  } else if (bruto <= 7350) {
    imposto = imposto - (978.62 - 0.133145 * bruto);
  }

  if (imposto < 0) {
    imposto = 0;
  }

  return imposto;
}

function calcularSalario() {
  const bruto = parseFloat(document.getElementById("sal-bruto").value);
  let dependentes = parseInt(document.getElementById("sal-dependentes").value);
  const resultado = document.getElementById("sal-resultado");

  if (isNaN(bruto) || bruto <= 0) {
    resultado.innerHTML = ""; 
    return;
  }

  if (isNaN(dependentes) || dependentes < 0) {
    dependentes = 0;
  }

  const inss = calcularINSS(bruto);

  let deducoes = inss + dependentes * 189.59;

  if (deducoes < 607.20) {
    deducoes = 607.20;
  }

  const baseIR = bruto - deducoes;
  const irrf = calcularIRRF(bruto, baseIR);
  const liquido = bruto - inss - irrf;

  resultado.innerHTML =
    "Salário bruto: " + formatarReais(bruto) + "<br>" +
    "Desconto do INSS: - " + formatarReais(inss) + "<br>" +
    "Desconto do IRRF: - " + formatarReais(irrf) + "<br>" +
    "<strong>Salário líquido: " + formatarReais(liquido) + "</strong>";
}