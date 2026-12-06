import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form'; 
import Contexto from '../context/Contexto';
import Swal from 'sweetalert2';

const Login = () => { 
const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const { login } = useContext(Contexto); 
  const navegacion = useNavigate();
  const API = import.meta.env.VITE_API_URL;
  const validacion = {
    email: { required: "El correo es obligatorio" },
    password: { required: "La contraseña es obligatoria" }
  };
const onSubmit = async (data) => {
  try {
    const respuesta = await fetch(`${API}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        email: data.email,
        password: data.password
      })
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(resultado.error || resultado.message || "Credenciales incorrectas");
    }

    login({
      user: resultado.user,
      token: resultado.token
    });
    
    await Swal.fire({
      icon: "success",
      title: "¡Acceso Correcto!",
      text: "Estás siendo redirigido...",
      timer: 1500,
      showConfirmButton: false
    });
    
    navegacion("/");
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error de acceso",
      text: error.message
    });
  }
};
  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 py-4">
      <div className="card shadow-lg border-0 rounded-4 p-4 p-md-5 w-100">
        <div className="card-body">
          <div className="text-center mb-4">
            <div className="text-primary mb-2">
              <i className="fas fa-user-circle fa-4x"></i>
            </div>
            <h2 className="fw-bold text-dark">Iniciar Sesión</h2>
            <p className="text-muted small">Ingresa tus credenciales para continuar</p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label htmlFor="loginInputEmail1" className="form-label fw-semibold">
                Correo electrónico
              </label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="fas fa-envelope text-muted"></i>
                </span>
                <input type="email" className="form-control border-start-0 ps-0" id="loginInputEmail1" placeholder="ejemplo@correo.com" aria-describedby="emailHelp"{...register("email", validacion.email)} />
              </div>
              {errors.email && <small className="text-danger">{errors.email.message}</small>}
              <div id="emailHelp" className="form-text">
                Nunca compartiremos tu correo con nadie más.
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="loginInputPassword1" className="form-label fw-semibold">
                Contraseña
              </label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="fas fa-lock text-muted"></i>
                </span>
                <input type="password" className="form-control border-start-0 ps-0" id="loginInputPassword1" placeholder="••••••••"{...register("password", validacion.password)} />
              </div>
              {errors.password && <small className="text-danger">{errors.password.message}</small>}
            </div>

            <div className="mb-4 form-check">
              <input type="checkbox" className="form-check-input" id="loginRecordarme" {...register("recordarme")} />
              <label className="form-check-label text-muted" htmlFor="loginRecordarme">
                Recordarme
              </label>
            </div>

            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-primary btn-lg rounded-pill shadow-sm">
                <i className="fas fa-sign-in-alt me-2"></i>
                Entrar
              </button>
            <button type="button" onClick={() => reset()} className="btn btn-outline-secondary rounded-pill">
              <i className="fas fa-eraser me-2"></i>
              Limpiar
            </button>
            </div>
          </form>

          <hr className="my-4 text-muted"/>

          <div className="d-flex justify-content-between gap-2">
            <NavLink to="/" className="btn btn-light border flex-fill rounded-pill">
              <i className="fas fa-home me-2 text-primary"></i>
              Inicio
            </NavLink>
            <NavLink to="/registro" className="btn btn-outline-primary flex-fill rounded-pill">
              <i className="fas fa-user-plus me-2"></i>
              Registro
            </NavLink>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;