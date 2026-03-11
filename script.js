// FINAL EVALUATION – STUDENT GRADE SYSTEM
// 1. Crear un array llamado grades con al menos 6 notas.
// 2. Crear un array llamado teachers con nombres de profesores.
// 3. Crear un array llamado subjects con materias.
// 4. Obtener los siguientes elementos del HTML:
// gradeInput
// output
// showGradesBtn
// averageBtn
// searchGradeBtn
// teachersBtn
// bestGradeBtn
// Helpers para limpiar y agregar líneas al output
// Asignar eventos a botones
//------------------------------------------------



// FUNCTION 1 – showGrades
//------------------------------------------------
// Mostrar todas las notas.
//
// Pasos:
// limpiar output
// usar un for para recorrer el array grades
// crear un div por cada nota
// mostrar cada nota dentro del output


//------------------------------------------------
// FUNCTION 2 – calculateAverage
//------------------------------------------------
// Calcular el promedio de las notas.
//
// Pasos:
// limpiar output
// crear variable total = 0
// recorrer grades con un loop
// sumar cada nota usando total +=
// calcular el promedio
// mostrar el promedio en pantalla


//------------------------------------------------
// FUNCTION 3 – searchGrade
//------------------------------------------------
// Verificar si una nota existe en el array.
//
// Pasos:
// limpiar output
// obtener valor del input
// crear variable found = false
// recorrer grades con un loop
// si alguna nota es igual al valor del input
// cambiar found a true
// al final mostrar:
// "Grade found" o "Grade not found"


//------------------------------------------------
// FUNCTION 4 – showTeachers
//------------------------------------------------
// Mostrar profesores con su materia.
//
// Pasos:
// limpiar output
// usar un loop
// crear un div por cada profesor
// mostrar cada teacher junto a su materia
// Ejemplo: "Teacher [Victor] - Materia [Ingles]"


//------------------------------------------------
// FUNCTION 5 – highestGrade
//------------------------------------------------
// Encontrar la nota más alta.
//
// Pasos:
// limpiar output
// crear variable highest = grades[0] (asignamos el primer valor como nota mayor)
// recorrer cada nota de grades con un loop
// si la nota es mayor que highest
// actualizar highest con ese elemento del array
// mostrar la nota más alta





let grades = [10, 8, 7, 9, 6, 10, 5, 8];
let teachers = ["Victor", "María", "Carlos", "Ana", "Jorge", "Sofía"];
let subjects = ["Inglés", "Matemáticas", "Lenguaje", "Ciencias", "Historia", "Computación"];


let gradeInput = document.getElementById("gradeInput");
let output = document.getElementById("output");

let showGradesBtn = document.getElementById("showGradesBtn");
let averageBtn = document.getElementById("averageBtn");
let searchGradeBtn = document.getElementById("searchGradeBtn");
let teachersBtn = document.getElementById("teachersBtn");
let bestGradeBtn = document.getElementById("bestGradeBtn");


function clearOutput() {
  output.innerHTML = "";
}
function addLine(text) {
  const div = document.createElement("div");
  div.textContent = text;
  output.appendChild(div);
}



showGradesBtn.addEventListener("click", showGrades);
averageBtn.addEventListener("click", calculateAverage);
searchGradeBtn.addEventListener("click", searchGrade);
teachersBtn.addEventListener("click", showTeachers);
bestGradeBtn.addEventListener("click", highestGrade);


function showGrades() {
  clearOutput();

  if (grades.length === 0) {
    addLine("No hay notas registradas.");
    return;
  }

  for (let i = 0; i < grades.length; i++) {
    const div = document.createElement("div");
    div.textContent = "Nota {i + 1}: ${grades[i]}";
    output.appendChild(div);
  }
}



function calculateAverage() {
  clearOutput();

  if (grades.length === 0) {
    addLine("No hay notas para calcular el promedio.");
    return;
  }

  let total = 0;
  for (let i = 0; i < grades.length; i++) {
    total += grades[i];
  }

  const average = total / grades.length;
  addLine("Promedio:" [i]);
}


function searchGrade() {
  clearOutput();

  let value = Number(gradeInput.value);
  if (!Number.isFinite(value)) {
    addLine("Ingresá una nota válida para buscar.");
    return;
  }

  let found = false;
  for (let i = 0; i < grades.length; i++) {
    if (grades[i] === value) {
      found = true;
      break;
    }
  }

  if (found) {
    addLine("Grade found");
  } else {
    addLine("Grade not found");
  }
}



function showTeachers() {
  clearOutput();

  const count = Math.min(teachers.length, subjects.length);
  if (count === 0) {
    addLine("No hay docentes o materias registradas.");
    return;
  }

  for (let i = 0; i < count; i++) {
    const div = document.createElement("div");
    div.textContent = Teacher [${teachers[i]}] - Materia [${subjects[i]}];
    output.appendChild(div);
  }
}



function highestGrade() {
  clearOutput();

  if (grades.length === 0) {
    addLine("No hay notas registradas.");
    return;
  }


  let highest = grades[0];
  for (let i = 1; i < grades.length; i++) {
    if (grades[i] > highest) {
      highest = grades[i]

    }

 
  }

}



