let segundos = 0;
let intervalo = null;
let activo = false;
const btnIniciar = document.getElementById("start");
const btnPausar = document.getElementById("stop");
const btnReiniciar = document.getElementById("restart");

const actividadDelDisplay = () => {
  let hora = Math.floor(segundos / 3600);
  let minuto = Math.floor((segundos % 3600) / 60);
  let segundo = segundos % 60;
  let horaStr = String(hora).padStart(2, "0");
  let minutoStr = String(minuto).padStart(2, "0");
  let segundoStr = String(segundo).padStart(2, "0");

  document.getElementById("display").textContent =
    `${horaStr}:${minutoStr}:${segundoStr}`;
};

btnIniciar.addEventListener("click", () => {
  if (!activo) {
    activo = true;
    intervalo = setInterval(() => {
      segundos++;
      actividadDelDisplay();
    }, 1000);
  }
});
btnPausar.addEventListener("click", () => {
  clearInterval(intervalo);
  activo = false;
});
btnReiniciar.addEventListener("click", () => {
  clearInterval(intervalo);
  activo = false;
  segundos = 0;
  actividadDelDisplay();
});
