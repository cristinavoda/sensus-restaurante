const menuSections = [
  {
    title: 'Los Prólogos',
    subtitle: 'Bocados de taberna refinados',
    image: '/gazpacho verde de jalapeos.webp',
    dishes: [
      {
        name: 'El "Tapeo" en un bocado',
        description:
          'Mini macaron de pimentón relleno de mousse de pulpo a la gallega.',
      },
      {
        name: 'Homenaje al mar',
        description:
          'Buñuelo de viento crujiente relleno de un guiso líquido de calamares en su tinta.',
      },
      {
        name: 'La huerta',
        description:
          'Salmorejo cordobés texturizado en un bombón helado con polvo de jamón ibérico de bellota.',
      },
    ],
  },

  {
    title: 'Los Entrantes',
    subtitle: 'La evolución de la huerta y el guiso corto',
    image: '/crema untosa de alubias.jpg',
    dishes: [
      {
        name: 'Las sopas frías',
        description:
          'Gazpacho verde de jalapeños y tomate verde, acompañado de tartar de bogavante azul y emulsión de albahaca.',
      },
      {
        name: 'La legumbre',
        description:
          'Crema untuosa de alubias de Tolosa infusionadas con sarmiento, papada ibérica curada cortada translúcida y aire de guindilla de Ibarra.',
      },
    ],
  },

  {
    title: 'Los Principales',
    subtitle: 'El respeto al punto y al fondo',
    image: '/carnes.webp',
    dishes: [
      {
        name: 'El pescado',
        description:
          'Rodaballo salvaje asado a la parrilla tradicional, emulsionado con un pil-pil de sus propias pieles, aire de ajo tostado y brotes de marisma.',
      },
      {
        name: 'La carne',
        description:
          'Carrillera de ternera lechal glaseada durante 36 horas en su jugo reducido, acompañada de un cremoso puré de patata trufado y esferas de manzana ácida para cortar la grasa.',
      },
    ],
  },

  {
    title: 'Los Postres',
    subtitle: 'El refranero dulce',
    image: '/peras-vino-tinto.jpg',
    dishes: [
      {
        name: 'El pre-postre',
        description:
          'Pera de Lleida confitada lentamente en vino tinto de Costers del Segre, acompañada de helado de yogur.',
        
      },
      {
        name: 'El cierre',
        description:
          'Torrija caramelizada de pan brioche ligero infusionado en leche de oveja aromatizada con azahar, acompañada de helado de canela ahumada en mesa.',
      },
    ],
  },
]

const boiraYMuntanya = [
  {
    category: 'Los Prólogos',
    subtitle: 'Bocados de la llanura',
    image: '/boira.jpg',
    dishes: [
      {
        name: 'La Niebla de Lleida',
        description:
          'Consomé tibio de caza perfumado con tomillo, acompañado de humo frío de romero que evoca la boira leridana.',
         
      },
      {
        name: 'El Caracol',
        description:
          'Crujiente de pan de cristal con tartar de caracol de tierra, un toque sutil de guindilla y alioli emulsionado.',
      },
      {
        name: 'Embutido selecto',
        description:
          'Bombón líquido de Xolís, embutido tradicional del Pallars, cubierto de una fina capa de manteca de cacao.',
      },
    ],
  },

  {
    category: 'Los Entrantes',
    subtitle: 'La huerta y los ríos pirenaicos',
    dishes: [
      {
        name: 'La Trucha del Segre',
        description:
          'Tartar de trucha curada en sal de sargantana, acompañado de texturas de almendra de Balaguer y caviar del Valle de Arán.',
      },
      {
        name: 'El Huerto de Ponent',
        description:
          'Escalivada de berenjena y pimiento rojo asados a la leña, presentada en láminas geométricas con anchoas de costa y helado de aceite de oliva virgen extra Arbequina.',
      },
    ],
  },

  {
    category: 'Los Principales',
    subtitle: 'El bosque y la caza',
    dishes: [
      {
        name: 'El Pescado',
        description:
          'Esturión del Pirineo confitado a baja temperatura en aceite de arbequina, servido con un pil-pil de setas de temporada y brotes de pino.',
      },
      {
        name: 'La Caza',
        description:
          'Pechuga de paloma torcaz o pularda de la zona asada, acompañada de un mole catalán de chocolate de piedra de Agramunt y avellanas, con puré fino de calabaza y membrillo.',
      },
    ],
  },

  {
    category: 'Los Postres',
    subtitle: 'El dulzor de las comarcas',
    dishes: [
      {
        name: 'El Pre-postre',
        description:
          'Sorbete de manzana ácida de las tierras altas con granizado de ginebra artesanal de Lleida y espuma de menta fresca.',
      },
      {
        name: 'El Cierre Tradicional',
        description:
          'Homenaje al Turrón de Agramunt: helado de miel de azahar, bizcocho ligero de avellana, aire de clara de huevo y láminas de oblea crujiente.',
      },
    ],
  },
]

function MenuSection({ title, subtitle, dishes, image }) {
  return (
    <section className="menu-section">

      <header className="menu-section-header">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </header>

      {image && (
        <figure className="menu-section-image">
          <img
            src={image}
            alt=""
            loading="lazy"
          />
        </figure>
      )}

      <div className="menu-dishes">
        {dishes.map((dish) => (
          <article className="menu-dish" key={dish.name}>
            <h3>{dish.name}</h3>
            <p>{dish.description}</p>
          </article>
        ))}
      </div>

    </section>
  )
}


function Menu() {
  return (
    <main className="menu-page">

      <header className="menu-hero">
        <p className="menu-eyebrow"></p>

        <h1>La Carta</h1>

        <p className="menu-intro">
          Mediterránea contemporánea.
          <br />
          Una mirada al producto, al territorio y a la memoria.
        </p>
      </header>

      <div className="menu-content">

        
        <section className="sensus-menu">

          {menuSections.map((section) => (
            <MenuSection
              key={section.title}
              title={section.title}
              subtitle={section.subtitle}
              dishes={section.dishes}
              image={section.image}
            />
          ))}

        </section>


        

        <section className="boira-menu">

          <header className="boira-header">

            <p className="menu-eyebrow">
              Menú degustación
            </p>

            <h2>Boira y Muntanya</h2>

            <p>
              Un recorrido gastronómico desde la llanura de Ponent
              hasta los valles del Pirineo leridano.
            </p>

          </header>


          <div className="boira-content">

            {boiraYMuntanya.map((section) => (
              <MenuSection
                key={section.category}
                title={section.category}
                subtitle={section.subtitle}
                dishes={section.dishes}
                image={section.image}
              />
            ))}

          </div>

        </section>

      </div>

    </main>
  )
}





export default Menu