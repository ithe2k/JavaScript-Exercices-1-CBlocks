const indicadorNum = document.querySelector("#number");
const btnGenerador = document.querySelector("#btnGen");
const generador = () => {
  const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const numeros = "0123456789";
  const especiales = "!@#$%^&*()_+-=[]{}|;:,.<>?";

  const todosLosCaracteres = letras + numeros + especiales;

  let resultado = "";

  for (let i = 0; i < indicadorNum.value; i++) {
    const posicionAleatoria = Math.floor(
      Math.random() * todosLosCaracteres.length,
    );
    resultado += todosLosCaracteres[posicionAleatoria];
  }

  return resultado;
};

btnGenerador.addEventListener("click", () => {
  if (indicadorNum.value < 4) {
    alert("La longitud de la contraseña debe ser superior a 3 caracteres");
    indicadorNum.value = "";
  } else {
    let contraseña = document.createElement("p");
    contraseña.textContent = `Contraseña generada: ${generador()}`;
    contraseña.style.color = "green";
    contraseña.style.fontSize = "20px";
    document.body.appendChild(contraseña);
    indicadorNum.value = "";
  }
});
