import React from "react";
import "./App.css";

function App() {
  return (
    <div>
      {/* NAVBAR */}
      <header className="nav">
        <div className="nav-inner">
          <div className="nav-left">
            <span className="logo">Nikos Kalagasidis</span>
          </div>
          <nav className="nav-right">
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO / HOME SECTION */}
      <section id="home" className="section hero">
        <div className="container">
          <div className="hero-content">
            <h1>Web Developer • Student-Athlete</h1>
            <p>
              I’m a web developer from Greece, focused on building clean, modern,
              and responsive websites. I enjoy creating user-friendly experiences
              and constantly improving my skills through real projects and learning.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-btn">
                View Projects
              </a>
              <a href="#contact" className="primary-btn secondary-btn">
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="section">
        <div className="container">
          <div className="section-header">
            <h2>Projects</h2>
            <p className="section-intro">
              A selection of recent work focused on web development, responsive
              design, clean user interfaces, and real-world coding practice.
            </p>
          </div>

          <div className="cards">
            <div className="card">
              <h3>Tournament Info Portal (React)</h3>
              <p>
                A tournament information portal that allows players to submit scouting requests to recruiters and agencies, helping them get scouted for college volleyball.
              </p>
              <div className="card-links">
                <a href="#!" className="link">
                  Live Demo (coming soon)
                </a>
                <a href="https://github.com/nkalagasidis8848-rgb/-Project-3" className="link">
                  GitHub
                </a>
              </div>
            </div>

            <div className="card">
              <h3>Restaurant Review API</h3>
              <p>
                A back-end project designed to manage restaurants and reviews
                using structured routes, data handling, and API development
                concepts.
              </p>
              <div className="card-links">
                <a href="#!" className="link">
                  Live Demo (coming soon)
                </a>
                <a href="https://github.com/nkalagasidis8848-rgb/Project-2-Final-Week-8" className="link">
                  GitHub 
                </a>
              </div>
            </div>

            <div className="card">
              <h3>Portfolio Website (React)</h3>
              <p>
                A responsive personal portfolio designed to present my projects,
                skills, and background in a simple and professional way.
              </p>
              <div className="card-links">
                <a href="#home" className="link">
                  Live Site (this page)
                </a>
                <a href="#!" className="link">
                  GitHub (coming soon)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>About</h2>
          </div>

          <div className="text-block">
            <p>
              I’m Nikos Kalagasidis, a web developer from Greece currently
              studying at Westcliff University. I’m passionate about building
              modern web applications that are simple, fast, and easy to use.
            </p>
            <p>
              My background in athletics has taught me discipline, consistency,
              and teamwork. I bring that same mindset into development by working
              hard, staying focused, and always trying to improve with every
              project.
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="section">
        <div className="container">
          <div className="section-header">
            <h2>Skills</h2>
            <p className="section-intro">
              Tools and technologies I use to design, build, and improve web
              projects.
            </p>
          </div>

          <div className="cards">
            <div className="card">
              <h3>Front-End</h3>
              <p>
                React, JavaScript, HTML5, CSS3, responsive layout,
                component-based UI, and clean website design.
              </p>
            </div>

            <div className="card">
              <h3>Back-End / APIs</h3>
              <p>
                REST APIs, CRUD operations, validation, authentication basics,
                and working with client-server architecture.
              </p>
            </div>

            <div className="card">
              <h3>Workflow</h3>
              <p>
                Git, GitHub, debugging, project organization, documentation,
                testing, and improving projects through feedback.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="section">
        <div className="container">
          <div className="section-header">
            <h2>Contact</h2>
            <p className="section-intro">
              Want to collaborate or have a question about my work? Send a
              message below and I’ll get back to you.
            </p>
          </div>

          <form className="contact-form">
            <div className="form-row">
              <label>Name</label>
              <input type="text" placeholder="Your name" />
            </div>

            <div className="form-row">
              <label>Email</label>
              <input type="email" placeholder="your@email.com" />
            </div>

            <div className="form-row">
              <label>Message</label>
              <textarea rows="4" placeholder="Tell me what you’re working on..." />
            </div>

            <button type="submit" className="primary-btn">
              Send Message
            </button>

            <p className="contact-note">
              Note: This form is currently UI-only. Feel free to reach out
              through my GitHub or connect with me directly.
            </p>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Nikos Kalagasidis.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;