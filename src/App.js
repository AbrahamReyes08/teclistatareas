import logo from "./logo.svg";
import "./App.css";
import icono from "./images/3789946.png";
import Formulario from "./components/Formulario";
import Lista from "./components/Lista";

function App() {
  return (
    <div className="App">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          margin: "20px",
          padding: "10px",
        }}
      >
        <img src={icono} className="App-logo" alt="logo" />
        Lista de Tareas
      </div>

      <Formulario />
      <Lista />
    </div>
  );
}

export default App;
