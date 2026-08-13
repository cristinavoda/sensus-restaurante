function Contact() {
  return (
    <main className="contact-page">

     

      <header className="contact-hero">

        <p className="contact-eyebrow">
          Sensus · Lleida
        </p>

        <h1>Contact</h1>

        <p className="contact-intro">
          Estamos en el corazón de Lleida,
          <br />
          entre memoria, territorio y presente.
        </p>

      </header>


      
      <section className="contact-location">

        <div className="contact-location-image">
          <img
            src="/lleida-noche.jpg"
            alt="Lleida de noche"
          />
        </div>

        <div className="contact-location-info">

          <p className="contact-eyebrow">
            Encuéntranos
          </p>

          <h2>Sensus</h2>

          <address>
            Plaça de la Catedral, 4
            <br />
            25002 Lleida
            <br />
            Catalunya
          </address>

         <a
  href="https://www.google.com/maps/dir/?api=1&destination=Pla%C3%A7a+de+la+Catedral%2C+4%2C+25002+Lleida%2C+Catalunya"
  target="_blank"
  rel="noopener noreferrer"
  className="contact-line-link"
>
  Cómo llegar
</a>

        </div>

      </section>


      

      <section className="contact-details">

        <div className="contact-detail">

          <p className="contact-eyebrow">
            Reservas
          </p>

          <a href="tel:+34973000000">
            +34 973 000 000
          </a>

        </div>


        <div className="contact-detail">

          <p className="contact-eyebrow">
            Email
          </p>

          <a href="mailto:hola@sensuslleida.com">
            hola@sensuslleida.com
          </a>

        </div>


        <div className="contact-detail">

          <p className="contact-eyebrow">
            Instagram
          </p>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
          >
            @sensuslleida
          </a>

        </div>

      </section>


      

      <section className="contact-form-section">

        <div className="contact-form-heading">

          <p className="contact-eyebrow">
            Escríbenos
          </p>

          <h2>Estamos aquí</h2>

          <p>
            Para cualquier consulta, celebración o
            colaboración, estaremos encantados de escucharte.
          </p>

        </div>


        <form className="contact-form">

          <div className="contact-form-row">

            <div className="contact-field">

              <label htmlFor="contact-name">
                Nombre
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Tu nombre"
              />

            </div>


            <div className="contact-field">

              <label htmlFor="contact-email">
                Email
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="tu@email.com"
              />

            </div>

          </div>


          <div className="contact-field">

            <label htmlFor="contact-subject">
              Asunto
            </label>

            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="¿En qué podemos ayudarte?"
            />

          </div>


          <div className="contact-field">

            <label htmlFor="contact-message">
              Mensaje
            </label>

            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Escribe tu mensaje..."
            />

          </div>


          <button
            type="submit"
            className="sensus-line-button"
          >
            Enviar mensaje
          </button>

        </form>

      </section>


    

      <section className="contact-closing">

        <p>Nos vemos en Sensus.</p>

        <span>
          Lleida · Catalunya
        </span>

      </section>

    </main>
  )
}

export default Contact