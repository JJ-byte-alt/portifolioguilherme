function calcular(id1, id2, finalid) {
  const num1 = Number.parseFloat(document.getElementById(id1).value);
  const num2 = Number.parseFloat(document.getElementById(id2).value);
  const res = document.getElementById(finalid);

  switch (finalid) {
    case "vm_res":
      if (num2 < 0) {
        res.innerHTML = "Resultado: Tempo inválido!";
        break;
      }

      res.innerHTML = `Resultado: ${num1 / num2} m/s`;
      break;
    case "fr_res":
      if (num1 < 0) {
        res.innerHTML = "Resultado: Massa inválida!";
        break;
      }

      res.innerHTML = `Resultado: ${num1 * num2} N`;
      break;
    case "ec_res":
      if (num2 < 0) {
        res.innerHTML = "Resultado: Velocidade inválida!";
        break;
      }

      res.innerHTML = `Resultado: ${0.5 * num1 * (num2 * num2)} J`;
      break;
    case "pm_res":
      if (num2 < 0) {
        res.innerHTML = "Resultado: Tempo inválido!";
        break;
      }

      res.innerHTML = `Resultado: ${num1 / num2} W`;
      break;
    case "p_res":
      if (num2 < 0) {
        res.innerHTML = "Resultado: Área inválida!";
        break;
      }

      res.innerHTML = `Resultado: ${num1 / num2} Pa`;
      break;
    default:
      window.alert("O QUE DIABOS TU FEZ?!");
      break;
  }
}
