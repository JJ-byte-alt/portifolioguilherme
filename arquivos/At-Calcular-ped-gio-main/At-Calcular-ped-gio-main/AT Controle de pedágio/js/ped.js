function calcular(event) {
    event.preventDefault();
    let placa = document.getElementById("placa").value;


    let horaA = document.getElementById("horaA").value;
    let horaB = document.getElementById("horaB").value;


    function horaParaDecimal(horaStr) {
        const [horas, minutos] = horaStr.split(":").map(Number);
        return horas + minutos / 60;
    }

   
    let tempo1 = horaParaDecimal(horaA);
    let tempo2 = horaParaDecimal(horaB);

    let distancia = 120;
    let desconto = 0;
    let pedagio = 20;

    let tempoGasto = tempo2 - tempo1;

 
    if (isNaN(tempo1) || isNaN(tempo2) || tempoGasto <= 0) {
        alert("Por favor, insira horários válidos (Hora B deve ser maior que Hora A).");
        return;
    }

    let velo_media = distancia / tempoGasto;

 
    if (velo_media <= 60) {
        desconto = 15;
    } else if (velo_media <= 100) {
        desconto = 10;
    } else {
        desconto = 0;
    }

    let valor_final = pedagio - (pedagio * desconto / 100);
    let final0 = document.getElementById("resultado");

    final0.innerHTML = `
        <p><strong>Placa do carro:</strong> ${placa}</p>
        <p><strong>Hora de entrada:</strong> ${horaA}</p>
        <p><strong>Hora de saída:</strong> ${horaB}</p>
        <p><strong>Tempo gasto no percurso:</strong> ${tempoGasto.toFixed(2)} horas</p>
        <p><strong>Velocidade média:</strong> ${velo_media.toFixed(2)} km/h</p>
        <p><strong>Desconto aplicado:</strong> ${desconto}%</p>
        <p><strong>Valor a pagar:</strong> R$ ${valor_final.toFixed(2)}</p>
    `;
}
function relatorio(evente){
    evente.preventDefault();
 let menor_velo=0
let maior_velo= 100
 var media_velo=70.5
 var total_valores= 1500.00
var inicio= "05:00"
var fim= "23:00"

let final1 = document.getElementById("relatorio");
final1.innerHTML = `
        <p><strong>Velocidade mínima registrada:</strong> ${menor_velo} km/h</p>
        <p><strong>Velocidade máxima registrada:</strong> ${maior_velo} km/h</p>
        <p><strong>Velocidade média dos veículos:</strong> ${media_velo} km/h</p>
        <p><strong>Total arrecadado com pedágios:</strong> R$ ${total_valores.toFixed(2)}</p>
        <p><strong>Horário de funcionamento do pedágio:</strong> ${inicio} às ${fim}</p>
    `;


}




