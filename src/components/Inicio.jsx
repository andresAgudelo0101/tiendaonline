import TarjetaProducto from './TarjetaProducto'

function Inicio({ categorias, productosDestacados, seleccionarCategoria, abrirProducto }) {
  return (
    <section id="inicio" className="inicio">
      <div className="categorias-destacadas" aria-label="Categorías destacadas">
        {categorias.map((categoria) => (
          <button
            className="categoria-destacada"
            type="button"
            key={categoria.slug}
            onClick={() => seleccionarCategoria(categoria.slug)}
          >
            {categoria.nombre}
          </button>
        ))}
      </div>
      {productosDestacados.length > 0 && (
        <div className="destacados">
          <h2>Productos destacados</h2>
          <div className="productos">
            {productosDestacados.map((producto) => (
              <TarjetaProducto
                key={producto.id}
                producto={producto}
                abrirProducto={abrirProducto}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default Inicio
