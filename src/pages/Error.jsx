import React from 'react'
import { useEffect } from 'react'
import Swal from "sweetalert2";
import { NavLink } from 'react-router-dom';

const Error = ()=> {
    const alertaError = () => {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Página no encontrada',
        })
    }
    useEffect(() => {
        alertaError();
    }, []);    
  return (
    <div className='container mt-5'>
        <div className='alert alert-danger' role='alert'>
        <h4 className='alert-heading' >Error 404</h4>
        <p>La página que estás buscando no se encuentra disponible.</p>
        <hr />
        <p className='mb-0'>Por favor, verifica la URL o regresa a la página de inicio.</p>
        <hr />
        <NavLink to="/" className="btn btn-primary">Inicio </NavLink>
        </div>
    </div>

  )
}

export default Error