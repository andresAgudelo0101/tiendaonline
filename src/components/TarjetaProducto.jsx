function TarjetaProducto({ producto, abrirProducto }) {
  return (
    <button
      className="producto"
      type="button"
      onClick={() => abrirProducto(producto)}
      aria-label={`Ver detalles de ${producto.nombre}`}
    >
      <img src={producto.imagenes?.[0]} alt={producto.nombre} />
      <h2>{producto.nombre}</h2>
      <strong>${producto.precio.toLocaleString('es-CO')}</strong>
    </button>
  )
}

export default TarjetaProducto
