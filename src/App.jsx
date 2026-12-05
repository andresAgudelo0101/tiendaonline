import { useState } from 'react'
import './App.css'
import productosJson from './data.json'
import Menu from './components/Menu'
import Inicio from './components/Inicio'
import Catalogo from './components/Catalogo'
import DetalleProducto from './components/DetalleProducto'
import Footer from './components/Footer'
import Contacto from './components/Contacto'
import Nosotros from './components/Nosotros'
import { crearNombreCategoria, crearSlugCategoria } from './utils/categorias'

function App() {
  const productos = productosJson.data
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todos')
  const [paginaActual, setPaginaActual] = useState('inicio')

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

      {productoSeleccionado ? (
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
