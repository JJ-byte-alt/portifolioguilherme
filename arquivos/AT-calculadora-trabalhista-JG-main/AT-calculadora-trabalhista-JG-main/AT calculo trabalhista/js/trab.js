function calcular() {
    
    event.preventDefault();
  
    
    let nome = document.getElementById("nome").value;
    let dependentes = parseInt(document.getElementById("dependentes").value);
    let horasTrabalhadas = parseFloat(document.getElementById("horasTrabalhadas").value);
    let valorHora = parseFloat(document.getElementById("valorHora").value);
    let horasExtras = parseFloat(document.getElementById("horasExtras").value);
    let valorHoraExtra = parseFloat(document.getElementById("valorHoraExtra").value);
    let valeTransporte = document.getElementById("valeTransporte").checked;
    let planoSaude = document.getElementById("planoSaude").checked;
    let beneficios = document.getElementById("beneficios").checked;
  
   
    let salarioBase = horasTrabalhadas * valorHora;
    let valorExtras = horasExtras * valorHoraExtra;
    let salarioBruto = salarioBase + valorExtras;
  
  
    let descontoINSS = 0;
    if (salarioBruto <= 1518.00) {
      descontoINSS = salarioBruto * 0.075;
    } else if (salarioBruto <= 2793.88) {
      descontoINSS = salarioBruto * 0.09;
    } else if (salarioBruto <= 4190.83) {
      descontoINSS = salarioBruto * 0.12;
    } else {
      descontoINSS = salarioBruto * 0.14;
    }
  

    let baseIR = salarioBruto - descontoINSS - (dependentes * 189.59);
    let descontoIRRF = 0;
  
    if (baseIR <= 2112.00) {
      descontoIRRF = 0;
    } else if (baseIR <= 2826.65) {
      descontoIRRF = baseIR * 0.075 - 158.40;
    } else if (baseIR <= 3751.05) {
      descontoIRRF = baseIR * 0.15 - 370.40;
    } else if (baseIR <= 4664.68) {
      descontoIRRF = baseIR * 0.225 - 651.73;
    } else {
      descontoIRRF = baseIR * 0.275 - 884.96;
    }
  
   
    let descontoVale = valeTransporte ? salarioBruto * 0.06 : 0;
    let descontoPlano = planoSaude ? 200 : 0;
  
   
    let bonusBeneficio = beneficios ? 150 : 0;
  
    
    let salarioLiquido = salarioBruto - descontoINSS - descontoIRRF - descontoVale - descontoPlano + bonusBeneficio;
  
    
    let resultado = `
      <h3>Resumo do Cálculo</h3>
      <p><strong>Nome:</strong> ${nome}</p>
      <p><strong>Salário Base:</strong> R$ ${salarioBase.toFixed(2)}</p>
      <p><strong>Horas Extras:</strong> R$ ${valorExtras.toFixed(2)}</p>
      <p><strong>Salário Bruto:</strong> R$ ${salarioBruto.toFixed(2)}</p>
      <p><strong>Desconto INSS:</strong> R$ ${descontoINSS.toFixed(2)}</p>
      <p><strong>Desconto IRRF:</strong> R$ ${descontoIRRF.toFixed(2)}</p>
      <p><strong>Vale Transporte:</strong> R$ ${descontoVale.toFixed(2)}</p>
      <p><strong>Plano de Saúde:</strong> R$ ${descontoPlano.toFixed(2)}</p>
      <p><strong>Bônus Benefícios:</strong> R$ ${bonusBeneficio.toFixed(2)}</p>
      <hr>
      <p><strong>Salário Líquido:</strong> R$ ${salarioLiquido.toFixed(2)}</p>
    `;
  
    document.getElementById("resultado").innerHTML = resultado;
  }