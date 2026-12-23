export default function Contact() {
  return (
    <main className="container">
      <section className="content-card">
        <p className="tag">GET IN TOUCH</p>

        <h1>Contact Us</h1>

        <p>
          Have any questions? Send us a message.
        </p>

        <form className="contact-form">
          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            placeholder="Your Message"
            rows={5}
          />

          <button type="submit">
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}