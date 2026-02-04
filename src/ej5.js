const btnSum = document.getElementById("btnSum");
const btnSub = document.getElementById("btnSub");
const btnMult = document.getElementById("btnMult");
const btnDiv = document.getElementById("btnDiv");
const calcArea = document.getElementById("calcArea");

const calculator = (operation) => {
  const num1 = parseInt(document.getElementById("num1").value);
  const num2 = parseInt(document.getElementById("num2").value);
  let result = 0;
  if (num1 === "" || num2 === "") {
    alert("Campo numerico vacio, inserte número");
  } else {
    if (operation === "sum") {
      result = num1 + num2;
    } else if (operation === "sub") {
      result = num1 - num2;
    } else if (operation === "mult") {
      result = num1 * num2;
    } else if (operation === "div") {
      if (num2 === 0) {
        alert("El num 2 (Divisor) no puede ser 0");
        return;
      } else {
        result = num1 / num2;
      }
    }
    const area = document.createElement("p");
    area.textContent = `Resultado: ${result}`;
    calcArea.appendChild(area);
  }
};

btnSum.addEventListener("click", () => {
  calculator("sum");
});
btnSub.addEventListener("click", () => {
  calculator("sub");
});
btnMult.addEventListener("click", () => {
  calculator("mult");
});
btnDiv.addEventListener("click", () => {
  calculator("div");
});
