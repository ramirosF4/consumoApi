const { usuario, cerrar_sesion } = useContext(Contexto);

// Para mostrar el nombre:
<span>Hola, {usuario?.user?.name}</span>