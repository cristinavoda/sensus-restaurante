function Reservations() {
  return (
    <main className="reservations-page">

     

      <header className="reservations-hero">

        <p className="reservation-eyebrow">
          Sensus · Lleida
        </p>

        <h1>Reservas</h1>

        <p className="reservations-intro">
          Una mesa. Un momento.
          <br />
          Una experiencia para recordar.
        </p>

      </header>


      

      <section className="reservation-section">

        <div className="reservation-heading">

          <p className="reservation-eyebrow">
            Reserva
          </p>

          <h2>Tu mesa en Sensus</h2>

          <p>
            Déjate llevar por una experiencia gastronómica
            donde el territorio, el producto y la memoria
            se encuentran.
          </p>

        </div>


        <form className="reservation-form">

          <div className="form-row">

            <div className="form-field">
              <label htmlFor="date">
                Fecha
              </label>

              <input
                id="date"
                type="date"
                name="date"
              />
            </div>


            <div className="form-field">
              <label htmlFor="time">
                Hora
              </label>

              <input
                id="time"
                type="time"
                name="time"
              />
            </div>


            <div className="form-field">
              <label htmlFor="guests">
                Comensales
              </label>

              <select id="guests" name="guests" defaultValue="">
                <option value="" disabled>
                  Seleccionar
                </option>

                <option value="2">2 personas</option>
                <option value="3">3 personas</option>
                <option value="4">4 personas</option>
                <option value="5">5 personas</option>
                <option value="6">6 personas</option>
                <option value="7">7 personas</option>
                <option value="8">8 personas</option>
              </select>
            </div>

          </div>


          <div className="form-row">

            <div className="form-field">
              <label htmlFor="name">
                Nombre
              </label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Tu nombre"
              />
            </div>


            <div className="form-field">
              <label htmlFor="email">
                Email
              </label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="tu@email.com"
              />
            </div>

          </div>


          <div className="form-field form-message">

            <label htmlFor="message">
              Mensaje <span>(opcional)</span>
            </label>

            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Celebración, alergias, necesidades especiales..."
            />

          </div>


          <button
            type="submit"
            className="sensus-line-button"
          >
            Solicitar reserva
          </button>

        </form>

      </section>


      

      <div className="reservation-divider">
        <span />
      </div>


     

      <section className="gift-section">

        <div className="gift-heading">

          <p className="reservation-eyebrow">
            Regala
          </p>

          <h2>Una experiencia para compartir</h2>

          <p>
            Hay momentos que merecen convertirse
            en recuerdos.
          </p>

        </div>


        <div className="gift-options">

          <article className="gift-option">

            <span>01</span>

            <h3>Experiencia Sensus</h3>

            <p>
              Una invitación a descubrir nuestra
              cocina y nuestra forma de entender
              la gastronomía.
            </p>

            <button
              type="button"
              className="sensus-line-button"
            >
              Regalar experiencia
            </button>

          </article>


          <article className="gift-option">

            <span>02</span>

            <h3>Boira y Muntanya</h3>

            <p>
              Un recorrido gastronómico inspirado
              en el paisaje de Lleida y los Pirineos.
            </p>

            <button
              type="button"
              className="sensus-line-button"
            >
              Regalar experiencia
            </button>

          </article>


          <article className="gift-option">

            <span>03</span>

            <h3>Sensus para dos</h3>

            <p>
              Una experiencia pensada para compartir
              alrededor de una misma mesa.
            </p>

            <button
              type="button"
              className="sensus-line-button"
            >
              Regalar experiencia
            </button>

          </article>

        </div>

      </section>


      {/* CIERRE */}

      <section className="reservations-closing">

        <p>
          Nos encantará recibirte.
        </p>

        <span>
          Sensus · Lleida
        </span>

      </section>

    </main>
  )
}

export default Reservations