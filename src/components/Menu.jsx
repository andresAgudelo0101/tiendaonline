function Menu({ productoSeleccionado, seleccionarPagina, volverAProductos }) {
  return (
    <>
      <a
        className="encabezado-marca"
        href="#inicio"
        aria-label="Ir al inicio"
        onClick={() => seleccionarPagina('inicio')}
      >
        <img src="/logo.jpg" alt="Logo de Multiverso online" />
        <span>Multiverso online</span>
      </a>
      <nav className="menu">
        <div className="menu-enlaces">
          {productoSeleccionado ? (
            <>
              <button className="detalle-volver" type="button" onClick={volverAProductos}>
                ← Volver
              </button>
              <a href="#inicio" onClick={() => seleccionarPagina('inicio')}>Inicio</a>
              <a href="#productos" onClick={() => seleccionarPagina('productos')}>Productos</a>
              <a href="#nosotros" onClick={() => seleccionarPagina('nosotros')}>Quiénes somos</a>
              <a href="#contacto" onClick={() => seleccionarPagina('contacto')}>Contacto</a>
            </>
          ) : (
            <>
              <a href="#inicio" onClick={() => seleccionarPagina('inicio')}>Inicio</a>
              <a href="#productos" onClick={() => seleccionarPagina('productos')}>Productos</a>
              <a href="#nosotros" onClick={() => seleccionarPagina('nosotros')}>Quiénes somos</a>
              <a href="#contacto" onClick={() => seleccionarPagina('contacto')}>Contacto</a>
            </>
          )}
        </div>
      </nav>
    </>
  )
}

export default Menu
