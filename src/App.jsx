import React from 'react';
import { Badge, Button } from 'react-bootstrap';
import {
  BsEnvelope,
  BsTelephone,
  BsGeoAlt,
  BsCalendar,
  BsPerson,
  BsGithub,
  BsGlobe,
} from 'react-icons/bs';

const contactLinks = {
  github: 'https://github.com/tanviikhairnar',
  vercel: 'https://vercel.com/tanvikhairnaars-projects',
};

function App() {
  return (
    <div className="portfolio-bg">
      <div className="a4-sheet">
        <header className="resume-top">
          <div className="name-block">
            <h1 className="resume-name">Tanvi Khairnar</h1>
            <div className="resume-role">Full-Stack Web Developer</div>
            <div className="action-row">
              <Button variant="dark" href={contactLinks.github} target="_blank" className="me-2 action-link">
                <BsGithub className="me-1" /> GitHub
              </Button>
              <Button variant="primary" href={contactLinks.vercel} target="_blank" className="action-link">
                <BsGlobe className="me-1" /> Vercel
              </Button>
            </div>
          </div>
          <div className="contact-block">
            <div className="contact-item"><BsEnvelope /> tanvikhairnar03@gmail.com</div>
            <div className="contact-item"><BsTelephone /> 8237659357</div>
            <div className="contact-item"><BsGeoAlt /> Nashik, Maharashtra, India</div>
            <div className="contact-note">Open to relocate</div>
            <div className="contact-item"><BsCalendar /> 2000-09-03</div>
            <div className="contact-item"><BsPerson /> Female</div>
          </div>
        </header>

        <section className="resume-section">
          <h2>Objective</h2>
          <p>
            To obtain a position as a Full-stack web developer where I can apply my technical skills and engineering
            knowledge to contribute to the success and growth of a progressive company.
          </p>
        </section>

        <section className="resume-section">
          <h2>Education</h2>
          <div className="item">
            <div className="item-title">Full-Stack Development, Treemiti Informatics, Nashik</div>
          </div>
          <div className="item">
            <div className="item-title">Mechanical Engineering, MVP Karmaveer Adv. Baburao Ganpatrao Thakare College of Engineering</div>
            <ul className="item-bullets">
              <li>78.46%</li>
            </ul>
          </div>
          <div className="item">
            <div className="item-title">Diploma in Mechanical Engineering, Guru Gobind Singh Polytechnic, Nashik</div>
            <ul className="item-bullets">
              <li>Three-year avg. 88.26%</li>
            </ul>
          </div>
          <div className="item">
            <div className="item-title">10th, SSC</div>
            <ul className="item-bullets">
              <li>71.0%</li>
            </ul>
          </div>
        </section>

        <section className="resume-section">
          <h2>Skills</h2>
          <div className="skills-grid">

            <div className="skill-group">
              <h3>DevOps/Tools</h3>
              <ul>
                <li>Git, GitHub Actions</li>
                <li>Firebase</li>
              </ul>
            </div>
            <div className="skill-group">
              <h3>Frontend</h3>
              <ul>
                <li>HTML5, CSS3, JavaScript (ES6+)</li>
                <li>React.js, Next.js</li>
                <li>Responsive</li>
                <li>Figma (basic)</li>
              </ul>
            </div>
            <div className="skill-group">
              <h3>Backend</h3>
              {/* <ul>
                <li>Node.js, Express.js, REST APIs</li>
                <li>Authentication (JWT, OAuth)</li>
              </ul> */}
              <ul>
                <li>Node.js, Express.js, REST APIs</li>
                <li>Authentication (JWT, OAuth)</li>
              </ul>
            </div>
            <div className="skill-group">
              <h3>Database</h3>
              <ul>
                <li>MongoDB, MySQL</li>
                <li>Mongoose</li>
              </ul>
            </div>
            <div className="skill-group">
              <h3>Strengths</h3>
              <ul>
                <li>Quick learner</li>
                <li>Team collaboration</li>
                <li>Strong logical thinking</li>
                <li>Communication skills</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="resume-section">
          <h2>Languages Known</h2>
          <div className="inline-list">
            <span>English</span>
            <span>Marathi</span>
            <span>Hindi</span>
          </div>
        </section>

        <section className="resume-section">
          <h2>Internship and Projects</h2>
          <div className="item">
            <div className="item-title">Techflux Solution, Nashik</div>
            <ul className="item-bullets">
              <li>Developed and maintained responsive UI components using Next.js and React.</li>
              <li>Built and deployed the company's website with a focus on performance optimization and SEO.</li>
              <li>Contributed to live/production projects, implementing features and resolving bugs.</li>
              <li>Collaborated with team members to create reusable components and improve development efficiency.</li>
              <li>Applied best practices by writing clean, maintainable, and scalable code.</li>
              <li>Strengthened problem-solving skills through hands-on mini projects and real-world development tasks.</li>
              <li>Utilized Git for version control and debugging techniques during development.</li>
            </ul>
          </div>
        </section>

      </div>
    </div>
  );
}

export default App;
