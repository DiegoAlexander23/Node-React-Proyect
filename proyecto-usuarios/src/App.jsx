import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // --- ESTADOS DE AUTENTICACIÓN ---
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [authData, setAuthData] = useState({ email: "", password: "" });

  // --- ESTADOS DE LA APP (USUARIOS) ---
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [usuarios, setUsuarios] = useState([]);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [idUsuarioEditando, setIdUsuarioEditando] = useState(null);

  const API_AUTH = "http://localhost:3000/auth";
  const API_USERS = "http://localhost:3000/users";

  // ==========================================
  // 🔐 LÓGICA DE LOGIN
  // ==========================================
  const manejarLogin = async (e) => {
    e.preventDefault();
    try {
      const respuesta = await fetch(`${API_AUTH}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(authData),
      });

      if (respuesta.ok) {
        const tokenRecibido = await respuesta.text(); // El profe usa .send(token)
        localStorage.setItem("token", tokenRecibido);
        setToken(tokenRecibido);
      } else {
        alert("Correo o contraseña incorrectos");
      }
    } catch (error) {
      alert("Error al conectar con el servidor de autenticación");
    }
  };

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  // ==========================================
  // 👥 LÓGICA DE USUARIOS (Lo que ya funcionaba)
  // ==========================================
  const obtenerUsuarios = async () => {
    try {
      const respuesta = await fetch(API_USERS);
      const datos = await respuesta.json();
      setUsuarios(Array.isArray(datos) ? datos : []);
    } catch (error) {
      console.error("Error al obtener usuarios:", error);
    }
  };

  useEffect(() => {
    if (token) obtenerUsuarios();
  }, [token]);

  const guardarUsuario = async () => {
    try {
      const respuesta = await fetch(API_USERS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, apellido, email, telefono }),
      });
      if (respuesta.ok) {
        obtenerUsuarios();
        limpiarFormulario();
      }
    } catch (error) { alert("Error al guardar"); }
  };

  const limpiarFormulario = () => {
    setNombre(""); setApellido(""); setEmail(""); setTelefono("");
  };

  // ==========================================
  // 🖼️ RENDERIZADO
  // ==========================================

  // PANTALLA 1: LOGIN (Si no hay token)
  if (!token) {
  return (
    <div className="login-container">
      <div className="login-card"> {/* quitamos el 'form' para que no refresque si no quieres */}
        <h2>Acceso al Sistema</h2>
        <p>Inicie sesión para continuar</p>
        
        <input
          type="email"
          placeholder="Correo electrónico"
          onChange={(e) => setAuthData({ ...authData, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Contraseña"
          onChange={(e) => setAuthData({ ...authData, password: e.target.value })}
        />
        
        <button onClick={manejarLogin}>Entrar</button>
      </div>
    </div>
  );
}

  // PANTALLA 2: SISTEMA (Si ya está logueado)
  return (
  <div className="contenedor">
    <header className="header-app">
      <h1>Panel de Administración</h1>
      <button className="boton-logout" onClick={cerrarSesion}>Cerrar Sesión</button>
    </header>

    <section className="formulario">
      <h2>Registro de Usuario</h2>
      <div className="inputs-group"> {/* 👈 Nuevo contenedor */}
        <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
        <input type="text" placeholder="Apellido" value={apellido} onChange={(e) => setApellido(e.target.value)} />
        <input type="email" placeholder="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="text" placeholder="Teléfono" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
      </div>
      <button onClick={guardarUsuario}>+ Agregar Usuario</button>
    </section>

    <section className="lista">
      <div className="usuarios-grid">
        {usuarios.map((u) => (
          <div key={u.id} className="card-paciente">
            <p><strong>Nombre completo:</strong> {u.nombre} {u.apellido}</p>
            <p><strong>Email:</strong> {u.email}</p>
            <p><strong>Teléfono:</strong> {u.telefono}</p>
            <div className="grupo-botones">
              <button onClick={() => editarUsuario(u)}>Editar</button>
              <button className="boton-eliminar" onClick={() => eliminarUsuario(u.id)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);
}

export default App; 