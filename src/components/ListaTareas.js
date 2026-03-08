import React from "react";

function ListaTareas() {

  const tareas = [
    "Tarea de matemáticas",
    "Ensayo de historia",
    "Investigación de ciencias"
  ];

  return (
    <div>
      <h2>Tareas</h2>

      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>{tarea}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListaTareas;