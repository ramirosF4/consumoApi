import Contexto from "./Contexto";
import { useReducer } from "react";
import MiReducer from "./MiReducer";
import type from "./type";

const inicio = () => {
    try {
        const sesion = JSON.parse(localStorage.getItem("usuario"));
        return {
            logged: !!(sesion && sesion.token),
            usuario: sesion
        };
    } catch {
        return {
            logged: false,
            usuario: null
        };
    }
};

const Provider = ({ children }) => {
    const [logeado, dispatch] = useReducer(MiReducer, {}, inicio);
     const login = (sesion) => {
        const action = {
            type: type.login,
            playload: sesion
        };
        localStorage.setItem('usuario', JSON.stringify(sesion));
        dispatch(action);
    };

    const cerrar_sesion = () => {
        const action = {
            type: type.logout,
            playload: null
        };
        localStorage.removeItem('usuario');
        dispatch(action);
    };

    return (
        <Contexto.Provider value={{ ...logeado, login, cerrar_sesion }}>
            {children}
        </Contexto.Provider>
    );
};

export default Provider;