function calcularHotel() {
  const diaria = 760.00;

  // Sorteia de 1 a 30
  const dias = Math.floor(Math.random() * 30) + 1;

  let taxaServico = 0;

  if (dias > 15) {
    taxaServico = 185.50;
  } else if (dias === 15) {
    taxaServico = 216.00;
  } else {
    taxaServico = 248.00;
  }

  const totalDiarias = dias * diaria;
  const totalTaxa = dias * taxaServico;
  const totalGeral = totalDiarias + totalTaxa;

  console.log("Total de diárias:", dias);
  console.log("Valor total das diárias: R$", totalDiarias.toFixed(2));
  console.log("Total da taxa de serviço: R$", totalTaxa.toFixed(2));
  console.log("Total geral da conta: R$", totalGeral.toFixed(2));
}