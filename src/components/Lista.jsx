import react from "react";
import React, { useState } from "react";
import Formulario from "./Formulario";

function Lista() {
  const [newName, setNewName] = useState("");

  const tareas = [
    { nombre: "Tarea 1" },
    { nombre: "Tarea 2" },
    { nombre: "Tarea 3" },
    { nombre: "Tarea 4" },
  ];

  const nuevaTarea = () => {
    if (newName.trim() !== "") {
      tareas.push({ nombre: newName });
      setCont(tareas.length);
      setNewName("");
    }
  };

  const [cont, setCont] = useState(tareas.length);

  return (
    <div className="lista-tareas">
      <h2>Lista de Tareas</h2>
      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>
            {tarea.nombre}
            <button onclick={""}> Borrar </button>
          </li>
        ))}
      </ul>

      <div>
        <p>Total de tareas: {cont} </p>
      </div>
    </div>
  );
}

export default Lista;
