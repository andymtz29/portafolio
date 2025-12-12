import "../assets/style/home.css";

export default function Home() {
  return (
    <div className="home">

      {/* HERO */}
      <section className="hero fade-in">
        <div className="hero-content">
          <h1 className="title">
            Hola, soy <span className="highlight">Andrea</span>
          </h1>
          <p className="description">
            Bienvenid@ a mi portafolio. Aquí podrás conocer mis proyectos,
            habilidades y un poco sobre mí.
          </p>

          <div className="buttons">
            <a href="/proyectos" className="btn-primary">Ver Proyectos</a>
            <a href="/contacto" className="btn-outline">Contacto</a>
          </div>
        </div>
      </section>

      <section className="about fade-in">
        <h2>¿Quién soy?</h2>
        <p>
          Soy una desarrolladora apasionada por crear interfaces modernas,
          funcionales y atractivas usando tecnologías como React, JavaScript,
          HTML, CSS y Bootstrap.
        </p>
      </section>

    </div>
  );
}
