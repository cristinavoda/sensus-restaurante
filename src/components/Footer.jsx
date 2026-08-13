function Footer() {
  return (
    <footer className="sensus-footer">

      <div className="footer-main">

        <div className="footer-brand">
          <h2>SENSUS</h2>
          <p>
            Restaurante de cocina mediterránea contemporánea.
          </p>
        </div>

        <div className="footer-location">
          <p>Plaça de la Catedral, 4</p>
          <p>25002 Lleida · Catalunya</p>
        </div>

        <div className="footer-contact">
          <a href="tel:+34973000000">
            +34 973 00 00 00
          </a>

          <a href="mailto:reservas@sensuslleida.com">
            reservas@sensuslleida.com
          </a>
        </div>

      </div>

      <div className="footer-bottom">

        <span>
          © {new Date().getFullYear()} Sensus
        </span>

<span className="footer-credit">
  Diseñado por{' '}
  <a href="mailto:cristinavoda483@gmail.com">
    Cristina Voda
  </a>
</span>
 

        <div className="footer-links">
          <a href="/contact">Contacto</a>
          <a href="/reservations">Reservas</a>
        </div>

      </div>

    </footer>
  )
}

export default Footer