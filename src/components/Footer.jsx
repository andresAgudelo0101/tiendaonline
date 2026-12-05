const añoActual = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <p>Multiverso online &copy; {añoActual}</p>
    </footer>
  )
}

export default Footer
