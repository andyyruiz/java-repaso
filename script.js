document.querySelector("form").addEventListener("submit", function(event) {
  event.preventDefault();

  let numero = parseInt(document.getElementById("numero").value);
  let salida = "";
  let suma = 0;

  if (numero >= 1 && numero <= 10) {
    for (let i = 1; i <= 10; i++) {
      let resultado = numero * i;
      salida += `${numero} x ${i} = ${resultado}<br>`;
      suma += resultado;
    }
    salida += `Suma total: ${suma}`;
    document.getElementById("resultado").innerHTML = salida;
  } else {
    alert("resultado")=" el número debe estar entre 1 y 10.";
  }
});
