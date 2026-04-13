function sortearNumero() {
  const numero = Math.floor(Math.random() * 31); // 0 até 30

  console.log("Número Sorteado =", numero);

  let lista = [];
  let soma = 0;

  for (let i = 0; i <= numero; i++) {
    lista.push(i);
    soma += i;
  }

  console.log(lista.join(", "));
  console.log("Total da soma =", soma);
}