let completeResult = document.querySelector("#completeResult");
let pendinResult = document.querySelector("#pendinResult");
const addBtn = document.querySelector("#newTaskBtn");
const clearBtn = document.querySelector("#clearBtn");
const dashboard = document.querySelector("#dashboard");

const modal = document.createElement("div");
modal.id = "taskModal";
modal.style.display = "none";

const modalContent = document.createElement("div");

const modalHeader = document.createElement("h2");
modalHeader.textContent = "Nueva Tarea";

const closeBtn = document.createElement("span");
closeBtn.textContent = "X";

const newArea = document.createElement("textarea");
newArea.placeholder = "Escribe tu tarea aquí...";

const addTaskBtn = document.createElement("button");
addTaskBtn.textContent = "Añadir Tarea";

modalContent.appendChild(closeBtn);
modalContent.appendChild(modalHeader);
modalContent.appendChild(newArea);
modalContent.appendChild(addTaskBtn);
modal.appendChild(modalContent);
document.body.appendChild(modal);

function guardarTareas() {
  const tareas = [];
  const taskItems = dashboard.querySelectorAll(".task-item");

  taskItems.forEach((item) => {
    const texto = item.querySelector("span").textContent;
    const completada = item.querySelector('input[type="checkbox"]').checked;
    tareas.push({ texto, completada });
  });

  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function cargarTareas() {
  const tareasGuardadas = localStorage.getItem("tareas");

  if (tareasGuardadas) {
    const tareas = JSON.parse(tareasGuardadas);

    tareas.forEach((tarea) => {
      crearTarea(tarea.texto, tarea.completada);
    });

    actualizarContadores();
  }
}

function crearTarea(texto, completada = false) {
  const taskContainer = document.createElement("div");
  taskContainer.className = "task-item";

  const taskText = document.createElement("span");
  taskText.textContent = texto;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completada;

  checkbox.addEventListener("change", () => {
    actualizarContadores();
    guardarTareas();
  });

  taskContainer.appendChild(taskText);
  taskContainer.appendChild(checkbox);

  dashboard.appendChild(taskContainer);
}

function actualizarContadores() {
  const checkboxes = dashboard.querySelectorAll('input[type="checkbox"]');
  let completadas = 0;
  let pendientes = 0;

  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      completadas++;
    } else {
      pendientes++;
    }
  });

  completeResult.textContent = completadas;
  pendinResult.textContent = pendientes;
}

addBtn.addEventListener("click", () => {
  modal.style.display = "flex";
  newArea.value = "";
  newArea.focus();
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

addTaskBtn.addEventListener("click", () => {
  if (newArea.value.trim() !== "") {
    crearTarea(newArea.value.trim(), false);

    actualizarContadores();

    guardarTareas();

    modal.style.display = "none";
  } else {
    alert("Por favor, escribe una tarea");
  }
});

clearBtn.addEventListener("click", () => {
  const tareas = dashboard.querySelectorAll(".task-item");

  tareas.forEach((tarea) => {
    const checkbox = tarea.querySelector('input[type="checkbox"]');
    if (checkbox && checkbox.checked) {
      tarea.remove();
    }
  });

  actualizarContadores();
  guardarTareas();
});

cargarTareas();
