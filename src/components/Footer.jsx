const añoActual = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <p>Multiverso online &copy; {añoActual}</p>
      <p className="footer-hecho-a-mano">
        Hecho a mano, línea por línea y con mucho cariño. Sin plantillas, solo café y código. ☕
      </p>
    </footer>
  )
}

export default Footer
