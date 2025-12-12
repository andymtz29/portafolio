import "../assets/style/sobreMi.css";
import { FaUserAstronaut, FaHeart, FaRocket, FaStar, FaLaptopCode } from "react-icons/fa";
import perfil from "../assets/img/perfil.jpg";


export default function SobreMi() {
  return (
    <div className="sobre-container fade-in">

      {/* TITULO */}
      <h1 className="sobre-title">
        <FaStar className="title-icon" /> Sobre mí
      </h1>
      <p className="sobre-subtitle">
        Conoce un poco más sobre quién soy, qué me gusta y hacia dónde voy.
      </p>

      {/* SECCIÓN PRINCIPAL */}
      <div className="sobre-content">

        {/* FOTO */}
        <div className="foto-container">
          <img src={perfil} alt="Andrea" className="foto-perfil" />

        </div>

        {/* TEXTO */}
        <div className="textos">

          {/* PRESENTACIÓN */}
          <h2 className="section-title">
            <FaUserAstronaut className="icon" /> Presentación
          </h2>
          <p className="texto">
            Hola, soy Andrea, una desarrolladora apasionada por crear interfaces
            modernas, limpias y funcionales. Me encanta aprender nuevas
            tecnologías y mejorar mis habilidades cada día.
          </p>

          {/* QUE TE GUSTA */}
          <h2 className="section-title">
            <FaHeart className="icon purple" /> Lo que me gusta
          </h2>
          <p className="texto">
            Amo el diseño frontend, las animaciones suaves, React, JavaScript y 
            crear experiencias que hagan decir “wow”. También disfruto resolver 
            problemas y trabajar en equipo.
          </p>

          {/* OBJETIVOS */}
          <h2 className="section-title">
            <FaRocket className="icon pink" /> Mis objetivos
          </h2>
          <p className="texto">
            Seguir creciendo como desarrolladora, dominar más herramientas,
            trabajar en proyectos grandes y eventualmente convertirme en una
            ingeniera de software altamente especializada.
          </p>
        </div>
      </div>

      {/* LINEA DEL TIEMPO */}
      <h2 className="timeline-title">
        <FaLaptopCode className="title-icon" /> Mi camino hasta ahora
      </h2>

      <div className="timeline">

        <div className="timeline-item">
          <div className="dot"></div>
          <div className="line"></div>
          <div className="content">
            <h3>2021</h3>
            <p>Inicio mis estudios en el Instituto Tecnológico de Milpa Alta II.</p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="dot"></div>
          <div className="line"></div>
          <div className="content">
            <h3>2022</h3>
            <p>Descubro mi amor por el desarrollo web y el diseño UI.</p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="dot"></div>
          <div className="line"></div>
          <div className="content">
            <h3>2023</h3>
            <p>Aprendo React, JavaScript moderno y empiezo a crear proyectos propios.</p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="dot"></div>
          <div className="line"></div>
          <div className="content">
            <h3>2024</h3>
            <p>Profundizo en frontend y diseño de interfaces profesionales.</p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="dot"></div>
          <div className="line"></div>
          <div className="content">
            <h3>2025</h3>
            <p>Creo mi portafolio profesional y comienzo nuevos proyectos.</p>
          </div>
        </div>

      </div>

    </div>
  );
}
