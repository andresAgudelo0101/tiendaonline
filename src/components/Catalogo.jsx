import TarjetaProducto from './TarjetaProducto'
import { crearSlugCategoria } from '../utils/categorias'

function Catalogo({
  categorias,
  productosDisponibles,
  categoriaSeleccionada,
  setCategoriaSeleccionada,
  abrirProducto,
}) {
  return (
    <section id="productos" className="seccion">
      <h2>Productos</h2>
      <div className="filtros-categorias" aria-label="Filtrar productos por categoría">
        <button
          className={`filtro-categoria${categoriaSeleccionada === 'todos' ? ' activo' : ''}`}
          type="button"
          aria-pressed={categoriaSeleccionada === 'todos'}
          onClick={() => setCategoriaSeleccionada('todos')}
        >
          Todos
        </button>
        {categorias.map((categoria) => (
          <button
            className={`filtro-categoria${categoriaSeleccionada === categoria.slug ? ' activo' : ''}`}
            type="button"
            key={categoria.slug}
            aria-pressed={categoriaSeleccionada === categoria.slug}
            onClick={() => setCategoriaSeleccionada(categoria.slug)}
          >
            {categoria.nombre}
          </button>
        ))}
      </div>
      {categorias.map((categoria) => {
        const productosCategoria = productosDisponibles.filter(
          (producto) => crearSlugCategoria(producto.categoria) === categoria.slug,
        )

        if (
          categoriaSeleccionada !== 'todos'
          && categoriaSeleccionada !== categoria.slug
        ) {
          return null
        }

        return (
          <section className="categoria-productos" key={categoria.slug}>
            <div className="categoria-titulo">
              <h3>{categoria.nombre}</h3>
              <span>
                {productosCategoria.length} {productosCategoria.length === 1 ? 'producto' : 'productos'}
              </span>
            </div>
            <div className="productos">
              {productosCategoria.map((producto) => (
                <TarjetaProducto
                  key={producto.id}
                  producto={producto}
                  abrirProducto={abrirProducto}
                />
              ))}
            </div>
          </section>
        )
      })}
    </section>
  )
}

export default Catalogo
