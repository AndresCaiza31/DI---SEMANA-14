import React from 'react';

const Sidebar = () => {
  return (
    <div className="sidebar col-auto">
      <div className="logo-container py-4 text-center">
        <div className="logoimg">
          {/* Si usas la carpeta assets, importa la imagen arriba. 
              Si usas public, usa src="/Images/Logo.png" */}
          <img src="/Images/Logo.png" alt="Logo" style={{ width: '60px' }} />
        </div>
        <h2 className="logo mt-2">NEXUS</h2>
      </div>
      <ul className="menu list-unstyled ps-4">
        <li><a href="/" className="activo">Inicio</a></li>
        <li><a href="/library">Biblioteca</a></li>
        <li><a href="/store">Tienda</a></li>
        <li><a href="/recommendations">Recomendaciones</a></li>
        <li><a href="/news">Novedades</a></li>
        <li><a href="/login">Iniciar Sesión</a></li>
        <li className="mt-4">
          <button id="theme-toggle" className="sidebar-btn">
            <i className="fa-solid fa-moon"></i> Oscuro
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;