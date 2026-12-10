import { useEffect, useRef, useState } from 'react'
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

function seleccionarProductosDestacados(productos) {
  const productosPorCategoria = new Map()

  productos.forEach((producto) => {
    if (producto.disponible === false) {
      return
    }

    const slug = crearSlugCategoria(producto.categoria)

    if (!slug) {
      return
    }

    const productosCategoria = productosPorCategoria.get(slug) ?? []
    productosCategoria.push(producto)
    productosPorCategoria.set(slug, productosCategoria)
  })

  return [...productosPorCategoria.values()].flatMap((productosCategoria) => {
    for (let indice = productosCategoria.length - 1; indice > 0; indice -= 1) {
      const indiceAleatorio = Math.floor(Math.random() * (indice + 1))
      const producto = productosCategoria[indice]
      productosCategoria[indice] = productosCategoria[indiceAleatorio]
      productosCategoria[indiceAleatorio] = producto
    }

    return productosCategoria.slice(0, 2)
  })
}

function App() {
  const [productos, setProductos] = useState([])
  const [productosDestacados, setProductosDestacados] = useState([])
  const [estadoCarga, setEstadoCarga] = useState('loading')
  const [intentoCarga, setIntentoCarga] = useState(0)
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todos')
  const [paginaActual, setPaginaActual] = useState('inicio')
  const [categoriaCargando, setCategoriaCargando] = useState(false)
  const temporizadorCategoria = useRef(null)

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
        setProductosDestacados(seleccionarProductosDestacados(productosJson.data))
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
    if (temporizadorCategoria.current) {
      window.clearTimeout(temporizadorCategoria.current)
    }

    setCategoriaCargando(true)
    temporizadorCategoria.current = window.setTimeout(() => {
      setCategoriaSeleccionada(categoria)
      setPaginaActual('productos')
      setCategoriaCargando(false)
    }, 900)
  }

  const seleccionarCategoriaCatalogo = (categoria) => {
    if (temporizadorCategoria.current) {
      window.clearTimeout(temporizadorCategoria.current)
    }

    setCategoriaCargando(true)
    temporizadorCategoria.current = window.setTimeout(() => {
      setCategoriaSeleccionada(categoria)
      setCategoriaCargando(false)
    }, 750)
  }

  useEffect(() => () => {
    if (temporizadorCategoria.current) {
      window.clearTimeout(temporizadorCategoria.current)
    }
  }, [])

  return (
    <main>
      <Menu
        productoSeleccionado={productoSeleccionado}
        seleccionarPagina={seleccionarPagina}
        volverAProductos={volverAProductos}
      />

      {estadoCarga === 'loading' ? (
        <section className="estado-carga" role="status" aria-live="polite">
          <div className="carga-sistema" aria-hidden="true">
            <span className="carga-sol" />
            <span className="carga-orbita carga-orbita-uno"><i /></span>
            <span className="carga-orbita carga-orbita-dos"><i /></span>
            <span className="carga-orbita carga-orbita-tres"><i /></span>
          </div>
          <p>Cargando el multiverso...</p>
        </section>
      ) : estadoCarga === 'error' ? (
        <section className="estado-productos" role="alert">
          <p>No se pudieron cargar los productos. Comprueba tu conexión e inténtalo de nuevo.</p>
          <button type="button" onClick={() => setIntentoCarga((intento) => intento + 1)}>
            Reintentar
          </button>
        </section>
      ) : categoriaCargando ? (
        <section className="estado-carga" role="status" aria-live="polite">
          <div className="carga-sistema" aria-hidden="true">
            <span className="carga-sol" />
            <span className="carga-orbita carga-orbita-uno"><i /></span>
            <span className="carga-orbita carga-orbita-dos"><i /></span>
            <span className="carga-orbita carga-orbita-tres"><i /></span>
          </div>
          <p>Buscando productos...</p>
        </section>
      ) : productoSeleccionado ? (
        <DetalleProducto producto={productoSeleccionado} />
      ) : paginaActual === 'nosotros' ? (
        <Nosotros />
      ) : paginaActual === 'contacto' ? (
        <Contacto />
      ) : paginaActual === 'productos' ? (
        <Catalogo
          categorias={categorias}
          productosDisponibles={productosDisponibles}
          categoriaSeleccionada={categoriaSeleccionada}
          seleccionarCategoria={seleccionarCategoriaCatalogo}
          abrirProducto={abrirProducto}
        />
      ) : (
        <Inicio
          categorias={categorias}
          productosDestacados={productosDestacados}
          seleccionarCategoria={seleccionarCategoriaInicio}
          verCatalogo={() => setPaginaActual('productos')}
          abrirProducto={abrirProducto}
        />
      )}

      <Footer />
    </main>
  )
}

export default App
