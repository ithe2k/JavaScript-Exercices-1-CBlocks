const textArea = document.getElementById("area");
const insertButton = document.getElementById("btn");
const list = document.querySelector("#list");

insertButton.addEventListener("click", () => {
  if (textArea.value.trim() !== "") {
    let item = document.createElement("li");
    let xBtn = document.createElement("button");
    xBtn.textContent = "X";
    xBtn.className = "delete-btn";

    let textSpan = document.createElement("span");
    textSpan.textContent = textArea.value;

    item.appendChild(textSpan);
    item.appendChild(xBtn);

    xBtn.addEventListener("click", () => {
      item.remove();
    });

    list.appendChild(item);
    textArea.value = "";
  }
});
