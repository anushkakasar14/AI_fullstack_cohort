import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <p className="tag">WELCOME TO NEXT.JS</p>

        <h1>
          Learn. Build. <span>Grow.</span>
        </h1>

        <p className="description">
          Practice Next.js routing by building your first
          multi-page website.
        </p>

        <div className="buttons">
          <Link href="/about" className="btn primary">
            Explore More
          </Link>

          <Link href="/contact" className="btn secondary">
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}