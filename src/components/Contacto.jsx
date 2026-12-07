function Contacto() {
  return (
    <section id="contacto" className="seccion informacion">
      <h2>Contacto</h2>
      <p>
        Escríbenos o visítanos. También puedes recoger tus productos personalmente
      </p>
      <div className="contacto-opciones">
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
        <a
          className="correo"
          href="https://mail.google.com/mail/?view=cm&fs=1&to=andres.s.agudelo.e@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enviar correo a andres.s.agudelo.e@gmail.com"
          title="Enviar correo"
        >
          <img
            src="https://cdn.simpleicons.org/gmail/EA4335"
            alt=""
            width="28"
            height="28"
          />
          <span>Correo</span>
        </a>
      </div>
      <iframe
        className="mapa"
        title="Ubicación de Multiverso online en Calle 18 #21-29, El Retiro"
        src="https://www.google.com/maps?q=Calle%2018%20%2321-29%2C%20El%20Retiro%2C%20Antioquia%2C%20Colombia&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </section>
  )
}

export default Contacto
