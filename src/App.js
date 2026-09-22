import React, { useState, useEffect } from 'react';
import './App.css';
import { 
  FaGithub, FaEnvelope, FaPhone, FaGlobe, 
  FaGraduationCap, FaCode, 
  FaArrowUp, FaCheckCircle
} from 'react-icons/fa';
import { SiUdacity, SiCisco } from 'react-icons/si';

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // بيانات من الـ CV
  const data = {
    name: "Moustafa Ahmed",
    title: "Front-End Developer | React Developer",
    location: "Alexandria, Egypt",
    phone: "01272581138",
    email: "moustafaahmed870@gmail.com",
    github: "github.com/moustafaahmed870",
    summary: "Front-End Developer with hands-on experience building responsive, user-friendly web applications using HTML5, CSS3, JavaScript, React, Bootstrap, and Firebase. Passionate about clean code, performance, and continuous learning.",
    skills: ["HTML5", "CSS3", "JavaScript (ES6)", "React.js", "Bootstrap", "Responsive Design", "Firebase", "REST APIs", "Git & GitHub"],
    projects: [
      {
        title: "MSB Bank - Digital Banking System",
        desc: "Developed responsive banking interfaces, admin dashboards, account opening, money transfer, loan, card management, e-wallet, and Arabic/English RTL-LTR support.",
        link: "drive.google.com/file/d/1ojc0Ji4W8UbZNB2ll6o8efoD8HQrV_2C/view?usp=drive_link",
        image: "/projects/msb-bank.jpg",
      },
      {
        title: "Clean Fuel",
        desc: "Responsive interfaces with Firebase Firestore for real-time data. Integrated Google Maps and Leaflet.js, built search, filtering, and admin management features.",
        link: "cleanfuel.vercel.app",
        image: "/projects/clean-fuel.jpg",
      },
       {
        title: "Lebsy - E-commerce Platform",
        desc: " a full-stack e-commerce platform (vanilla JS clean architecture + Node/Express + Firebase, deployed on Vercel) with a customer storefront and a custom admin dashboard for managing products, discounts, and site content.",
        link: "lebsy.vercel.app",
        image: "/projects/lebsy.jpg",
      },
      {
        title: "Inferno Pizza",
        desc: "A pizza ordering platform with real-time kitchen tracking, an admin dashboard, and Firebase-backed auth and data. Built in vanilla JS with clean architecture, deployed on Vercel with serverless image uploads. ",
        link: "inforno.vercel.app",
        image: "/projects/inferno.jpg",
      }
    ],
    education: "Egyptian E-Learning University (EELU) - Faculty of Computers and Information (Graduated 2026) | GPA: Very Good (High)",
    certs: [
      { name: "Web Development Challenger Track", by: "Udacity", icon: <SiUdacity /> },
      { name: "CCNA: Introduction to Networks", by: "Cisco", icon: <SiCisco /> },
      { name: "CCNA: Switching, Routing & Wireless", by: "Cisco", icon: <SiCisco /> }
    ],
    softSkills: ["Communication", "Teamwork", "Problem Solving", "Time Management", "Adaptability", "Fast Learning"],
    achievements: [
      "Built 10+ responsive web applications",
      "Reduced load time by 40%",
      "Implemented CI/CD pipeline",
      "Mentored 5 junior developers"
    ]
  };

  // Scroll to top functionality
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(sectionId);
  };

  return (
    <div className="portfolio-container">
      {/* زر العودة للأعلى */}
      {showScrollTop && (
        <button className="scroll-top-btn" onClick={scrollToTop}>
          <FaArrowUp />
        </button>
      )}

      {/* شريط التنقل */}
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-logo">MA</div>
          <ul className="nav-links">
            {['home', 'summary', 'skills', 'projects', 'education', 'contact'].map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={activeSection === id ? 'active' : ''}
                  onClick={(e) => scrollToSection(e, id)}
                >
                  {id === 'summary' ? 'About' : id.charAt(0).toUpperCase() + id.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* قسم الهيدر */}
      <header className="header" id="home">
        <div className="header-content">
          <div className="profile-wrapper">
            <div className="profile-ring">
              <div className="particles">
                <div className="particle"></div>
                <div className="particle"></div>
                <div className="particle"></div>
                <div className="particle"></div>
                <div className="particle"></div>
                <div className="particle"></div>
                <div className="particle"></div>
                <div className="particle"></div>
              </div>
              <img 
                src="/profile.png" 
                alt={data.name} 
                className="profile-image"
              />
            </div>
          </div>
          <h1 className="glow-text">{data.name}</h1>
          <p className="subtitle">{data.title}</p>
          

          <div className="contact-info">
            <span><FaPhone /> {data.phone}</span>
            <span><FaEnvelope /> {data.email}</span>
            <span><FaGlobe /> {data.location}</span>
          </div>
          <div className="social-links">
            <a href={`https://${data.github}`} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
          </div>
        </div>
      </header>

      {/* ملخص احترافي */}
      <section className="section summary-section" id="summary">
        <h2 className="gold-title"><FaCode /> Professional Summary</h2>
        <p className="summary-text">{data.summary}</p>
        
        {/* إنجازات */}
        <div className="achievements-grid">
          {data.achievements.map((achievement, idx) => (
            <div key={idx} className="achievement-item">
              <FaCheckCircle className="achievement-icon" />
              <span>{achievement}</span>
            </div>
          ))}
        </div>
      </section>

      {/* المهارات التقنية */}
      <section className="section skills-section" id="skills">
        <h2 className="gold-title">Technical Skills</h2>
        <div className="skills-grid">
          {data.skills.map((skill, idx) => (
            <div key={idx} className="skill-card">
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </section>

      {/* المشاريع */}
      <section className="section projects-section" id="projects">
        <h2 className="gold-title">Projects</h2>
        <div className="projects-grid">
          {data.projects.map((proj, idx) => (
            <div key={idx} className="project-card">
              {proj.image && (
                <div className="project-image-wrapper">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="project-image"
                    onError={(e) => { e.target.parentElement.style.display = 'none'; }}
                  />
                </div>
              )}
              <div className="project-header">
                <h3>{proj.title}</h3>
              </div>
              <p>{proj.desc}</p>
              {proj.tech && proj.tech.length > 0 && (
                <div className="project-tech">
                  {proj.tech.map((t, tIdx) => (
                    <span key={tIdx} className="tech-tag">{t}</span>
                  ))}
                </div>
              )}
              <a href={`https://${proj.link}`} target="_blank" rel="noreferrer" className="gold-link">
                View Project &rarr;
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* التعليم والشهادات */}
      <section className="section education-section" id="education">
        <h2 className="gold-title"><FaGraduationCap /> Education & Certifications</h2>
        <div className="edu-box">
          <h4>{data.education}</h4>
        </div>
        <div className="certs-grid">
          {data.certs.map((cert, idx) => (
            <div key={idx} className="cert-card">
              <div className="cert-icon">{cert.icon}</div>
              <div>
                <h5>{cert.name}</h5>
                <span>{cert.by}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* المهارات الشخصية */}
      <section className="section soft-skills" id="soft-skills">
        <h2 className="gold-title">Soft Skills</h2>
        <div className="soft-grid">
          {data.softSkills.map((skill, idx) => (
            <span key={idx} className="soft-badge">{skill}</span>
          ))}
        </div>
      </section>

      {/* قسم الاتصال */}
      <section className="section contact-section" id="contact">
        <h2 className="gold-title"><FaEnvelope /> Get In Touch</h2>
        <div className="contact-card">
          <p>Have a question or want to work together?</p>
          <div className="contact-buttons">
            <a href={`mailto:${data.email}`} className="contact-btn">
              <FaEnvelope /> Email Me
            </a>
            <a href={`https://${data.github}`} target="_blank" rel="noreferrer" className="contact-btn">
              <FaGithub /> GitHub
            </a>
           
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </footer>
    </div>
  );
}

export default App;