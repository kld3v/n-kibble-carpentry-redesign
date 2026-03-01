import { useState, useEffect, useRef } from 'react'
import './App.css'

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className={`nav ${isScrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__container">
        <div className="nav__logo" onClick={() => scrollToSection('hero')}>
          <span className="nav__logo-mark">NK</span>
          <span className="nav__logo-text">N Kibble Carpentry</span>
        </div>
        <button className={`nav__toggle ${isMobileMenuOpen ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <span></span><span></span><span></span>
        </button>
        <ul className={`nav__links ${isMobileMenuOpen ? 'nav__links--open' : ''}`}>
          <li><button onClick={() => scrollToSection('services')}>Services</button></li>
          <li><button onClick={() => scrollToSection('work')}>Our Work</button></li>
          <li><button onClick={() => scrollToSection('about')}>About</button></li>
          <li><button onClick={() => scrollToSection('contact')} className="nav__cta">Get a Quote</button></li>
        </ul>
      </div>
    </nav>
  )
}

function useAnimateOnScroll() {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true)
    }, { threshold: 0.1 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return [ref, isVisible]
}

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__bg"></div>
      <div className="hero__content">
        <div className="hero__label">Gloucester's Trusted Carpenter</div>
        <h1 className="hero__title">Craftsmanship<br /><span>You Can Trust</span></h1>
        <p className="hero__text">Quality carpentry and joinery for homes across Gloucestershire. From bespoke furniture to complete renovations.</p>
        <div className="hero__actions">
          <a href="#contact" className="btn btn--primary">Get a Free Quote</a>
          <a href="tel:07700900000" className="btn btn--outline">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            Call Now
          </a>
        </div>
      </div>
      <div className="hero__scroll">
        <span>Scroll</span>
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  )
}

function Services() {
  const [ref, isVisible] = useAnimateOnScroll()
  const services = [
    { icon: '🪚', title: 'Bespoke Furniture', desc: 'Custom-built furniture designed to your exact specifications and space requirements.' },
    { icon: '🚪', title: 'Doors & Windows', desc: 'Installation and fitting of internal and external doors, frames, and window solutions.' },
    { icon: '🏠', title: 'Kitchen Fitting', desc: 'Complete kitchen installations including units, worktops, and finishing touches.' },
    { icon: '📐', title: 'Built-in Storage', desc: 'Fitted wardrobes, alcove units, and clever storage solutions for any room.' },
    { icon: '🪜', title: 'Staircases', desc: 'Design and installation of staircases, handrails, and balustrades.' },
    { icon: '🔨', title: 'General Carpentry', desc: 'First and second fix carpentry, renovations, repairs, and maintenance.' }
  ]

  return (
    <section id="services" className="services" ref={ref}>
      <div className={`services__container ${isVisible ? 'animate-in' : ''}`}>
        <div className="services__header">
          <span className="label">What We Do</span>
          <h2>Expert Carpentry Services</h2>
          <p>From small repairs to complete transformations, we bring skill and dedication to every project.</p>
        </div>
        <div className="services__grid">
          {services.map((service, i) => (
            <div className="service-card" key={i}>
              <span className="service-card__icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Work() {
  const [ref, isVisible] = useAnimateOnScroll()
  const projects = [
    { title: 'Oak Staircase', type: 'Staircase' },
    { title: 'Fitted Wardrobes', type: 'Storage' },
    { title: 'Kitchen Installation', type: 'Kitchen' },
    { title: 'Custom Shelving', type: 'Furniture' },
    { title: 'Door Replacement', type: 'Doors' },
    { title: 'Alcove Units', type: 'Storage' }
  ]

  return (
    <section id="work" className="work" ref={ref}>
      <div className={`work__container ${isVisible ? 'animate-in' : ''}`}>
        <div className="work__header">
          <span className="label">Portfolio</span>
          <h2>Recent Projects</h2>
        </div>
        <div className="work__grid">
          {projects.map((project, i) => (
            <div className="work-card" key={i}>
              <div className="work-card__image">
                <span className="work-card__type">{project.type}</span>
              </div>
              <h3>{project.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  const [ref, isVisible] = useAnimateOnScroll()
  return (
    <section id="about" className="about" ref={ref}>
      <div className={`about__container ${isVisible ? 'animate-in' : ''}`}>
        <div className="about__content">
          <span className="label label--light">About Us</span>
          <h2>Quality Craftsmanship, Local Service</h2>
          <p>N Kibble Carpentry is a trusted name in Gloucester for quality carpentry and joinery work. With years of experience and a commitment to excellence, we take pride in every project we complete.</p>
          <p>From bespoke furniture to complete kitchen installations, our attention to detail and dedication to customer satisfaction sets us apart.</p>
          <div className="about__features">
            <div className="feature">
              <span className="feature__icon">✓</span>
              <span>Fully Insured</span>
            </div>
            <div className="feature">
              <span className="feature__icon">✓</span>
              <span>Free Quotes</span>
            </div>
            <div className="feature">
              <span className="feature__icon">✓</span>
              <span>Quality Guaranteed</span>
            </div>
          </div>
        </div>
        <div className="about__stats">
          <div className="stat">
            <span className="stat__number">254+</span>
            <span className="stat__label">Connections</span>
          </div>
          <div className="stat">
            <span className="stat__number">100%</span>
            <span className="stat__label">Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [ref, isVisible] = useAnimateOnScroll()
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you! We\'ll be in touch soon.')
  }

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className={`contact__container ${isVisible ? 'animate-in' : ''}`}>
        <div className="contact__info">
          <span className="label">Get In Touch</span>
          <h2>Ready to Start Your Project?</h2>
          <p>Contact us today for a free, no-obligation quote. We cover Gloucester and the surrounding Gloucestershire area.</p>
          <div className="contact__methods">
            <div className="contact-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span>07700 900000</span>
            </div>
            <div className="contact-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <span>Gloucester, Gloucestershire</span>
            </div>
          </div>
        </div>
        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input type="text" placeholder="Your Name" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="form-row">
            <input type="email" placeholder="Email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            <input type="tel" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
          </div>
          <div className="form-group">
            <textarea placeholder="Tell us about your project..." rows="4" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}></textarea>
          </div>
          <button type="submit" className="btn btn--primary btn--full">Send Message</button>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <span className="footer__logo">NK</span>
          <span>N Kibble Carpentry</span>
        </div>
        <p>&copy; {new Date().getFullYear()} N Kibble Carpentry. Gloucester, Gloucestershire.</p>
      </div>
    </footer>
  )
}

function App() {
  return (
    <div className="app">
      <Navigation />
      <Hero />
      <Services />
      <Work />
      <About />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
