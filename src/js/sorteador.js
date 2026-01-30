function sortear() {
  const input = document.getElementById("lista").value;
  const tipo = document.querySelector('input[name="tipo"]:checked').value;

  let itens = input
    .split(",")
    .map(i => i.trim())
    .filter(i => i);

  if (itens.length === 0) {
    alert("Informe nomes ou números separados por vírgula.");
    return;
  }

  if (tipo === "numero") {
    itens = itens.filter(i => !isNaN(i));
    if (itens.length === 0) {
      alert("Informe apenas números para este tipo de sorteio.");
      return;
    }
  }

  const sorteado = itens[Math.floor(Math.random() * itens.length)];

  document.getElementById("resultado").innerHTML =
    `🎉 Resultado do sorteio:<br><strong>${sorteado}</strong>`;
}
