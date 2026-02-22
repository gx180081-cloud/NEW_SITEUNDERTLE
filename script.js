function rolarDados(qtd, faces) {
  let resultados = [];
  for (let i = 0; i < qtd; i++) {
    resultados.push(Math.floor(Math.random() * faces) + 1);
  }
  return resultados;
}

function rolar(atributo) {
  // Defina os bônus de cada atributo
  const bonus = {
    "FORÇA": 3,
    "INTELECTO": 2,
    "AGILIDADE": 1,
    "PRESENÇA": 0,
    "VIGOR": 4
  };

  // Rola 2d20 e pega o maior
  let dados = rolarDados(2, 20);
  let maior = Math.max(...dados);

  // Soma o bônus do atributo
  let total = maior + bonus[atributo];

  document.getElementById("resultado").innerHTML =
    `<strong>${atributo}</strong> rolou 🎲 ${dados.join(", ")} → 
     maior = ${maior} + bônus (${bonus[atributo]}) = <span style="font-size:28px">${total}</span>`;
}
