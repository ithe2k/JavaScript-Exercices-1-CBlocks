const area = document.querySelector("#area");
const wCounter = document.querySelector("#wCounter");
const chCounter = document.querySelector("#chCounter");

area.addEventListener("input", () => {
  const text = area.value.trim();

  const onlyCh = area.value.replace(/\s+/g, "").length;
  chCounter.textContent = onlyCh;

  if (text === "") {
    wCounter.textContent = 0;
  } else if (text.length > 2) {
    const words = text.split(/\s+/);
    wCounter.textContent = words.length;
  }
});
