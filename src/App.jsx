import { useEffect, useState } from 'react'
import './App.css'
import Menu from './components/Menu'
import Inicio from './components/Inicio'
import Catalogo from './components/Catalogo'
import DetalleProducto from './components/DetalleProducto'
import Footer from './components/Footer'
import Contacto from './components/Contacto'
import Nosotros from './components/Nosotros'
import { crearNombreCategoria, crearSlugCategoria } from './utils/categorias'

const URL_DATOS_PRODUCTOS = 'https://raw.githubusercontent.com/andresAgudelo0101/retro-cafe-data-products/main/data-multiverso-online'

function App() {
  const [productos, setProductos] = useState([])
  const [estadoCarga, setEstadoCarga] = useState('loading')
  const [intentoCarga, setIntentoCarga] = useState(0)
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todos')
  const [paginaActual, setPaginaActual] = useState('inicio')

  useEffect(() => {
    const controller = new AbortController()

    async function cargarProductos() {
      setEstadoCarga('loading')

      try {
        const respuesta = await fetch(URL_DATOS_PRODUCTOS, {
          signal: controller.signal,
        })

        if (!respuesta.ok) {
          throw new Error(`Error HTTP ${respuesta.status}`)
        }

        const productosJson = await respuesta.json()

        if (!Array.isArray(productosJson.data)) {
          throw new Error('El formato de los productos no es válido')
        }

        setProductos(productosJson.data)
        setEstadoCarga('success')
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('No se pudieron cargar los productos:', error)
          setEstadoCarga('error')
        }
      }
    }

    cargarProductos()

    return () => controller.abort()
  }, [intentoCarga])

  const productosDisponibles = productos.filter((producto) => producto.disponible !== false)
  const categorias = [...new Set(
    productosDisponibles
      .map((producto) => crearSlugCategoria(producto.categoria))
      .filter(Boolean),
  )].map((slug) => {
    const producto = productosDisponibles.find(
      (item) => crearSlugCategoria(item.categoria) === slug,
    )

    return {
      slug,
      nombre: crearNombreCategoria(producto.categoria),
    }
  })
  const productosDestacados = productosDisponibles.slice(0, 4)

  const abrirProducto = (producto) => {
    setProductoSeleccionado(producto)
  }

  const volverAProductos = () => {
    setProductoSeleccionado(null)
  }

  const seleccionarPagina = (pagina) => {
    setProductoSeleccionado(null)
    setPaginaActual(pagina)
  }

  const seleccionarCategoriaInicio = (categoria) => {
    setCategoriaSeleccionada(categoria)
    document.querySelector('#productos')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main>
      <Menu
        productoSeleccionado={productoSeleccionado}
        seleccionarPagina={seleccionarPagina}
        volverAProductos={volverAProductos}
      />

      {estadoCarga === 'loading' ? (
        <p className="estado-productos" role="status">Cargando productos...</p>
      ) : estadoCarga === 'error' ? (
        <section className="estado-productos" role="alert">
          <p>No se pudieron cargar los productos. Comprueba tu conexión e inténtalo de nuevo.</p>
          <button type="button" onClick={() => setIntentoCarga((intento) => intento + 1)}>
            Reintentar
          </button>
        </section>
      ) : productoSeleccionado ? (
        <DetalleProducto producto={productoSeleccionado} />
      ) : paginaActual === 'nosotros' ? (
        <Nosotros />
      ) : paginaActual === 'contacto' ? (
        <Contacto />
      ) : (
        <>
          <Inicio
            categorias={categorias}
            productosDestacados={productosDestacados}
            seleccionarCategoria={seleccionarCategoriaInicio}
            abrirProducto={abrirProducto}
          />
          <Catalogo
            categorias={categorias}
            productosDisponibles={productosDisponibles}
            categoriaSeleccionada={categoriaSeleccionada}
            setCategoriaSeleccionada={setCategoriaSeleccionada}
            abrirProducto={abrirProducto}
          />
        </>
      )}

      <Footer />
    </main>
  )
}

export default App
