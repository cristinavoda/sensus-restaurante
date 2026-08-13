function Home() {
  return (
    <main className="home">
      <video
        className="home-video"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/Video Project 1.mp4" type="video/mp4" />
      </video>

      <div className="home-overlay"></div>

      <section className="home-content">
      
        <p>Restaurante · Gastronomía · Experiencia</p>
      </section>
    </main>
  )
}

export default Home