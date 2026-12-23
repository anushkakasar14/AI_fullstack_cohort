
export default function Home() {
  return (
    <div className="container">

      <nav className="navbar">
        <h1>LinkedIn</h1>
        <input type="text" placeholder="Search" />
      </nav>

      <div className="profile">
        <div className="cover"></div>

        <h2>Anushka Kasar</h2>
        <p>AI & Full Stack Developer</p>
        <p>Pune, Maharashtra, India</p>

        <button>Connect</button>
        <button>Message</button>
      </div>

      <div className="section">
        <h2>About</h2>
        <p>
          I am a Computer Science graduate passionate about
          Python, React, Artificial Intelligence and
          Full Stack Development.
        </p>
      </div>

      <div className="section">
        <h2>Experience</h2>
        <h3>AI & Full Stack Developer Intern</h3>
        <p>LearnSynaptics</p>
      </div>

      <div className="section">
        <h2>Education</h2>
        <h3>B.Tech - Computer Science</h3>
        <p>SPPU | 2026</p>
      </div>

      <div className="section">
        <h2>Skills</h2>
        <p>HTML | CSS | JavaScript | React | Python | Generative AI</p>
      </div>

    </div>
  );
}
