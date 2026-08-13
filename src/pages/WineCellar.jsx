const wineRegions = [
  {
    id: 'lleida',
    eyebrow: 'El territorio',
    title: 'Vinos de Lleida',
    intro:
      'Una selección que nace de la tierra que nos rodea. Vinos de carácter, paisaje y personalidad.',
    featured: {
      name: 'Cérvoles Garnatxa',
      image: '/1749477105-vino-cervoles-garnatxa-elle-gourmet-6846e55c94905.avif',
    },
    wines: [
      {
        name: 'Castell d’Encús · Thalarn',
        image:
          '/1749477397-vino-castell-d-encus-thalarn-elle-gourmet-ok-6846e7c935b1e.avif',
      },
      {
        name: 'Raimat · Turons de Vallcorba',
        image:
          '/1749477600-raimat-turons-de-vallcorba-elle-gourmet-6846e8b5beb19.avif',
      },
      {
        name: 'Castell del Remei · Oda',
        image:
          '/1749478014-castell-del-remei-oda-vino-elle-gourmet-6846ea4d12cd6.avif',
      },
      {
        name: 'Naltres',
        image:
          '/1749478319-vino-naltres-elle-gourmet-6846eb7bae32a.avif',
      },
    ],
  },

  {
    id: 'spain',
    eyebrow: 'España',
    title: 'Otros territorios',
    intro:
      'Una mirada más allá de Ponent para descubrir otras expresiones del paisaje y la tradición vinícola española.',
    wines: [
      {
        name: 'Ribera del Duero',
        image: '/Ribera del Duero.webp',
      },
      {
        name: 'Scala Dei · Priorat',
        image: '/scala-dei-prior_1.webp',
      },
    ],
  },

  {
    id: 'international',
    eyebrow: 'Selección internacional',
    title: 'Grandes vinos',
    intro:
      'Una selección de referencias internacionales para acompañar momentos excepcionales.',
    featured: {
      name: 'Château Latour',
      image: '/chateau latour.webp',
    },
    wines: [
      {
        name: 'Château Margaux · 2018',
        image: '/chateau-margaux-2018-margaux-bordeaux.jpg',
      },
      {
        name: 'Sassicaia',
        image: '/Sassicaia_-_Tavolo_Cantina_copy-600x337.avif',
      },
    ],
  },

  {
    id: 'cava',
    eyebrow: 'Cava',
    title: 'El brindis',
    intro:
      'Una selección de cavas que celebra la elegancia, el tiempo y la tradición catalana.',
    wines: [
      {
        name: 'Gramona Imperial',
        image: '/botella-de-gramona-imperial-153x300.webp',
      },
      {
        name: 'Recaredo',
        image: '/cava-recaredo-86x300.jpg',
      },
      {
        name: 'Pere Ventura',
        image: '/cava-Pere-Ventura-300x300.webp',
      },
      {
        name: 'AT Roca',
        image: '/at-roca-cava-600x600.webp',
      },
      {
        name: 'Mestres',
        image: '/cava-mestres-151x300.jpg',
      },
    ],
  },
]

function WineCard({ wine }) {
  return (
    <article className="wine-card">
      <div className="wine-card-image">
        <img src={wine.image} alt={wine.name} loading="lazy" />
      </div>

      <h3>{wine.name}</h3>
    </article>
  )
}

function WineRegion({ region }) {
  return (
    <section className={`wine-region wine-region-${region.id}`}>

      <header className="wine-region-header">

        <p className="wine-eyebrow">
          {region.eyebrow}
        </p>

        <h2>{region.title}</h2>

        <p className="wine-region-intro">
          {region.intro}
        </p>

      </header>

      {region.featured && (
        <article className="wine-featured">

          <div className="wine-featured-image">
            <img
              src={region.featured.image}
              alt={region.featured.name}
              loading="lazy"
            />
          </div>

          <div className="wine-featured-name">
            <span>Selección Sensus</span>
            <h3>{region.featured.name}</h3>
          </div>

        </article>
      )}

      <div className="wine-grid">
        {region.wines.map((wine) => (
          <WineCard key={wine.name} wine={wine} />
        ))}
      </div>

    </section>
  )
}

function WineCellar() {
  return (
    <main className="wine-cellar">

      {/* HERO */}

      <header className="wine-hero">

        <div className="wine-hero-image">
          <img
            src="/viñedo.webp"
            alt="Viñedo"
          />
        </div>

        <div className="wine-hero-overlay">
          <p className="wine-eyebrow">
            Sensus · Wine Cellar
          </p>

          <h1>La bodega</h1>

          <p>
            El vino como territorio,
            memoria y paisaje.
          </p>
        </div>

      </header>


      {/* INTRO */}

      <section className="wine-introduction">

        <p className="wine-eyebrow">
          Una selección
        </p>

        <p className="wine-introduction-text">
          Vinos que hablan de la tierra, del tiempo y de las personas
          que la trabajan. Desde Lleida hasta grandes territorios
          vinícolas del mundo.
        </p>

      </section>


      {/* WINE REGIONS */}

      <div className="wine-regions">

        {wineRegions.map((region) => (
          <WineRegion
            key={region.id}
            region={region}
          />
        ))}

      </div>


      {/* GINEBRA */}

      <section className="wine-spirit">

        <div className="wine-spirit-image">
          <img
            src="/ginebra.jpg"
            alt="Ginebra"
            loading="lazy"
          />
        </div>

        <div className="wine-spirit-text">

          <p className="wine-eyebrow">
            Después de la mesa
          </p>

          <h2>Para prolongar la experiencia</h2>

          <p>
            Una selección de destilados para acompañar
            la conversación y prolongar la experiencia Sensus.
          </p>

        </div>

      </section>


      {/* CLOSING */}

      <section className="wine-closing">

        <p>La tierra.</p>
        <p>El tiempo.</p>
        <p>El vino.</p>

      </section>

    </main>
  )
}

export default WineCellar