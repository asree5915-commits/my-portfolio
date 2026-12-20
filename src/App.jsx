
import './App.css'

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2>Anusree.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="home" id="home">
        <div className="home-content">
          <h3>Hello, I'm</h3>
          <h1>Anusree P.E</h1>
          <h2>Python Full Stack Developer</h2>

          <p>
            I am a BCA graduate and Python Full Stack Developer.
            I enjoy creating responsive websites and web applications.
          </p>

          <a href="#projects" className="btn">
            View My Projects
          </a>
        </div>
      </section>

      <section className="about" id="about">
        <h2>About <span>Me</span></h2>

        <p>
          I am a BCA graduate passionate about web development.
          I have knowledge of Python, Django, Django REST Framework,
          React and SQL. I enjoy learning new technologies and
          developing useful web applications.
        </p>

        <p>
          My goal is to become a skilled Full Stack Developer
          and work on real-world projects.
        </p>
      </section>

<section className="skills" id="skills">
  <h2>My <span>Skills</span></h2>

  <div className="skills-container">
    <div className="skill-card">Python</div>
    <div className="skill-card">Django</div>
    <div className="skill-card">Django REST Framework</div>
    <div className="skill-card">React</div>
    <div className="skill-card">HTML</div>
    <div className="skill-card">CSS</div>
    <div className="skill-card">SQL</div>
    <div className="skill-card">Git & GitHub</div>
  </div>
</section>

<section className="projects" id="projects">
  <h2>My <span>Projects</span></h2>

  <div className="projects-container">

    <div className="project-card">
      <h3>Event Management System</h3>

      <p>
        A full-stack application where organizers can
        create and manage events. Customers can view
        events, book tickets and make test payments
        using Razorpay.
      </p>

      <h4>Technologies</h4>
      <p>React, Django REST Framework, Python, SQL</p>

      <a
        href="https://github.com/asree5915-commits/EventManagementFrontend"
        target="_blank"
        rel="noreferrer"
      >
        Frontend GitHub
      </a>

      <a
        href="https://github.com/asree5915-commits/EventManagementBackend"
        target="_blank"
        rel="noreferrer"
      >
        Backend GitHub
      </a>
    </div>

    <div className="project-card">
      <h3>Recipe Management API</h3>

      <p>
        A REST API project for managing recipes with
        CRUD operations and user authentication.
      </p>

      <h4>Technologies</h4>
      <p>Python, Django REST Framework, SQL</p>
    </div>

  </div>
</section>

<section className="contact" id="contact">
  <h2>Contact <span>Me</span></h2>

  <p>
    Have a project in mind? Let's work together!
  </p>

  <p>Email: Add your email address</p>

  <a
    href="https://github.com/asree5915-commits"
    target="_blank"
    rel="noreferrer"
    className="btn"
  >
    Visit My GitHub
  </a>
</section>


    </div>
  )
}

export default App
