let entrada = document.getElementById("entrada");
let salida = document.getElementById("salida");

entrada.addEventListener("input", () => {
  let texto = entrada.value;
  if (texto.length === 0) {
    salida.textContent = "Vacio";
  } else {
    salida.textContent = texto;
  }
});
