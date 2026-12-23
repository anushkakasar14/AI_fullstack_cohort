
function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-blue-600 p-4 text-white">
        <h1 className="text-2xl font-bold">
          My Website
        </h1>
        <div className="mt-3 flex gap-6">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section
        id="home"
        className="bg-blue-100 px-6 py-20 text-center"
      >
        <h2 className="mb-4 text-4xl font-bold text-blue-800">
          Welcome to My Website
        </h2>

        <p className="mb-6 text-gray-700">
          Learn, grow, and explore with us.
        </p>

        <button className="rounded bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">
          Get Started
        </button>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-12 text-center">
        <h2 className="mb-4 text-3xl font-bold">
          About Us
        </h2>

        <p className="mx-auto max-w-xl text-gray-600">
          We create simple and useful digital experiences
          to help people learn new skills and achieve their goals.
        </p>
      </section>

      {/* Services Section */}
      <section className="bg-white px-6 py-12">
        <h2 className="mb-8 text-center text-3xl font-bold">
          Our Services
        </h2>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
          <div className="rounded-lg bg-gray-100 p-6 text-center">
            <h3 className="mb-2 text-xl font-bold">
              Web Design
            </h3>
            <p className="text-gray-600">
              Beautiful and responsive websites.
            </p>
          </div>

          <div className="rounded-lg bg-gray-100 p-6 text-center">
            <h3 className="mb-2 text-xl font-bold">
              Development
            </h3>
            <p className="text-gray-600">
              Websites built with modern technologies.
            </p>
          </div>

          <div className="rounded-lg bg-gray-100 p-6 text-center">
            <h3 className="mb-2 text-xl font-bold">
              Support
            </h3>
            <p className="text-gray-600">
              Help and support for your projects.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-12 text-center">
        <h2 className="mb-4 text-3xl font-bold">
          Contact Us
        </h2>
        <p className="text-gray-600">
          Email: hello@example.com
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 p-4 text-center text-white">
        © 2026 My Website. All rights reserved.
      </footer>

    </div>
  )
}

export default App
