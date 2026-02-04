const changerButton = document.querySelector("#changerButton");

const randomColor = (alpha = 1) => {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgba(${r}, ${g}, ${b},${alpha})`;
};
changerButton.addEventListener("click", (e) => {
  document.body.style.backgroundColor = randomColor(0.5);
});
