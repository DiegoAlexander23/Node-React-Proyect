import { useState } from "react";
import "./App.css";

function App() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [especialidad, setEspecialidad] = useState("");
  const [pacientes, setPacientes] = useState([]);

  const [modoEdicion, setModoEdicion] = useState(false);
  const [idPacienteEditando, setIdPacienteEditando] = useState(null);

  const guardarPaciente = () => {
    if (nombre.trim() === "" || edad.trim() === "" || especialidad.trim() === "") {
      alert("Completa todos los campos");
      return;
    }

    const nuevoPaciente = {
      id: Date.now(),
      nombre,
      edad,
      especialidad,
    };

    setPacientes([...pacientes, nuevoPaciente]);
    limpiarFormulario();
  };

  const eliminarPaciente = (id) => {
    const nuevaLista = pacientes.filter((paciente) => paciente.id !== id);
    setPacientes(nuevaLista);

    if (id === idPacienteEditando) {
      cancelarEdicion();
    }
  };

  const editarPaciente = (paciente) => {
    setNombre(paciente.nombre);
    setEdad(paciente.edad);
    setEspecialidad(paciente.especialidad);
    setModoEdicion(true);
    setIdPacienteEditando(paciente.id);
  };

  const actualizarPaciente = () => {
    if (nombre.trim() === "" || edad.trim() === "" || especialidad.trim() === "") {
      alert("Completa todos los campos");
      return;
    }

    const pacientesActualizados = pacientes.map((paciente) =>
      paciente.id === idPacienteEditando
        ? { id: paciente.id, nombre, edad, especialidad }
        : paciente
    );

    setPacientes(pacientesActualizados);
    limpiarFormulario();
    setModoEdicion(false);
    setIdPacienteEditando(null);
  };

  const cancelarEdicion = () => {
    limpiarFormulario();
    setModoEdicion(false);
    setIdPacienteEditando(null);
  };

  const limpiarFormulario = () => {
    setNombre("");
    setEdad("");
    setEspecialidad("");
  };

  return (
    <div className="contenedor">
      <h1>Sistema de Pacientes</h1>

      <div className="formulario">
        <h2>{modoEdicion ? "Editar paciente" : "Registrar paciente"}</h2>
        
        <input
          type="text"
          placeholder="Nombre del paciente"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="number"
          placeholder="Edad"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
        />

        <input
          type="text"
          placeholder="Especialidad"
          value={especialidad}
          onChange={(e) => setEspecialidad(e.target.value)}
        />

        {modoEdicion ? (
          <div className="grupo-botones">
            <button onClick={actualizarPaciente}>Actualizar</button>
            <button className="boton-cancelar" onClick={cancelarEdicion}>
              Cancelar
            </button>
          </div>
        ) : (
          <button onClick={guardarPaciente}>Guardar paciente</button>
        )}
      </div>

      <div className="lista">
        <h2>Lista de pacientes</h2>

        {pacientes.length === 0 ? (
          <p>No hay pacientes registrados.</p>
        ) : (
          pacientes.map((paciente) => (
            <div key={paciente.id} className="card-paciente">
              <p>
                <strong>Nombre:</strong> {paciente.nombre}
              </p>
              <p>
                <strong>Edad:</strong> {paciente.edad}
              </p>
              <p>
                <strong>Especialidad:</strong> {paciente.especialidad}
              </p>
              <div className="grupo-botones">
                <button onClick={() => editarPaciente(paciente)}>Editar</button>
                <button
                  className="boton-eliminar"
                  onClick={() => eliminarPaciente(paciente.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;