// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import './index.css';

import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Layout from './components/Layout.jsx';

import Home from './pages/Home.jsx';
import SobreMi from './pages/SobreMi.jsx';
import Proyectos from './pages/Proyectos.jsx';
import Contacto from './pages/Contacto.jsx';
import Herramientas from './pages/Herramientas.jsx';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <BrowserRouter>
    <Navbar />

    <Routes>
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/sobre-mi" element={<Layout><SobreMi /></Layout>} />
      <Route path="/proyectos" element={<Layout><Proyectos /></Layout>} />
      <Route path="/herramientas" element={<Layout><Herramientas /></Layout>} />
      <Route path="/contacto" element={<Layout><Contacto /></Layout>} />
    </Routes>

    <Footer />
  </BrowserRouter>
);
