import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import Contexto from '../context/Contexto';
import Swal from 'sweetalert2';

const Registro = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const { login } = useContext(Contexto);
  const navegacion = useNavigate();
  const API = import.meta.env.VITE_API_URL;

  const validacion = {
    nombre: { required: "El nombre es obligatorio" },
    apellido: { required: "El apellido es obligatorio" },
    usuario: { required: "El usuario es obligatorio" },
    email: { required: "El correo es obligatorio" },
    password: {
      required: "La contraseña es obligatoria",
      minLength: { value: 6, message: "Mínimo 6 caracteres" }
    }
  };

  const onSubmit = async (data) => {
    try {
      const respuesta = await fetch(`${API}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: `${data.nombre} ${data.apellido}`.trim(),
          usuario: data.usuario,
          email: data.email,
          password: data.password,
          password_confirmation: data.password
        })
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        const primerError = resultado.errors
          ? Object.values(resultado.errors)[0][0]
          : (resultado.message || "Error al registrar usuario");
        throw new Error(primerError);
      }

      login({
        user: resultado.user,
        token: resultado.token
      });

      await Swal.fire({
        icon: "success",
        title: "¡Cuenta creada!",
        text: "Estás siendo redirigido...",
        timer: 1500,
        showConfirmButton: false
      });

      navegacion("/");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error en el registro",
        text: error.message
      });
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 py-4">
      <div className="card shadow-lg border-0 rounded-4 p-4 p-md-5 w-100" >
        <div className="card-body">
          <div className="text-center mb-4">
            <div className="text-primary mb-2">
              <i className="fas fa-user-plus fa-4x"></i>
            </div>
            <h2 className="fw-bold text-dark">Crear Cuenta</h2>
            <p className="text-muted small">Completa tus datos para registrarte</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="registroInputNombre" className="form-label fw-semibold"> Nombre </label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0">
                    <i className="fas fa-user text-muted"></i>
                  </span>
                  <input type="text" className="form-control border-start-0 ps-0" id="registroInputNombre" placeholder="Tu nombre" {...register("nombre", validacion.nombre)} />
                </div>
                {errors.nombre && <small className="text-danger">{errors.nombre.message}</small>}
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="registroInputApellido" className="form-label fw-semibold"> Apellido </label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0">
                    <i className="fas fa-user-tag text-muted"></i>
                  </span>
                  <input type="text" className="form-control border-start-0 ps-0" id="registroInputApellido" placeholder="Tu apellido" {...register("apellido", validacion.apellido)} />
                </div>
                {errors.apellido && <small className="text-danger">{errors.apellido.message}</small>}
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="registroInputUsuario" className="form-label fw-semibold"> Usuario </label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="fas fa-at text-muted"></i>
                </span>
                <input type="text" className="form-control border-start-0 ps-0" id="registroInputUsuario" placeholder="nombre_usuario" {...register("usuario", validacion.usuario)} />
              </div>
              {errors.usuario && <small className="text-danger">{errors.usuario.message}</small>}
            </div>
            <div className="mb-3">
              <label htmlFor="registroInputEmail" className="form-label fw-semibold"> Correo electrónico </label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="fas fa-envelope text-muted"></i>
                </span>
                <input type="email" className="form-control border-start-0 ps-0" id="registroInputEmail" placeholder="ejemplo@correo.com" {...register("email", validacion.email)} />
              </div>
              {errors.email && <small className="text-danger">{errors.email.message}</small>}
            </div>
            <div className="mb-4">
              <label htmlFor="registroInputPassword" className="form-label fw-semibold"> Contraseña </label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="fas fa-lock text-muted"></i>
                </span>
                <input type="password" className="form-control border-start-0 ps-0" id="registroInputPassword" placeholder="••••••••" {...register("password", validacion.password)} />
              </div>
              {errors.password && <small className="text-danger">{errors.password.message}</small>}
            </div>
            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-primary btn-lg rounded-pill shadow-sm">
                <i className="fas fa-check-circle me-2"></i>
                Registrarse
              </button>
              <button type="button" onClick={() => reset()} className="btn btn-outline-secondary rounded-pill">
                <i className="fas fa-eraser me-2"></i>
                Limpiar
              </button>
            </div>
          </form>
          <hr className="my-4 text-muted" />
          <div className="d-flex justify-content-between gap-2">
            <NavLink to="/" className="btn btn-light border flex-fill rounded-pill">
              <i className="fas fa-home me-2 text-primary"></i>
              Inicio
            </NavLink>
            <NavLink to="/login" className="btn btn-outline-primary flex-fill rounded-pill">
              <i className="fas fa-sign-in-alt me-2"></i>
              Iniciar Sesión
            </NavLink>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Registro;