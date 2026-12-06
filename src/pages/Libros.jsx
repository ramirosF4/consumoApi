import React, { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { NavLink } from 'react-router-dom';
import Contexto from '../context/Contexto';
import Swal from 'sweetalert2';

const Libros = () => {
  const { usuario } = useContext(Contexto);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();
  const [libros, setLibros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [editandoId, setEditandoId] = useState(null);
  const API = import.meta.env.VITE_API_URL;

  const headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": `Bearer ${usuario?.token}`
  };

  // 1. Obtener lista de libros (GET)
  const obtenerLibros = async () => {
    setCargando(true);
    try {
      const res = await fetch(`${API}/libros`, { headers });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Error al cargar los libros");
      setLibros(data);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message
      });
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerLibros();
  }, []);

  // 2. Crear o Actualizar libro (POST / PUT)
  const onSubmit = async (data) => {
    const payload = {
      titulo: data.titulo,
      autor: data.autor,
      genero: data.genero || null,
      anio_publicacion: data.anio_publicacion ? parseInt(data.anio_publicacion, 10) : null
    };

    try {
      const url = editandoId ? `${API}/libros/${editandoId}` : `${API}/libros`;
      const method = editandoId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(payload)
      });

      const resultado = await res.json();
      if (!res.ok) {
        const primerError = resultado.errors
          ? Object.values(resultado.errors)[0][0]
          : (resultado.message || "Error al guardar el libro");
        throw new Error(primerError);
      }

      await Swal.fire({
        icon: "success",
        title: editandoId ? "¡Libro actualizado!" : "¡Libro agregado!",
        timer: 1300,
        showConfirmButton: false
      });

      cancelarEdicion();
      obtenerLibros();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "No se pudo guardar",
        text: error.message
      });
    }
  };

  // Cargar datos en el formulario para editar
  const prepararEdicion = (libro) => {
    const id = libro.id || libro._id;
    setEditandoId(id);
    setValue("titulo", libro.titulo);
    setValue("autor", libro.autor);
    setValue("genero", libro.genero || "");
    setValue("anio_publicacion", libro.anio_publicacion || "");
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    reset({
      titulo: "",
      autor: "",
      genero: "",
      anio_publicacion: ""
    });
  };

  // 3. Eliminar libro (DELETE)
  const eliminarLibro = async (libro) => {
    const id = libro.id || libro._id;
    const confirmacion = await Swal.fire({
      icon: "warning",
      title: `¿Eliminar "${libro.titulo}"?`,
      text: "Esta acción no se puede deshacer.",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonText: "Cancelar",
      confirmButtonText: "Sí, eliminar"
    });

    if (!confirmacion.isConfirmed) return;

    try {
      const res = await fetch(`${API}/libros/${id}`, {
        method: "DELETE",
        headers
      });

      if (!res.ok) throw new Error("Error al eliminar el libro");

      await Swal.fire({
        icon: "success",
        title: "Eliminado",
        timer: 1200,
        showConfirmButton: false
      });

      obtenerLibros();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message
      });
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-0">
            <i className="fas fa-book text-primary me-2"></i>
            Catálogo de Libros
          </h2>
          <p className="text-muted small mb-0">Gestiona tu colección en MongoDB</p>
        </div>
        <NavLink to="/" className="btn btn-outline-secondary rounded-pill">
          <i className="fas fa-arrow-left me-2"></i>
          Volver al Inicio
        </NavLink>
      </div>

      <div className="row g-4">
        {/* Formulario */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 p-4">
            <h5 className="fw-bold mb-3">
              <i className={`fas ${editandoId ? 'fa-edit text-warning' : 'fa-plus-circle text-primary'} me-2`}></i>
              {editandoId ? "Editar Libro" : "Nuevo Libro"}
            </h5>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Título *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej. Cien años de soledad"
                  {...register("titulo", { required: "El título es obligatorio" })}
                />
                {errors.titulo && <small className="text-danger">{errors.titulo.message}</small>}
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Autor *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej. Gabriel García Márquez"
                  {...register("autor", { required: "El autor es obligatorio" })}
                />
                {errors.autor && <small className="text-danger">{errors.autor.message}</small>}
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Género</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej. Realismo mágico"
                  {...register("genero")}
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Año de publicación</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Ej. 1967"
                  {...register("anio_publicacion")}
                />
              </div>

              <div className="d-grid gap-2">
                <button type="submit" className={`btn ${editandoId ? 'btn-warning' : 'btn-primary'} rounded-pill shadow-sm`}>
                  <i className={`fas ${editandoId ? 'fa-save' : 'fa-plus'} me-2`}></i>
                  {editandoId ? "Actualizar Libro" : "Guardar Libro"}
                </button>
                {editandoId && (
                  <button type="button" onClick={cancelarEdicion} className="btn btn-outline-secondary rounded-pill">
                    Cancelar edición
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Tabla de Libros */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-4 p-4">
            <h5 className="fw-bold mb-3">Libros Registrados ({libros.length})</h5>

            {cargando ? (
              <div className="text-center py-5 text-muted">
                <i className="fas fa-spinner fa-spin fa-2x mb-2"></i>
                <p>Cargando catálogo...</p>
              </div>
            ) : libros.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <i className="fas fa-book-open fa-3x mb-3 opacity-50"></i>
                <p className="mb-0">Aún no hay libros registrados. Agrega el primero desde el formulario.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Título</th>
                      <th>Autor</th>
                      <th>Género</th>
                      <th>Año</th>
                      <th className="text-end">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {libros.map((libro) => {
                      const id = libro.id || libro._id;
                      return (
                        <tr key={id}>
                          <td className="fw-semibold">{libro.titulo}</td>
                          <td>{libro.autor}</td>
                          <td>
                            {libro.genero ? (
                              <span className="badge bg-light text-dark border">{libro.genero}</span>
                            ) : (
                              <span className="text-muted small">—</span>
                            )}
                          </td>
                          <td>{libro.anio_publicacion || "—"}</td>
                          <td className="text-end">
                            <button
                              onClick={() => prepararEdicion(libro)}
                              className="btn btn-sm btn-outline-warning me-2"
                              title="Editar"
                            >
                              <i className="fas fa-edit"></i>
                            </button>
                            <button
                              onClick={() => eliminarLibro(libro)}
                              className="btn btn-sm btn-outline-danger"
                              title="Eliminar"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Libros;