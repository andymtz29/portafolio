// src/components/Footer.jsx
import React from 'react';

export default function Footer() {
  return (
    <footer className="text-center py-3 bg-light">
      <div className="container">
        <small>© {new Date().getFullYear()} — Andy</small>
      </div>
    </footer>
  );
}
