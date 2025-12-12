import React from "react";
import "../assets/style/navbar.css";
import { NavLink } from "react-router-dom";
import { Home, User, FolderKanban, Wrench, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light navbar-glass">
      <div className="container">

        <NavLink
          className="navbar-brand d-flex align-items-center gap-2"
          to="/"
        >
          <FolderKanban size={26} />
          MiPortafolio
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto d-flex align-items-center gap-lg-3">

            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "nav-link active-nav" : "nav-link"
                }
              >
                <Home size={18} /> Inicio
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/sobre-mi"
                className={({ isActive }) =>
                  isActive ? "nav-link active-nav" : "nav-link"
                }
              >
                <User size={18} /> Sobre mí
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/proyectos"
                className={({ isActive }) =>
                  isActive ? "nav-link active-nav" : "nav-link"
                }
              >
                <FolderKanban size={18} /> Proyectos
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/herramientas"
                className={({ isActive }) =>
                  isActive ? "nav-link active-nav" : "nav-link"
                }
              >
                <Wrench size={18} /> Herramientas
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/contacto"
                className={({ isActive }) =>
                  isActive ? "nav-link active-nav" : "nav-link"
                }
              >
                <Mail size={18} /> Contacto
              </NavLink>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}
