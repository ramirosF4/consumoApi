import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Context from '../context/Contexto';
import Swal from 'sweetalert2';

const Home = () => {
  const { usuario, cerrar_sesion } = useContext(Context);
  const navegacion = useNavigate();
  const API = import.meta.env.VITE_API_URL;

  const logout = async () => {
    try {
      if (usuario?.token) {
        await fetch(`${API}/logout`, {
          method: "POST",
          headers: {
            "Accept": "application/json",
            "Authorization": `Bearer ${usuario.token}`
          }
        });
      }
    } finally {
      cerrar_sesion(); 
      await Swal.fire({
        icon: "success",
        title: "Cerrando Sesión",
        text: "Estás siendo redirigido...",
        timer: 1500,
        showConfirmButton: false
      });

      navegacion("/login", { replace: true }); 
    }
  };
  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg border-0 rounded-4 p-4 p-md-5 text-center w-100" style={{ maxWidth: '500px' }}>
        <div className="card-body">
          
          <div className="mb-4 text-primary">
            <i className="fas fa-home fa-4x"></i>
          </div>

          <h1 className="card-title fw-bold mb-3 text-dark">
            Bienvenido a la página de inicio
          </h1>
          
          <p className="card-text text-muted fs-5 mb-4">
            {usuario ? `¡Hola, ${usuario?.user?.name || usuario?.user?.usuario}!` : 'Por favor, inicia sesión para continuar.'}
          </p>

          <div className="d-grid gap-2 col-8 mx-auto">
            {usuario ? (
              <>
                <NavLink to="/libros" className="btn btn-primary btn-lg rounded-pill shadow-sm">
                  <i className="fas fa-book me-2"></i>
                  Ver API de Libros
                </NavLink>
                <button className="btn btn-danger btn-lg rounded-pill shadow-sm" onClick={logout}>
                  <i className="fas fa-sign-out-alt me-2"></i>
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <NavLink to="/login" className="btn btn-primary btn-lg rounded-pill shadow-sm">
                <i className="fas fa-sign-in-alt me-2"></i>
                Iniciar Sesión
              </NavLink>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;