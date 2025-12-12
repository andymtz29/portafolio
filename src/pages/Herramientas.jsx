import "../assets/style/herramientas.css";
import { 
  SiJavascript, 
  SiCss3, 
  SiHtml5, 
  SiReact, 
  SiBootstrap 
} from "react-icons/si";

export default function Herramientas() {
  const skills = [
    { nombre: "JavaScript", nivel: "Intermedio", porcentaje: 75, icon: <SiJavascript className="skill-icon js" /> },
    { nombre: "CSS", nivel: "Intermedio", porcentaje: 70, icon: <SiCss3 className="skill-icon css" /> },
    { nombre: "HTML", nivel: "Excelente", porcentaje: 95, icon: <SiHtml5 className="skill-icon html" /> },
    { nombre: "React", nivel: "Intermedio", porcentaje: 65, icon: <SiReact className="skill-icon react" /> },
    { nombre: "Bootstrap", nivel: "Intermedio", porcentaje: 80, icon: <SiBootstrap className="skill-icon bs" /> },
  ];

  return (
    <div className="skills-page fade-in">
      <h1 className="titulo">Mis Herramientas</h1>
      <p className="subtitulo">Estas son las tecnologías que utilizo con mayor frecuencia.</p>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card square" key={index}>
            
            <div className="icon-container">
              {skill.icon}
            </div>

            <div className="info">
              <span className="nivel">{skill.nivel}</span>

              <div className="barra">
                <div className="progreso" style={{ width: `${skill.porcentaje}%` }}></div>
              </div>

              <span className="porcentaje">{skill.porcentaje}%</span>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
