import { useRef, useState } from 'react'

const crearEnlaceCompra = (producto) => {
  const mensaje = [
    `Hola, quiero comprar ${producto.nombre}.`,
    `Precio: $${producto.precio.toLocaleString('es-CO')}.`,
    ...(producto.imagenes ?? []).map((imagen, indice) => `Foto ${indice + 1}: ${imagen}`),
  ].join('\n')

  return `https://wa.me/573108415549?text=${encodeURIComponent(mensaje)}`
}

function DetalleProducto({ producto }) {
  const [indiceImagen, setIndiceImagen] = useState(0)
  const dialogoImagen = useRef(null)
  const imagenes = producto.imagenes ?? []

  const cambiarImagen = (direccion) => {
    setIndiceImagen((indiceActual) =>
      (indiceActual + direccion + imagenes.length) % imagenes.length,
    )
  }

  return (
    <section className="producto-detalle" aria-labelledby="detalle-nombre">
      <div className="detalle-galeria">
        {imagenes.length > 0 ? (
          <>
            <img
              className="detalle-imagen"
              src={imagenes[indiceImagen]}
              alt={`${producto.nombre} - imagen ${indiceImagen + 1}`}
            />
            <button
              className="detalle-ampliar"
              type="button"
              onClick={() => dialogoImagen.current?.showModal()}
            >
              Ampliar imagen
            </button>
            <dialog
              className="detalle-modal"
              ref={dialogoImagen}
              aria-label={`Imagen ampliada de ${producto.nombre}`}
              onClick={(evento) => {
                if (evento.target === evento.currentTarget) {
                  evento.currentTarget.close()
                }
              }}
            >
              <button
                className="detalle-modal-cerrar"
                type="button"
                aria-label="Cerrar imagen ampliada"
                onClick={() => dialogoImagen.current?.close()}
              >
                ×
              </button>
              <img
                className="detalle-imagen-ampliada"
                src={imagenes[indiceImagen]}
                alt={`${producto.nombre} - imagen ${indiceImagen + 1}`}
              />
              {imagenes.length > 1 && (
                <>
                  <button
                    className="slider-flecha slider-anterior"
                    type="button"
                    aria-label="Ver imagen anterior"
                    onClick={() => cambiarImagen(-1)}
                  >
                    <span aria-hidden="true" />
                  </button>
                  <button
                    className="slider-flecha slider-siguiente"
                    type="button"
                    aria-label="Ver imagen siguiente"
                    onClick={() => cambiarImagen(1)}
                  >
                    <span aria-hidden="true" />
                  </button>
                  <span className="slider-contador" aria-live="polite">
                    {indiceImagen + 1} / {imagenes.length}
                  </span>
                </>
              )}
            </dialog>
            {imagenes.length > 1 && (
              <>
                <button
                  className="slider-flecha slider-anterior"
                  type="button"
                  aria-label="Ver imagen anterior"
                  onClick={() => cambiarImagen(-1)}
                >
                  <span aria-hidden="true" />
                </button>
                <button
                  className="slider-flecha slider-siguiente"
                  type="button"
                  aria-label="Ver imagen siguiente"
                  onClick={() => cambiarImagen(1)}
                >
                  <span aria-hidden="true" />
                </button>
                <span className="slider-contador" aria-live="polite">
                  {indiceImagen + 1} / {imagenes.length}
                </span>
              </>
            )}
          </>
        ) : (
          <p className="galeria-vacia">Este producto no tiene imágenes disponibles.</p>
        )}
      </div>

      {imagenes.length > 1 && (
        <div className="slider-paginacion" aria-label="Seleccionar imagen">
          {imagenes.map((imagen, indice) => (
            <button
              className={`slider-punto${indice === indiceImagen ? ' activo' : ''}`}
              key={`${imagen}-${indice}`}
              type="button"
              aria-label={`Mostrar imagen ${indice + 1}`}
              aria-pressed={indice === indiceImagen}
              onClick={() => setIndiceImagen(indice)}
            />
          ))}
        </div>
      )}

      <div className="detalle-informacion">
        <h2 id="detalle-nombre">{producto.nombre}</h2>
        <p>{producto.descripcion}</p>
        <strong>${producto.precio.toLocaleString('es-CO')}</strong>
        <a
          className="boton-comprar"
          href={crearEnlaceCompra(producto)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Comprar por WhatsApp
        </a>
      </div>
    </section>
  )
}

export default DetalleProducto
