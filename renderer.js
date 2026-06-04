let estudiantes = [];

const form = document.getElementById("formEstudiante");
const tabla = document.querySelector("#tablaEstudiantes tbody");
const buscar = document.getElementById("buscar");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const cuenta = document.getElementById("cuenta").value.trim();
  const nombre = document.getElementById("nombre").value.trim();
  const asignatura = document.getElementById("asignatura").value.trim();
  const p1 = parseFloat(document.getElementById("parcial1").value);
  const p2 = parseFloat(document.getElementById("parcial2").value);
  const p3 = parseFloat(document.getElementById("parcial3").value);

  if (!cuenta || !nombre || !asignatura || isNaN(p1) || isNaN(p2) || isNaN(p3)) {
    alert("Todos los campos son obligatorios.");
    return;
  }

  if (p1 < 0 || p1 > 100 || p2 < 0 || p2 > 100 || p3 < 0 || p3 > 100) {
    alert("Las notas deben estar entre 0 y 100.");
    return;
  }

  const promedio = ((p1 + p2 + p3) / 3).toFixed(2);
  const estado = promedio >= 70 ? "Aprobado" : "Reprobado";

  estudiantes.push({ cuenta, nombre, asignatura, p1, p2, p3, promedio, estado });
  actualizarTabla();
  form.reset();
});

function actualizarTabla() {
  tabla.innerHTML = "";
  let aprobados = 0, reprobados = 0, sumaPromedios = 0;

  estudiantes.forEach((est, index) => {
    sumaPromedios += parseFloat(est.promedio);
    if (est.estado === "Aprobado") aprobados++;
    else reprobados++;

    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${est.cuenta}</td>
      <td>${est.nombre}</td>
      <td>${est.asignatura}</td>
      <td>${est.p1}</td>
      <td>${est.p2}</td>
      <td>${est.p3}</td>
      <td>${est.promedio}</td>
      <td>${est.estado}</td>
      <td>
        <button onclick="editar(${index})">Editar</button>
        <button onclick="eliminar(${index})">Eliminar</button>
      </td>
    `;
    tabla.appendChild(fila);
  });

  document.getElementById("contador").textContent = estudiantes.length;
  document.getElementById("aprobados").textContent = aprobados;
  document.getElementById("reprobados").textContent = reprobados;
  document.getElementById("promGeneral").textContent = estudiantes.length ? (sumaPromedios / estudiantes.length).toFixed(2) : 0;
}

function eliminar(index) {
  estudiantes.splice(index, 1);
  actualizarTabla();
}

function editar(index) {
  const est = estudiantes[index];
  document.getElementById("cuenta").value = est.cuenta;
  document.getElementById("nombre").value = est.nombre;
  document.getElementById("asignatura").value = est.asignatura;
  document.getElementById("parcial1").value = est.p1;
  document.getElementById("parcial2").value = est.p2;
  document.getElementById("parcial3").value = est.p3;
  estudiantes.splice(index, 1);
  actualizarTabla();
}

buscar.addEventListener("input", () => {
  const filtro = buscar.value.toLowerCase();
  tabla.innerHTML = "";
  estudiantes.filter(est => est.nombre.toLowerCase().includes(filtro))
    .forEach((est, index) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${est.cuenta}</td>
        <td>${est.nombre}</td>
        <td>${est.asignatura}</td>
        <td>${est.p1}</td>
        <td>${est.p2}</td>
        <td>${est.p3}</td>
        <td>${est.promedio}</td>
        <td>${est.estado}</td>
        <td>
          <button onclick="editar(${index})">Editar</button>
          <button onclick="eliminar(${index})">Eliminar</button>
        </td>
      `;
      tabla.appendChild(fila);
    });
});