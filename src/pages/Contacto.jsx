import "../assets/style/contacto.css";

export default function Contacto() {
  return (
    <div className="contacto-container fade-in">

      <h1 className="contacto-title">Contacto</h1>
      <p className="contacto-subtitle">
        Aquí tienes mis datos por si deseas ponerte en contacto conmigo.
      </p>

      <div className="contacto-grid">

        {/* UBICACIÓN */}
        <div className="card contacto-card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/684/684908.png"
            alt="Ubicación"
            className="icono"
          />
          <h3>Ubicación</h3>
          <p>México, CDMX</p>
        </div>

        {/* UNIVERSIDAD */}
        <div className="card contacto-card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135810.png"
            alt="Universidad"
            className="icono"
          />
          <h3>Universidad</h3>
          <p>INSTITUTO TECNOLÓGICO DE MILPA ALTA II</p>
        </div>

        {/* CORREO */}
        <a
          href="mailto:andreamartinez240717@gmail.com"
          className="card contacto-card link-card"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/732/732200.png"
            alt="Correo"
            className="icono"
          />
          <h3>Correo</h3>
          <p>andreamartinez240717@gmail.com</p>
        </a>

        {/* GITHUB */}
        <a
          href="https://github.com/andymtz29"
          target="_blank"
          rel="noopener noreferrer"
          className="card contacto-card link-card"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/733/733553.png"
            alt="GitHub"
            className="icono"
          />
          <h3>GitHub</h3>
          <p>@andymtz29</p>
        </a>

      </div>
    </div>
  );
}
