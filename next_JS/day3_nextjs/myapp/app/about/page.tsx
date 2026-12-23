export default function About() {
  return (
    <main className="container">
      <section className="content-card">
        <p className="tag">WHO WE ARE</p>

        <h1>About Us</h1>

        <p>
          We are learning modern web development
          using Next.js and React.
        </p>

        <div className="info-grid">
          <div className="info-box">
            <h2>01</h2>
            <p>Learn React</p>
          </div>

          <div className="info-box">
            <h2>02</h2>
            <p>Explore Next.js</p>
          </div>

          <div className="info-box">
            <h2>03</h2>
            <p>Build Projects</p>
          </div>
        </div>
      </section>
    </main>
  );
}