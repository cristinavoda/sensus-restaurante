const experienceSections = [
  {
    id: 'territory',
    eyebrow: 'El territorio',
    title: 'Lleida',
    text: 'Sensus nace en Lleida, entre la calma de Ponent y la fuerza de un territorio que ha sabido conservar su identidad.',
    image: '/lleida-noche.jpg',
    alt: 'Lleida de noche',
  },
  {
    id: 'place',
    eyebrow: 'El lugar',
    title: 'Entre memoria y presente',
    text: 'Un edificio con historia acoge un espacio donde la arquitectura original convive con un interiorismo contemporáneo, actual y sereno.',
    image: '/sensus.png',
    alt: 'Interior de Sensus',
  },
  {
    id: 'interior',
    eyebrow: 'El interior',
    title: 'Un espacio para sentir',
    text: 'Materiales nobles, luz, textura y proporción crean una atmósfera pensada para acompañar la experiencia gastronómica sin robarle protagonismo.',
    image: '/sensus-lounge.png',
    alt: 'Lounge interior de Sensus',
  },
  {
    id: 'cuisine',
    eyebrow: 'La cocina',
    title: 'Tradición que evoluciona',
    text: 'La cocina de Sensus parte de la memoria mediterránea y la transforma con técnicas contemporáneas, respetando siempre el producto y su origen.',
    image: '/caragols.jpg',
    alt: 'Cargols a la llauna reinterpretados',
  },
  {
    id: 'product',
    eyebrow: 'El producto',
    title: 'El territorio en el plato',
    text: 'Productos, paisajes y recuerdos de Lleida encuentran nuevas formas de expresión en una cocina que mira hacia el futuro sin olvidar de dónde viene.',
    image: '/peras al vino con helado de yogur.jpg',
    alt: 'Peras al vino con helado de yogur',
  },
]

function ExperienceSection({ section, reverse = false }) {
  return (
    <article className={`experience-section ${reverse ? 'reverse' : ''}`}>
      <div className="experience-image">
        <img src={section.image} alt={section.alt} loading="lazy" />
      </div>

      <div className="experience-text">
        <p className="experience-eyebrow">{section.eyebrow}</p>

        <h2>{section.title}</h2>

        <p className="experience-description">
          {section.text}
        </p>
      </div>
    </article>
  )
}

function Experience() {
  return (
    <main className="experience-page">

      {/* INTRO */}

      <header className="experience-hero">

        <p className="experience-eyebrow">
          Sensus
        </p>

        <h1>Experiencia</h1>

        <div className="experience-intro">

          <p>
            Una mirada contemporánea a la memoria,
            el producto y el territorio lleidatà.
          </p>

        </div>

      </header>


      {/* HISTORIA */}

      <section className="experience-story">

        {experienceSections.map((section, index) => (
          <ExperienceSection
            key={section.id}
            section={section}
            reverse={index % 2 !== 0}
          />
        ))}

      </section>


      {/* BOIRA Y MUNTANYA */}

      <section className="experience-boira">

        <div className="boira-text">

          <p className="experience-eyebrow">
            Menú degustación
          </p>

          <h2>Boira y Muntanya</h2>

          <p>
            Un recorrido gastronómico desde la llanura de Ponent
            hasta los valles del Pirineo leridano.
          </p>

          <a href="/menu">
            Descubrir el menú
          </a>

        </div>

      </section>


      {/* CIERRE */}

      <section className="experience-closing">

        <p>
          Memoria que permanece.
        </p>

        <p>
          Producto que inspira.
        </p>

        <p>
          Territorio que nos define.
        </p>

      </section>

    </main>
  )
}

export default Experience