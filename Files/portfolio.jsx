import React, { useState, useEffect, useRef } from 'react';
import { Mail, Linkedin, Github, Phone, ExternalLink, Code, Download, Sparkles, Cpu, Rocket, Globe, Brain, Zap, CheckCircle2, ChevronDown, Menu, X } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [typingIndex, setTypingIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const roles = [
    'Python Developer',
    'AI Enthusiast',
    'React + Django Developer',
    'Data Structures Enthusiast'
  ];

  // Typing animation effect
  useEffect(() => {
    const currentRole = roles[typingIndex % roles.length];
    const typingSpeed = isDeleting ? 50 : 150;
    
    const timeout = setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setTypingIndex((prev) => prev + 1);
      } else {
        setTypedText(
          isDeleting
            ? currentRole.substring(0, typedText.length - 1)
            : currentRole.substring(0, typedText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, typingIndex]);

  // Custom cursor effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const downloadResume = () => {
    // This will be replaced with actual resume path when deployed
    const link = document.createElement('a');
    link.href = '/Prudhvi_Raju_Vanka_Resume.pdf';
    link.download = 'Prudhvi_Raju_Vanka_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="portfolio-container">
      {/* Custom Cursor */}
      <div 
        className="custom-cursor"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />
      
      {/* Animated Background */}
      <div className="neural-grid"></div>
      
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-logo">
            <Cpu className="logo-icon" />
            <span>Prudhvi Raju</span>
          </div>
          
          <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
          
          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <a onClick={() => scrollToSection('home')}>Home</a>
            <a onClick={() => scrollToSection('about')}>About</a>
            <a onClick={() => scrollToSection('skills')}>Skills</a>
            <a onClick={() => scrollToSection('projects')}>Projects</a>
            <a onClick={() => scrollToSection('experience')}>Experience</a>
            <a onClick={() => scrollToSection('contact')}>Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <div className="hero-image-container fade-in-section">
            <img 
              src="/prudhvi.jpeg" 
              alt="Prudhvi Raju Vanka"
              className="hero-image"
            />
          </div>
          
          <h1 className="hero-name fade-in-section">
            Prudhvi Raju Vanka
          </h1>
          
          <div className="hero-title fade-in-section">
            <span className="title-text">
              AI Enthusiast | Frontend-Focused Full-Stack Developer | Python Developer
            </span>
          </div>
          
          <div className="hero-subtitle fade-in-section">
            <Sparkles size={16} />
            <span>Upcoming Digital Specialist Engineer (DSE) at Infosys (2026)</span>
          </div>
          
          <p className="hero-description fade-in-section">
            I'm a Computer Science graduate passionate about building modern web applications 
            and exploring AI-powered solutions. With strong frontend development experience and 
            practical exposure to backend systems and Python, I focus on creating responsive, 
            scalable, and user-friendly applications.
          </p>
          
          <div className="typing-container fade-in-section">
            <span className="typing-label">Currently exploring:</span>
            <span className="typing-text">{typedText}</span>
            <span className="typing-cursor">|</span>
          </div>
          
          <div className="hero-tags fade-in-section">
            <span className="tag"><Rocket size={14} /> Cracked Infosys DSE 2026</span>
            <span className="tag"><Brain size={14} /> AI Enthusiast</span>
            <span className="tag"><Code size={14} /> Python Developer</span>
            <span className="tag"><Cpu size={14} /> Frontend-Focused Developer</span>
            <span className="tag"><Globe size={14} /> Open to Full-Time & Remote</span>
          </div>
          
          <div className="hero-cta fade-in-section">
            <button className="btn-primary" onClick={() => scrollToSection('projects')}>
              View Projects
            </button>
            <button className="btn-secondary" onClick={() => scrollToSection('contact')}>
              Hire Me
            </button>
            <button className="btn-outline" onClick={downloadResume}>
              <Download size={16} />
              Download Resume
            </button>
          </div>
          
          <div className="scroll-indicator">
            <ChevronDown className="bounce" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section fade-in-section">
        <div className="section-container">
          <h2 className="section-title">
            <Sparkles className="title-icon" />
            About Me
          </h2>
          
          <div className="about-content">
            <div className="about-text">
              <p className="about-paragraph">
                As a Computer Science graduate from Vignan's Institute of Information Technology, 
                I've built a strong foundation in modern web development with a particular focus on 
                frontend technologies. My journey combines practical experience in building scalable 
                applications with a growing interest in AI-powered solutions.
              </p>
              
              <p className="about-paragraph">
                My technical expertise spans from creating responsive React interfaces to implementing 
                backend systems with Django, optimizing database queries, and exploring semantic search 
                using LangChain and FAISS. I approach every project with a focus on performance, 
                scalability, and user experience.
              </p>
              
              <div className="about-highlights">
                <div className="highlight-item">
                  <CheckCircle2 className="highlight-icon" />
                  <span>Strong foundation in DSA, OOPS, and DBMS</span>
                </div>
                <div className="highlight-item">
                  <CheckCircle2 className="highlight-icon" />
                  <span>AI-powered semantic search exposure</span>
                </div>
                <div className="highlight-item">
                  <CheckCircle2 className="highlight-icon" />
                  <span>Frontend-focused development approach</span>
                </div>
                <div className="highlight-item">
                  <CheckCircle2 className="highlight-icon" />
                  <span>Backend exposure with Django & REST APIs</span>
                </div>
                <div className="highlight-item">
                  <CheckCircle2 className="highlight-icon" />
                  <span>Performance optimization mindset</span>
                </div>
                <div className="highlight-item">
                  <CheckCircle2 className="highlight-icon" />
                  <span>Real-world engineering experience</span>
                </div>
              </div>
            </div>
            
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h3>Education</h3>
                  <h4>Vignan's Institute of Information Technology</h4>
                  <p className="timeline-role">B.Tech in Computer Science (AI & Data Science)</p>
                  <p className="timeline-date">2022 – 2026</p>
                  <p className="timeline-detail">CGPA: 8.31/10</p>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h3>Internship</h3>
                  <h4>Symbiosys Technologies</h4>
                  <p className="timeline-role">Python Developer Intern</p>
                  <p className="timeline-date">May 2024 – June 2024</p>
                  <p className="timeline-detail">IT-SEZ, Visakhapatnam</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section fade-in-section">
        <div className="section-container">
          <h2 className="section-title">
            <Zap className="title-icon" />
            Skills & Expertise
          </h2>
          
          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-icon">
                <Code size={32} />
              </div>
              <h3>Programming</h3>
              <div className="skill-tags">
                <span>Python</span>
                <span>C</span>
                <span>SQL</span>
                <span>JavaScript</span>
                <span>HTML</span>
                <span>CSS</span>
              </div>
            </div>
            
            <div className="skill-card">
              <div className="skill-icon">
                <Cpu size={32} />
              </div>
              <h3>Frameworks</h3>
              <div className="skill-tags">
                <span>ReactJS</span>
                <span>Django</span>
                <span>REST APIs</span>
                <span>Pandas</span>
              </div>
            </div>
            
            <div className="skill-card">
              <div className="skill-icon">
                <Brain size={32} />
              </div>
              <h3>AI & Backend</h3>
              <div className="skill-tags">
                <span>LangChain</span>
                <span>FAISS</span>
                <span>Semantic Search</span>
                <span>API Architecture</span>
                <span>Database Optimization</span>
                <span>Performance Tuning</span>
              </div>
            </div>
            
            <div className="skill-card">
              <div className="skill-icon">
                <Sparkles size={32} />
              </div>
              <h3>Core CS</h3>
              <div className="skill-tags">
                <span>Data Structures</span>
                <span>Algorithms</span>
                <span>OOPS</span>
                <span>DBMS</span>
              </div>
            </div>
            
            <div className="skill-card">
              <div className="skill-icon">
                <Zap size={32} />
              </div>
              <h3>Tools</h3>
              <div className="skill-tags">
                <span>Git</span>
                <span>GitHub</span>
                <span>MySQL</span>
                <span>SQLite</span>
                <span>VS Code</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section fade-in-section">
        <div className="section-container">
          <h2 className="section-title">
            <Rocket className="title-icon" />
            Featured Projects
          </h2>
          
          <div className="projects-container">
            {/* Project 1: Sculpt */}
            <div className="project-card">
              <div className="project-header">
                <h3>Sculpt — AI Semantic Search Engine</h3>
                <div className="project-badges">
                  <span className="badge-featured">⭐ Featured AI Project</span>
                </div>
              </div>
              
              <p className="project-description">
                AI-powered semantic search engine using LLM embeddings and vector similarity 
                search to enhance content retrieval accuracy across video and web data.
              </p>
              
              <div className="project-highlights">
                <h4>Key Features</h4>
                <ul>
                  <li>LangChain + FAISS integration for vector similarity search</li>
                  <li>React frontend with Django backend architecture</li>
                  <li>Context-aware retrieval with PaLM embeddings</li>
                  <li>Reduced query latency and improved search relevance</li>
                  <li>Streamlined transcription pipelines for video content</li>
                </ul>
              </div>
              
              <div className="project-contributions">
                <h4>My Contributions</h4>
                <ul>
                  <li>Contributed to React-based frontend interface</li>
                  <li>Assisted in LangChain + FAISS integration</li>
                  <li>Supported backend API integration using Django</li>
                  <li>Helped improve search efficiency and UI experience</li>
                </ul>
              </div>
              
              <div className="project-tech">
                <span className="tech-tag">Python</span>
                <span className="tech-tag">React</span>
                <span className="tech-tag">Django</span>
                <span className="tech-tag">LangChain</span>
                <span className="tech-tag">FAISS</span>
                <span className="tech-tag">REST APIs</span>
              </div>
              
              <div className="project-links">
                <button className="btn-project">
                  <Code size={16} />
                  Source Code
                </button>
              </div>
            </div>
            
            {/* Project 2: Canteen-Ease */}
            <div className="project-card">
              <div className="project-header">
                <h3>Canteen-Ease — Order Management System</h3>
              </div>
              
              <p className="project-description">
                Full-stack order management platform with real-time tracking and automated 
                inventory support, handling 1,000+ daily transactions with 99.9% uptime.
              </p>
              
              <div className="project-metrics">
                <div className="metric-item">
                  <span className="metric-value">35%</span>
                  <span className="metric-label">Faster Processing</span>
                </div>
                <div className="metric-item">
                  <span className="metric-value">1000+</span>
                  <span className="metric-label">Daily Transactions</span>
                </div>
                <div className="metric-item">
                  <span className="metric-value">99.9%</span>
                  <span className="metric-label">Uptime</span>
                </div>
              </div>
              
              <div className="project-highlights">
                <h4>Key Features</h4>
                <ul>
                  <li>React + Django full-stack architecture</li>
                  <li>Real-time order tracking system</li>
                  <li>Automated inventory reconciliation</li>
                  <li>Secure authentication & CRUD APIs</li>
                  <li>Optimized database schema for scale</li>
                </ul>
              </div>
              
              <div className="project-contributions">
                <h4>My Contributions</h4>
                <ul>
                  <li>Built and improved responsive frontend components</li>
                  <li>Integrated REST APIs with React</li>
                  <li>Assisted backend integration with Django</li>
                  <li>Contributed to performance improvements</li>
                </ul>
              </div>
              
              <div className="project-tech">
                <span className="tech-tag">React</span>
                <span className="tech-tag">Django</span>
                <span className="tech-tag">REST APIs</span>
                <span className="tech-tag">SQL</span>
                <span className="tech-tag">Authentication</span>
              </div>
              
              <div className="project-links">
                <button className="btn-project">
                  <Code size={16} />
                  Source Code
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience-section fade-in-section">
        <div className="section-container">
          <h2 className="section-title">
            <Cpu className="title-icon" />
            Professional Experience
          </h2>
          
          <div className="experience-timeline">
            <div className="experience-card">
              <div className="experience-dot"></div>
              <div className="experience-content">
                <h3>Python Developer Intern</h3>
                <h4>Symbiosys Technologies</h4>
                <p className="experience-date">May 2024 – June 2024 | IT-SEZ, Visakhapatnam</p>
                
                <div className="experience-details">
                  <ul>
                    <li>Contributed to asset management system development using Python and SQL</li>
                    <li>Assisted in automation of internal data workflows, improving efficiency</li>
                    <li>Optimized SQL queries through indexing and tuning, improving retrieval performance by 30%</li>
                    <li>Supported backend reliability improvements and data accuracy enhancements</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="certifications-section fade-in-section">
        <div className="section-container">
          <h2 className="section-title">
            <Sparkles className="title-icon" />
            Certifications
          </h2>
          
          <div className="cert-grid">
            <div className="cert-card">
              <div className="cert-icon">🐍</div>
              <h3>Cisco Python Essentials</h3>
              <p>Python Essentials 1 & 2</p>
            </div>
            
            <div className="cert-card">
              <div className="cert-icon">📊</div>
              <h3>Deloitte</h3>
              <p>Data Analytics</p>
            </div>
            
            <div className="cert-card">
              <div className="cert-icon">🤖</div>
              <h3>EDX</h3>
              <p>Introduction to Machine Learning & AI</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Hire Me Section */}
      <section id="why-hire" className="why-hire-section fade-in-section">
        <div className="section-container">
          <h2 className="section-title">
            <Brain className="title-icon" />
            Why Work With Me
          </h2>
          
          <div className="why-hire-content">
            <div className="why-hire-grid">
              <div className="why-card">
                <Cpu className="why-icon" />
                <h3>Scalable Engineering</h3>
                <p>Frontend-first mindset with clean, maintainable architecture</p>
              </div>
              
              <div className="why-card">
                <Code className="why-icon" />
                <h3>Full-Stack Exposure</h3>
                <p>Backend experience with Django and REST API development</p>
              </div>
              
              <div className="why-card">
                <Brain className="why-icon" />
                <h3>AI Implementation</h3>
                <p>Real-world experience with LangChain, FAISS, and semantic search</p>
              </div>
              
              <div className="why-card">
                <Zap className="why-icon" />
                <h3>Performance Focus</h3>
                <p>Optimization mindset for database queries and system efficiency</p>
              </div>
              
              <div className="why-card">
                <Rocket className="why-icon" />
                <h3>Production Ready</h3>
                <p>Experience with scalable systems handling 1,000+ daily transactions</p>
              </div>
              
              <div className="why-card">
                <Sparkles className="why-icon" />
                <h3>Corporate Ready</h3>
                <p>Selected as Infosys Digital Specialist Engineer (DSE) 2026</p>
              </div>
            </div>
            
            <div className="why-cta">
              <h3>Let's Build Something Impactful Together</h3>
              <button className="btn-primary" onClick={() => scrollToSection('contact')}>
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section fade-in-section">
        <div className="section-container">
          <h2 className="section-title">
            <Mail className="title-icon" />
            Let's Connect
          </h2>
          
          <div className="contact-availability">
            <h3>Currently Open To:</h3>
            <div className="availability-tags">
              <span>💼 Full-Time Roles</span>
              <span>🎯 Internships</span>
              <span>🌍 Remote Opportunities</span>
              <span>💻 Frontend / Full-Stack Positions</span>
            </div>
          </div>
          
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-card">
                <Mail className="contact-icon" />
                <div>
                  <h4>Email</h4>
                  <a href="mailto:prudhviraju.v04@gmail.com">prudhviraju.v04@gmail.com</a>
                </div>
              </div>
              
              <div className="contact-card">
                <Phone className="contact-icon" />
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+919398845061">+91 93988-45061</a>
                </div>
              </div>
              
              <div className="contact-card">
                <Linkedin className="contact-icon" />
                <div>
                  <h4>LinkedIn</h4>
                  <a href="https://linkedin.com/in/prudhvi-raju-v" target="_blank" rel="noopener noreferrer">
                    linkedin.com/in/prudhvi-raju-v
                  </a>
                </div>
              </div>
              
              <div className="contact-card">
                <Github className="contact-icon" />
                <div>
                  <h4>GitHub</h4>
                  <a href="https://github.com/prudhvi-04-git" target="_blank" rel="noopener noreferrer">
                    github.com/prudhvi-04-git
                  </a>
                </div>
              </div>
            </div>
            
            <div className="contact-form-container">
              <form className="contact-form">
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" placeholder="Your name" required />
                </div>
                
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="your.email@example.com" required />
                </div>
                
                <div className="form-group">
                  <label>Subject</label>
                  <input type="text" placeholder="What's this about?" required />
                </div>
                
                <div className="form-group">
                  <label>Message</label>
                  <textarea rows="5" placeholder="Tell me about your project or opportunity..." required></textarea>
                </div>
                
                <button type="submit" className="btn-primary">
                  Send Message
                  <ExternalLink size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>© 2026 Prudhvi Raju Vanka. Built with React & passion for clean code.</p>
          <div className="footer-links">
            <a href="https://linkedin.com/in/prudhvi-raju-v" target="_blank" rel="noopener noreferrer">
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/prudhvi-04-git" target="_blank" rel="noopener noreferrer">
              <Github size={20} />
            </a>
            <a href="mailto:prudhviraju.v04@gmail.com">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </footer>

      {/* Styles */}
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'SF Pro Display', sans-serif;
          background: #0A0F1F;
          color: #E8EDF4;
          overflow-x: hidden;
          cursor: none;
        }

        .portfolio-container {
          position: relative;
          min-height: 100vh;
        }

        /* Custom Cursor */
        .custom-cursor {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(59, 130, 246, 0.5);
          border-radius: 50%;
          position: fixed;
          pointer-events: none;
          z-index: 9999;
          transition: all 0.1s ease;
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
        }

        /* Neural Grid Background */
        .neural-grid {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            linear-gradient(rgba(59, 130, 246, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.03) 1px, transparent 1px);
          background-size: 50px 50px;
          pointer-events: none;
          z-index: 0;
          animation: gridMove 20s linear infinite;
        }

        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }

        /* Navigation */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: rgba(10, 15, 31, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(59, 130, 246, 0.1);
          z-index: 1000;
          padding: 1rem 2rem;
        }

        .nav-content {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1.25rem;
          font-weight: 600;
          color: #3B82F6;
        }

        .logo-icon {
          animation: rotate 10s linear infinite;
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: #E8EDF4;
          cursor: pointer;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-links a {
          color: #E8EDF4;
          text-decoration: none;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: #3B82F6;
          transition: width 0.3s ease;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .nav-links a:hover {
          color: #3B82F6;
        }

        /* Hero Section */
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6rem 2rem 4rem;
          position: relative;
          z-index: 1;
        }

        .hero-content {
          max-width: 900px;
          text-align: center;
        }

        .hero-image-container {
          margin: 0 auto 2rem;
          width: 200px;
          height: 200px;
          position: relative;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .hero-image {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #3B82F6;
          box-shadow: 
            0 0 30px rgba(59, 130, 246, 0.5),
            0 0 60px rgba(59, 130, 246, 0.3),
            inset 0 0 20px rgba(59, 130, 246, 0.1);
        }

        .hero-name {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #3B82F6, #60A5FA, #93C5FD);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: glow 2s ease-in-out infinite alternate;
        }

        @keyframes glow {
          from { filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.5)); }
          to { filter: drop-shadow(0 0 20px rgba(59, 130, 246, 0.8)); }
        }

        .hero-title {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          color: #93C5FD;
        }

        .hero-subtitle {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(59, 130, 246, 0.1);
          padding: 0.5rem 1.5rem;
          border-radius: 50px;
          border: 1px solid rgba(59, 130, 246, 0.3);
          margin-bottom: 2rem;
          font-size: 0.95rem;
          color: #60A5FA;
        }

        .hero-description {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #CBD5E1;
          margin-bottom: 2rem;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
        }

        .typing-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 2rem;
          font-size: 1.1rem;
        }

        .typing-label {
          color: #94A3B8;
        }

        .typing-text {
          color: #3B82F6;
          font-weight: 600;
          min-width: 250px;
          text-align: left;
        }

        .typing-cursor {
          color: #3B82F6;
          animation: blink 1s infinite;
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }

        .hero-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          justify-content: center;
          margin-bottom: 3rem;
        }

        .tag {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(59, 130, 246, 0.1);
          padding: 0.5rem 1rem;
          border-radius: 50px;
          border: 1px solid rgba(59, 130, 246, 0.3);
          font-size: 0.9rem;
          color: #93C5FD;
          transition: all 0.3s ease;
        }

        .tag:hover {
          background: rgba(59, 130, 246, 0.2);
          border-color: rgba(59, 130, 246, 0.5);
          transform: translateY(-2px);
        }

        .hero-cta {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-primary, .btn-secondary, .btn-outline, .btn-project {
          padding: 0.875rem 2rem;
          border-radius: 50px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          border: none;
        }

        .btn-primary {
          background: linear-gradient(135deg, #3B82F6, #2563EB);
          color: white;
          box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(59, 130, 246, 0.6);
        }

        .btn-secondary {
          background: rgba(59, 130, 246, 0.1);
          color: #3B82F6;
          border: 2px solid #3B82F6;
        }

        .btn-secondary:hover {
          background: rgba(59, 130, 246, 0.2);
          transform: translateY(-2px);
        }

        .btn-outline {
          background: transparent;
          color: #93C5FD;
          border: 2px solid rgba(59, 130, 246, 0.3);
        }

        .btn-outline:hover {
          background: rgba(59, 130, 246, 0.1);
          border-color: #3B82F6;
          transform: translateY(-2px);
        }

        .scroll-indicator {
          margin-top: 4rem;
          color: #3B82F6;
        }

        .bounce {
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }

        /* Section Styles */
        section {
          padding: 5rem 2rem;
          position: relative;
          z-index: 1;
        }

        .section-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 3rem;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          color: #E8EDF4;
        }

        .title-icon {
          color: #3B82F6;
        }

        /* Fade In Animation */
        .fade-in-section {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .fade-in-section.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* About Section */
        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: start;
        }

        .about-paragraph {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #CBD5E1;
          margin-bottom: 1.5rem;
        }

        .about-highlights {
          margin-top: 2rem;
        }

        .highlight-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
          color: #CBD5E1;
        }

        .highlight-icon {
          color: #3B82F6;
          flex-shrink: 0;
        }

        .timeline {
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 20px;
          padding: 2rem;
          backdrop-filter: blur(10px);
        }

        .timeline-item {
          position: relative;
          padding-left: 2rem;
          padding-bottom: 2rem;
        }

        .timeline-item:last-child {
          padding-bottom: 0;
        }

        .timeline-item::before {
          content: '';
          position: absolute;
          left: 8px;
          top: 24px;
          bottom: 0;
          width: 2px;
          background: rgba(59, 130, 246, 0.3);
        }

        .timeline-item:last-child::before {
          display: none;
        }

        .timeline-dot {
          position: absolute;
          left: 0;
          top: 0;
          width: 18px;
          height: 18px;
          background: #3B82F6;
          border-radius: 50%;
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
        }

        .timeline-content h3 {
          font-size: 0.875rem;
          color: #60A5FA;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 0.5rem;
        }

        .timeline-content h4 {
          font-size: 1.25rem;
          color: #E8EDF4;
          margin-bottom: 0.25rem;
        }

        .timeline-role {
          color: #94A3B8;
          margin-bottom: 0.25rem;
        }

        .timeline-date {
          color: #64748B;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .timeline-detail {
          color: #3B82F6;
          font-size: 0.9rem;
        }

        /* Skills Section */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .skill-card {
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 20px;
          padding: 2rem;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .skill-card:hover {
          transform: translateY(-5px);
          border-color: rgba(59, 130, 246, 0.5);
          box-shadow: 0 10px 30px rgba(59, 130, 246, 0.2);
        }

        .skill-icon {
          color: #3B82F6;
          margin-bottom: 1rem;
        }

        .skill-card h3 {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          color: #E8EDF4;
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .skill-tags span {
          background: rgba(59, 130, 246, 0.1);
          padding: 0.4rem 0.8rem;
          border-radius: 20px;
          font-size: 0.85rem;
          color: #93C5FD;
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        /* Projects Section */
        .projects-container {
          display: grid;
          gap: 3rem;
        }

        .project-card {
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 20px;
          padding: 2.5rem;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .project-card:hover {
          border-color: rgba(59, 130, 246, 0.5);
          box-shadow: 0 10px 40px rgba(59, 130, 246, 0.2);
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .project-header h3 {
          font-size: 1.75rem;
          color: #E8EDF4;
        }

        .project-badges {
          display: flex;
          gap: 0.5rem;
        }

        .badge-featured {
          background: linear-gradient(135deg, #3B82F6, #2563EB);
          padding: 0.4rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          color: white;
        }

        .project-description {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #CBD5E1;
          margin-bottom: 2rem;
        }

        .project-metrics {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .metric-item {
          text-align: center;
          padding: 1.5rem;
          background: rgba(59, 130, 246, 0.1);
          border-radius: 15px;
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        .metric-value {
          display: block;
          font-size: 2rem;
          font-weight: 700;
          color: #3B82F6;
          margin-bottom: 0.5rem;
        }

        .metric-label {
          display: block;
          font-size: 0.9rem;
          color: #94A3B8;
        }

        .project-highlights, .project-contributions {
          margin-bottom: 2rem;
        }

        .project-highlights h4, .project-contributions h4 {
          font-size: 1.1rem;
          color: #93C5FD;
          margin-bottom: 1rem;
        }

        .project-highlights ul, .project-contributions ul {
          list-style: none;
          padding-left: 0;
        }

        .project-highlights li, .project-contributions li {
          padding-left: 1.5rem;
          margin-bottom: 0.75rem;
          color: #CBD5E1;
          position: relative;
        }

        .project-highlights li::before, .project-contributions li::before {
          content: '▹';
          position: absolute;
          left: 0;
          color: #3B82F6;
          font-size: 1.2rem;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }

        .tech-tag {
          background: rgba(59, 130, 246, 0.1);
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.9rem;
          color: #60A5FA;
          border: 1px solid rgba(59, 130, 246, 0.3);
        }

        .project-links {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .btn-project {
          background: rgba(59, 130, 246, 0.1);
          color: #3B82F6;
          border: 2px solid #3B82F6;
        }

        .btn-project:hover {
          background: rgba(59, 130, 246, 0.2);
          transform: translateY(-2px);
        }

        /* Experience Section */
        .experience-timeline {
          max-width: 800px;
          margin: 0 auto;
        }

        .experience-card {
          position: relative;
          padding-left: 3rem;
          padding-bottom: 2rem;
        }

        .experience-dot {
          position: absolute;
          left: 0;
          top: 0;
          width: 20px;
          height: 20px;
          background: #3B82F6;
          border-radius: 50%;
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
        }

        .experience-content {
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 20px;
          padding: 2rem;
          backdrop-filter: blur(10px);
        }

        .experience-content h3 {
          font-size: 1.5rem;
          color: #E8EDF4;
          margin-bottom: 0.5rem;
        }

        .experience-content h4 {
          font-size: 1.1rem;
          color: #60A5FA;
          margin-bottom: 0.5rem;
        }

        .experience-date {
          color: #94A3B8;
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
        }

        .experience-details ul {
          list-style: none;
          padding-left: 0;
        }

        .experience-details li {
          padding-left: 1.5rem;
          margin-bottom: 0.75rem;
          color: #CBD5E1;
          position: relative;
        }

        .experience-details li::before {
          content: '▹';
          position: absolute;
          left: 0;
          color: #3B82F6;
          font-size: 1.2rem;
        }

        /* Certifications Section */
        .cert-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .cert-card {
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 20px;
          padding: 2rem;
          text-align: center;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .cert-card:hover {
          transform: translateY(-5px);
          border-color: rgba(59, 130, 246, 0.5);
          box-shadow: 0 10px 30px rgba(59, 130, 246, 0.2);
        }

        .cert-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .cert-card h3 {
          font-size: 1.25rem;
          color: #E8EDF4;
          margin-bottom: 0.5rem;
        }

        .cert-card p {
          color: #94A3B8;
        }

        /* Why Hire Section */
        .why-hire-content {
          max-width: 1000px;
          margin: 0 auto;
        }

        .why-hire-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .why-card {
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 20px;
          padding: 2rem;
          text-align: center;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .why-card:hover {
          transform: translateY(-5px);
          border-color: rgba(59, 130, 246, 0.5);
          box-shadow: 0 10px 30px rgba(59, 130, 246, 0.2);
        }

        .why-icon {
          color: #3B82F6;
          margin-bottom: 1rem;
        }

        .why-card h3 {
          font-size: 1.25rem;
          color: #E8EDF4;
          margin-bottom: 0.75rem;
        }

        .why-card p {
          color: #94A3B8;
          line-height: 1.6;
        }

        .why-cta {
          text-align: center;
          padding: 3rem;
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 20px;
          backdrop-filter: blur(10px);
        }

        .why-cta h3 {
          font-size: 2rem;
          color: #E8EDF4;
          margin-bottom: 2rem;
        }

        /* Contact Section */
        .contact-availability {
          text-align: center;
          margin-bottom: 3rem;
        }

        .contact-availability h3 {
          font-size: 1.5rem;
          color: #93C5FD;
          margin-bottom: 1.5rem;
        }

        .availability-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: center;
        }

        .availability-tags span {
          background: rgba(59, 130, 246, 0.1);
          padding: 0.75rem 1.5rem;
          border-radius: 50px;
          border: 1px solid rgba(59, 130, 246, 0.3);
          color: #93C5FD;
          font-size: 1rem;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: start;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-card {
          display: flex;
          align-items: start;
          gap: 1rem;
          padding: 1.5rem;
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 15px;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .contact-card:hover {
          border-color: rgba(59, 130, 246, 0.5);
          transform: translateX(5px);
        }

        .contact-icon {
          color: #3B82F6;
          flex-shrink: 0;
        }

        .contact-card h4 {
          font-size: 0.9rem;
          color: #94A3B8;
          margin-bottom: 0.25rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .contact-card a {
          color: #E8EDF4;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .contact-card a:hover {
          color: #3B82F6;
        }

        .contact-form-container {
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 20px;
          padding: 2rem;
          backdrop-filter: blur(10px);
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          color: #93C5FD;
          font-weight: 500;
        }

        .form-group input,
        .form-group textarea {
          background: rgba(10, 15, 31, 0.5);
          border: 1px solid rgba(59, 130, 246, 0.3);
          border-radius: 10px;
          padding: 0.875rem;
          color: #E8EDF4;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #3B82F6;
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
        }

        .form-group textarea {
          resize: vertical;
        }

        /* Footer */
        .footer {
          background: rgba(10, 15, 31, 0.8);
          border-top: 1px solid rgba(59, 130, 246, 0.1);
          padding: 2rem;
          text-align: center;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .footer-content p {
          color: #94A3B8;
        }

        .footer-links {
          display: flex;
          gap: 1.5rem;
        }

        .footer-links a {
          color: #94A3B8;
          transition: all 0.3s ease;
        }

        .footer-links a:hover {
          color: #3B82F6;
          transform: translateY(-2px);
        }

        /* Responsive Design */
        @media (max-width: 968px) {
          .mobile-menu-btn {
            display: block;
          }

          .nav-links {
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background: rgba(10, 15, 31, 0.95);
            backdrop-filter: blur(20px);
            flex-direction: column;
            padding: 2rem;
            gap: 1.5rem;
            border-bottom: 1px solid rgba(59, 130, 246, 0.2);
            transform: translateY(-100%);
            opacity: 0;
            transition: all 0.3s ease;
          }

          .nav-links.active {
            transform: translateY(0);
            opacity: 1;
          }

          .hero-name {
            font-size: 2.5rem;
          }

          .about-content,
          .contact-content {
            grid-template-columns: 1fr;
          }

          .skills-grid,
          .why-hire-grid {
            grid-template-columns: 1fr;
          }

          .project-header {
            flex-direction: column;
          }

          .footer-content {
            flex-direction: column;
            text-align: center;
          }
        }

        @media (max-width: 640px) {
          .hero-name {
            font-size: 2rem;
          }

          .hero-title {
            font-size: 1rem;
          }

          .section-title {
            font-size: 2rem;
          }

          .hero-cta {
            flex-direction: column;
            width: 100%;
          }

          .btn-primary, .btn-secondary, .btn-outline {
            width: 100%;
            justify-content: center;
          }

          .typing-container {
            flex-direction: column;
          }

          .typing-text {
            text-align: center;
          }

          .custom-cursor {
            display: none;
          }

          body {
            cursor: auto;
          }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
