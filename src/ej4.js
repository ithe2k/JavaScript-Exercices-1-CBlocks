const area = document.querySelector("#area");
const list = document.querySelector("#prelist");

area.addEventListener("keyup", () => {
  const textUser = area.value.toLowerCase();

  for (let i = 0; i < list.children.length; i++) {
    const element = list.children[i];
    const textElement = element.textContent.toLowerCase();

    if (textUser !== "" && textElement.includes(textUser)) {
      element.style.color = "black";
    } else if (textUser === "") {
      element.style.color = "black";
    } else {
      element.style.color = "white";
    }
  }
});
