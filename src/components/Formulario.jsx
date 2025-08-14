import react from "react";
import Lista from "./Lista";

function Formulario() {
  return (
    <div style={{ padding: 20, margin: "20px" }}>
      <h2>Formulario de Tareas</h2>
      <form>
        <input type="text" placeholder="Nombre de la tarea" />
        <button onClick={Lista.nuevaTarea}>Agregar Tarea</button>
      </form>
    </div>
  );
}

export default Formulario;
