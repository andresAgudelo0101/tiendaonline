import './App.css'
import productosJson from './data.json'

function App() {
  const productos = productosJson.data

  return (
    <main>
      <section id="inicio" className="inicio">
        <h1 className="nombre-tienda">
          <img src="/logo.jpg" alt="Logo de La Guaca Tech" />
          <span>Multiverso online</span>
        </h1>
      </section>

      <nav className="menu">
        <a href="#inicio">Inicio</a>
        <a href="#productos">Productos</a>
        <a href="#nosotros">Quiénes somos</a>
        <a href="#contacto">Contacto</a>
      </nav>

    
      <section id="productos" className="seccion">
        <h2>Productos</h2>
        <div className="productos">
          {productos.map((producto) => (
            <div className="producto" key={producto.id}>
              <img src={producto.imagen} alt={producto.nombre} />
              <h2>{producto.nombre}</h2>
              <p>{producto.descripcion}</p>
              <strong>${producto.precio.toLocaleString('es-CO')}</strong>
            </div>
          ))}
        </div>
      </section>

      <section id="nosotros" className="seccion informacion">
        <h2>Quiénes somos</h2>
        <p>
          Somos multiverso online todo lo que quieras lo puedes encontar rapido y facil
          en multiverso online.
        </p>
      </section>

      <section id="contacto" className="seccion informacion">
        <h2>Contacto</h2>
        <p>Escríbenos o visítanos para conocer más sobre nuestros productos.</p>
        <a
          className="whatsapp"
          href="https://wa.me/573108415549?text=Hola%2C%20quiero%20conocer%20m%C3%A1s%20sobre%20La%20Guaca%20Tech"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir conversación de WhatsApp"
        >
          <img
            src="https://cdn.simpleicons.org/whatsapp/25D366"
            alt=""
            width="28"
            height="28"
          />
          Escríbenos por WhatsApp
        </a>
        <iframe
          className="mapa"
          title="Ubicación de La Guaca Tech en El Retiro, Antioquia"
          src="https://www.google.com/maps?q=El%20Retiro%2C%20Antioquia%2C%20Colombia&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>

      <footer className="footer">
        <p>La Guaca Tech &copy; {new Date().getFullYear()}</p>
      </footer>
    </main>
  )
}

export default App
