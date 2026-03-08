import React from "react";

function Login() {
  return (
    <div>
      <h2>Inicio de Sesión</h2>

      <input type="email" placeholder="Correo" />
      <br /><br />

      <input type="password" placeholder="Contraseña" />
      <br /><br />

      <button>Ingresar</button>
    </div>
  );
}

export default Login;