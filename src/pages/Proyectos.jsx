import "../assets/style/proyectos.css";

// IMPORTACIONES DE IMÁGENES
import projApi from "../assets/img/proyectos/api-droplet.png";
import projDulceria from "../assets/img/proyectos/dulceria.png";
import projInventario from "../assets/img/proyectos/catalogo.png";


export default function Proyectos() {
  const proyectos = [
    {
      title: "Aplicación API Droplet",
      desc: "Proyecto de API RESTful para gestionar recursos con Node.js y PostgreSQL.",
      img: projApi,
      tech: ["Node.js", "PostgreSQL", "API"],
      code: "https://github.com/andymtz29/aplicacion-API-Droplet",
      demo: "#",
    },
    {
      title: "Dulcería Online",
      desc: "Proyecto final de comercio electrónico para venta de dulces, con React y PHP.",
      img: projDulceria,
      tech: ["React", "PHP", "MySQL"],
      code: "https://github.com/andymtz29/proyecto-final-Dulceria",
      demo: "#",
    },
    {
      title: "Catalogo de Musica",
      desc: "Gran variedad de musica con solo ver la musica que te agrada",
      img: projInventario,
      tech: ["JS", "REACT", "Bootstrap"],
      code: "https://noveno.codeseiryu.com.mx/Karla_Andrea/",
      demo: "#",
    },

  ];

  return (
    <div className="proyectos-container fade-in">
      <h1 className="proyectos-title">Mis Proyectos</h1>
      <p className="proyectos-subtitle">
        Estos son algunos de mis desarrollos más destacados.
      </p>

      <div className="proyectos-grid">
        {proyectos.map((proyecto, index) => (
          <div className="proyecto-card" key={index}>
            <div className="proyecto-img-container">
              <img
                src={proyecto.img}
                alt={proyecto.title}
                className="proyecto-img"
              />
            </div>
            <h3 className="proyecto-title">{proyecto.title}</h3>
            <p className="proyecto-desc">{proyecto.desc}</p>

            <div className="tecnologias">
              {proyecto.tech.map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>

            <div className="proyecto-buttons">
              <a href={proyecto.code} className="btn-ver" target="_blank">
                Ver Código
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
