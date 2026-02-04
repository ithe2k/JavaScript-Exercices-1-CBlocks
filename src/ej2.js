const counterButton = document.querySelector("#counterButton");
const counter = document.querySelector("#counter");
let counterValue = 0;
counterButton.addEventListener("click", () => {
  counterValue += 1;
  counter.textContent = counterValue;
});
