const formTurno = document.getElementById("formTurno");
const tablaTurnos = document.getElementById("tablaTurnos");
const btnVaciar = document.getElementById("vaciarTurnos");

let turnos = JSON.parse(localStorage.getItem("turnos")) || [];

// CREAR
function crearTurno(nombre, dia, horario) {
  return { id: Date.now(), nombre, dia, horario };
}

// MOSTRAR LOS TURNOS
function mostrarTurnos() {
  tablaTurnos.innerHTML = "";
  turnos.forEach(turno => {
    
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${turno.nombre}</td>
      <td>${turno.dia}</td>
      <td>${turno.horario}</td>
      <td>
        
        <button onclick="eliminarTurno(${turno.id})">Eliminar</button>
      </td>
    `;
    tablaTurnos.appendChild(fila);
  });
}

//Locals
function actualizarLocalStorage() {
  localStorage.setItem("turnos", JSON.stringify(turnos));
}


formTurno.addEventListener("submit", function (e) {
  e.preventDefault();
  const nombre = document.getElementById("nombrePaciente").value.trim();
  const dia = document.getElementById("dia").value;
  const horario = document.getElementById("horario").value;

  if (!nombre || !dia || !horario) {
    Swal.fire("Error", "Por favor, completá todos los campos.", "error");
    return;
  }

  
  if (horario < "08:00" || horario > "20:00") {
    Swal.fire("Horario inválido", "Los turnos deben estar entre las 08:00 y las 20:00 hs.", "warning");
    return;
  }

    const [hora, minutos] = horario.split(":");
  if (minutos !== "00") {
    Swal.fire("Turno inválido", "Los turnos deben ser cada 1 hora exacta (ej: 09:00, 10:00).", "error");
    return;
  }

//validar los turnos
  const ocupado = turnos.some(turno => turno.dia === dia && turno.horario === horario);
  if (ocupado) {
    Swal.fire("Turno ocupado", "Ya existe un turno en ese día y horario.", "error");
    return;
  }

  const nuevoTurno = crearTurno(nombre, dia, horario);
  turnos.push(nuevoTurno);
  actualizarLocalStorage();
  mostrarTurnos();
  formTurno.reset();

  Swal.fire("Turno agregado", "El turno fue registrado con éxito.", "success");
});

//eliminar
function eliminarTurno(id) {
  Swal.fire({
    title: "¿Eliminar turno?",
    text: "Esta acción no se puede deshacer",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar"
  }).then(result => {
    if (result.isConfirmed) {
      turnos = turnos.filter(turno => turno.id !== id);
      actualizarLocalStorage();
      mostrarTurnos();
      Swal.fire("Eliminado", "El turno fue eliminado.", "success");
    }
  });
}



// Vaciar 
btnVaciar.addEventListener("click", () => {
  Swal.fire({
    title: "¿Vaciar agenda?",
    text: "Se eliminarán todos los turnos guardados.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, vaciar",
    cancelButtonText: "Cancelar"
  }).then(result => {
    if (result.isConfirmed) {
      turnos = [];
      actualizarLocalStorage();
      mostrarTurnos();
      Swal.fire("Agenda vacía", "Se eliminaron todos los turnos.", "success");
    }
  });
});

// Json
async function cargarTurnosIniciales() {
  try {
    const res = await fetch("data/turnos.json");
    if (!res.ok) throw new Error("Error al cargar turnos");
    const datos = await res.json();

    
    if (turnos.length === 0) {
      turnos = datos;
      actualizarLocalStorage();
      mostrarTurnos();
    }
  } catch (error) {
    console.error("No se pudieron cargar los turnos iniciales:", error);
  }
}


cargarTurnosIniciales();
mostrarTurnos();
