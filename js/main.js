const formTurno = document.getElementById("formTurno");
const tablaTurnos = document.getElementById("tablaTurnos");
let turnos = JSON.parse(localStorage.getItem("turnos")) || [];

function crearTurno(nombre, dia, horario) {
  return { nombre, dia, horario };
}

function mostrarTurnoEnTabla(turno) {
  const fila = document.createElement("tr");
  fila.innerHTML = `
    <td>${turno.nombre}</td>
    <td>${turno.dia}</td>
    <td>${turno.horario}</td>
  `;
  tablaTurnos.appendChild(fila);
}

function actualizarLocalStorage() {
  localStorage.setItem("turnos", JSON.stringify(turnos));
}

formTurno.addEventListener("submit", function (e) {
  e.preventDefault();
  const nombre = document.getElementById("nombrePaciente").value.trim();
  const dia = document.getElementById("dia").value.trim();
  const horario = document.getElementById("horario").value;

  if (nombre && dia && horario) {
    const nuevoTurno = crearTurno(nombre, dia, horario);
    turnos.push(nuevoTurno);
    actualizarLocalStorage();
    mostrarTurnoEnTabla(nuevoTurno);
    formTurno.reset();
  } else {
    alert("Por favor, completá todos los campos.");
  }
});

// tabla 
turnos.forEach(mostrarTurnoEnTabla);
