import React, { useState, useEffect, createContext, useContext } from 'react';
import {
  Heart,
  Phone,
  Mail,
  MapPin,
  Twitter,
  Instagram,
  Github,
  Facebook,
  CheckCircle,
  Users,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Send,
  Quote,
  Star,
  ChevronUp,
  ChevronDown,
  Accessibility,
  Sun,
  Moon
} from 'lucide-react';
import { Link, useLocation } from "react-router-dom";

// Theme Context
const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('ui-theme');
    return saved || 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('ui-theme', newTheme);
    setTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};


const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

// Theme Toggle Component
const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      <Sun className="sun-icon" />
      <Moon className="moon-icon" />
      <span className="sr-only">Toggle theme</span>
    </button>
  );
};

// Header Component
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper to determine if link is active
  const isActive = (pathname) => {
    // Allow partial match for subpages (e.g., /pages/abc still highlights /pages)
    if (pathname === "/") return location.pathname === "/";
    return location.pathname.startsWith(pathname);
  };

  return (
    <header>
      {/* Top bar */}
      <div className="header-top">
        <div className="container">
          <div className="header-top-content">
            <div className="contact-info">
              <div className="contact-item">
                  <MapPin className="contact-icon" />
                  <span>P.O. Box 8, Harare, Zimbabwe</span>
              </div>
              <div className="contact-item">
                <Phone
                 className="contact-icon" />
                <span>+263 784714309</span>
              </div>
              <div className="contact-item">
                <Mail className="contact-icon" />
                <span>ablebility2025@gmail.com</span>
              </div>
            </div>
            <div className="social-icons">
              <Twitter className="social-icon" />
              <Instagram className="social-icon" />
              <Github className="social-icon" />
              <Facebook className="social-icon" />
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className={`header-nav ${isScrolled ? "scrolled" : ""}`}>
        <div className="container">
          <div className="nav-content">
            <div className="logo">
              <Link to="/">
                <img src="/logo.png" alt="ABLE Logo" className="logo-img" />
              </Link>
            </div>

            <nav className="navigation">
              <Link to="/" className={`nav-link${isActive("/") ? " active" : ""}`}>Home</Link>

              <div className="nav-dropdown">
                <Link to="/causes" className={`nav-link${isActive("/causes") ? " active" : ""}`}>
                  Causes
                  <svg className="dropdown-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </Link>
                <div className="dropdown-menu">
                  <Link to="/causes#education-support" className="dropdown-item">Education Support</Link>
                  <Link to="/causes#technology-access" className="dropdown-item">Technology Access</Link>
                  <Link to="/causes#teacher-training" className="dropdown-item">Teacher Training</Link>
                </div>
              </div>

              <Link to="/about" className={`nav-link${isActive("/about") ? " active" : ""}`}>About</Link>

              <div className="nav-dropdown">
                <Link to="/pages" className={`nav-link${isActive("/pages") ? " active" : ""}`}>
                  Pages
                  <svg className="dropdown-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </Link>
                <div className="dropdown-menu">
                  <Link to="/pages#our-mission" className="dropdown-item">Our Mission</Link>
                  <Link to="/pages#our-team" className="dropdown-item">Our Team</Link>
                  <Link to="/pages#impact-stories" className="dropdown-item">Impact Stories</Link>
                  <Link to="/pages#annual-reports" className="dropdown-item">Annual Reports</Link>
                </div>
              </div>

              <div className="nav-dropdown">
                <Link to="/news" className={`nav-link${isActive("/news") ? " active" : ""}`}>
                  News
                  <svg className="dropdown-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </Link>
                <div className="dropdown-menu">
                  <Link to="/news#latest-news" className="dropdown-item">Latest News</Link>
                  <Link to="/news#press-releases" className="dropdown-item">Press Releases</Link>
                  <Link to="/news#events" className="dropdown-item">Events</Link>
                  <Link to="/news#blog" className="dropdown-item">Blog</Link>
                </div>
              </div>

              <Link to="/contacts" className={`nav-link${isActive("/contacts") ? " active" : ""}`}>Contacts</Link>
            </nav>

            <div className="header-actions">
              <Link to="/donate" className="donate-btn">
                <Heart className="btn-icon" />
                <span>Donate Now</span>
              </Link>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

// --- Remaining sections are unchanged ---

// Hero Section Component
const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const heroImages = [
    {
      src: 'https://images.pexels.com/photos/8364026/pexels-photo-8364026.jpeg',
      alt: 'Children with disabilities learning',
      title: 'Advancing True Educational Equality for All Children',
      subtitle: 'By addressing all disability types in one platform, ABLE aims to advance true educational equality, resolving issues that current apps do not: fragmented accessibility, lack of adaptive learning, limited caregiver support, and poor scalability.'
    },
    {
      src: 'https://images.pexels.com/photos/8197530/pexels-photo-8197530.jpeg',
      alt: 'Volunteers supporting inclusive education',
      title: 'Empowering Through Inclusive Learning',
      subtitle: 'Our dedicated volunteers work alongside educators to create supportive environments where every child can reach their full potential, regardless of their abilities.'
    },
    {
      src: 'https://images.pexels.com/photos/8363028/pexels-photo-8363028.jpeg',
      alt: 'Adaptive learning resources',
      title: 'Breaking Barriers with Technology',
      subtitle: 'Innovative assistive technologies and adaptive learning resources ensure that children with disabilities have equal access to quality education and learning opportunities.'
    }
  ];

  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroImages.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [isPaused]);

  return (
    <section className="hero-section">
      {/* Background carousel */}
      <div className="hero-backgrounds">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`hero-bg ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${image.src})` }}
          >
            <div className="hero-overlay"></div>
          </div>
        ))}
      </div>

      <div className="container">
        <div className="hero-content">
          {/* Left content */}
          <div className="hero-text">
            <div className="hero-badge">
              <span>Advancing Beyond Limits in Education</span>
            </div>
            <h1 className="hero-title">
              <span className="title-white">{heroImages[currentSlide].title.split(' ').slice(0, 2).join(' ')}</span>
              <span className="title-blue"> {heroImages[currentSlide].title.includes('Educational Equality') ? 'Educational Equality' : heroImages[currentSlide].title.split(' ').slice(2, 4).join(' ')}</span>
              <span className="title-blue"> {heroImages[currentSlide].title.split(' ').slice(4).join(' ')}</span>
            </h1>
            <p className="hero-description">
              <span className="desc-white">{heroImages[currentSlide].subtitle.split('.')[0]}.</span>
              <span className="desc-blue"> {heroImages[currentSlide].subtitle.split('.').slice(1).join('.')}</span>
            </p>

            {/* Carousel controls */}
            <div className="carousel-controls">
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="play-pause-btn"
              >
                {isPaused ? <Play className="control-icon" /> : <Pause className="control-icon" />}
              </button>
              <div className="slide-indicators">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right donation card */}
          <div className="hero-card-container">
            <div className="donation-card">
              <div className="card-header">
                <span className="card-badge">Education</span>
                <h3 className="card-title">
                  Help Children Get out of Educational Barriers & have a Future
                </h3>
                <p className="card-description">
                  In Zimbabwe, estimates indicate that about 15% of children have disabilities affecting their learning.
                  Your support can help break down barriers and create inclusive educational opportunities.
                </p>
              </div>

              <div className="progress-section">
                <div className="progress-labels">
                  <span>Goal $25,000</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '68%' }}></div>
                </div>
              </div>

              <div className="card-actions">
                <button className="pay-btn">
                  <Heart className="btn-icon" />
                  <span>Pay</span>
                </button>
                <button className="gpay-btn">
                  <svg className="btn-icon" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                  <span>G Pay</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Stats Section Component
const StatsSection = () => {
  return (
    <section className="stats-section">
      <div className="stats-container">
        <div className="stats-grid">
          <div className="stat-item">
            <Users className="stat-icon" />
            <div className="stat-number">150M</div>
            <div className="stat-label">Children with Disabilities</div>
          </div>

          <div className="stat-item">
            <MapPin className="stat-icon" />
            <div className="stat-number">15%</div>
            <div className="stat-label">Affected in Zimbabwe</div>
          </div>

          <div className="stat-item">
            <TrendingUp className="stat-icon" />
            <div className="stat-number">85%</div>
            <div className="stat-label">Success Rate</div>
          </div>

          <div className="stat-cta">
            <Heart className="cta-icon" />
            <h3 className="cta-title">Help Children Learn</h3>
            <button className="volunteer-btn">Become Volunteer →</button>
          </div>
        </div>
      </div>
    </section>
  );
};

// About Section Component
const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left image */}
          <div className="about-image">
            <img
              src="https://images.pexels.com/photos/8364026/pexels-photo-8364026.jpeg"
              alt="Volunteers helping children with disabilities"
              className="main-image"
            />
            <div className="experience-badge">
              <div className="badge-number">5+</div>
              <div className="badge-text">Years Experience</div>
            </div>
          </div>

          {/* Right content */}
          <div className="about-content">
            <div className="section-header">
              <span className="section-badge">About Us</span>
              <h2 className="section-title">
                We're Non-Profit Organization & Inclusive Education Advocate
              </h2>
            </div>

            <div className="features-list">
              <div className="feature-item">
                <CheckCircle className="feature-icon" />
                <span>Support children with disabilities in mainstream education</span>
              </div>
              <div className="feature-item">
                <CheckCircle className="feature-icon" />
                <span>Largest inclusive education advocacy community</span>
              </div>
              <div className="feature-item">
                <CheckCircle className="feature-icon" />
                <span>Make the world a more accessible place</span>
              </div>
              <div className="feature-item">
                <CheckCircle className="feature-icon" />
                <span>Share your love for inclusive community</span>
              </div>
            </div>

            <p className="about-description">
              Every child deserves equal access to quality education. We work tirelessly to break down barriers,
              provide specialized support, and advocate for inclusive policies that ensure children with disabilities
              can thrive alongside their peers in mainstream educational settings.
            </p>

            <button className="about-btn">About Us</button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Causes Section Component
const CausesSection = () => {
  const causes = [
    {
      id: 1,
      category: 'Environment',
      title: 'Adaptive Learning Resources & Live Secure Future',
      description: 'Providing specialized learning materials and adaptive resources to ensure children with disabilities have access to appropriate educational tools.',
      raised: '$15,000',
      goal: '$20,000',
      progress: 75,
      image: 'https://images.pexels.com/photos/8364026/pexels-photo-8364026.jpeg',
    },
    {
      id: 2,
      category: 'Volunteering',
      title: 'Assistive Technology and Learning Support',
      description: 'Implementing cutting-edge assistive technology solutions to help children with disabilities fully participate in classroom learning and activities.',
      raised: '$10,200',
      goal: '$15,000',
      progress: 68,
      image: 'https://images.pexels.com/photos/8197530/pexels-photo-8197530.jpeg',
    },
    {
      id: 3,
      category: 'World',
      title: 'Teacher Training & Inclusive Education Programs',
      description: 'Training educators in inclusive teaching methods and providing ongoing professional development to support children with diverse learning needs.',
      raised: '$7,550',
      goal: '$12,000',
      progress: 63,
      image: 'https://images.pexels.com/photos/8363028/pexels-photo-8363028.jpeg',
    },
  ];

  const getCategoryClass = (category) => {
    switch (category) {
      case 'Environment':
        return 'category-environment';
      case 'Volunteering':
        return 'category-volunteering';
      case 'World':
        return 'category-world';
      default:
        return 'category-default';
    }
  };

  return (
    <section className="causes-section">
      <div className="container">
        {/* Section header */}
        <div className="section-header-center">
          <span className="section-badge">Causes</span>
          <h2 className="section-title">
            You Can Help Lots of Children by Donating Little
          </h2>
        </div>

        {/* Causes grid */}
        <div className="causes-grid">
          {causes.map((cause) => (
            <div key={cause.id} className="cause-card">
              <div className="card-image">
                <img
                  src={cause.image}
                  alt={cause.title}
                  className="cause-img"
                />
                <div className="image-overlay">
                  <span className={`category-badge ${getCategoryClass(cause.category)}`}>
                    {cause.category}
                  </span>
                </div>
              </div>

              <div className="card-content">
                <h3 className="cause-title">
                  {cause.title}
                </h3>
                <p className="cause-description">
                  {cause.description}
                </p>

                <div className="progress-info">
                  <div className="progress-labels">
                    <span>Raised {cause.raised}</span>
                    <span>Goal {cause.goal}</span>
                  </div>
                  <div className="progress-bar-2">
                    <div
                      className="progress-fill-2"
                      style={{ width: `${cause.progress}%` }}
                    ></div>
                  </div>
                </div>

                <button className="donate-btn-full">
                  <span>Donate Now</span>
                  <Heart className="btn-icon" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section Component
const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Parent',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      content: 'ABLE has transformed my daughter\'s learning experience. The adaptive tools and supportive community have given her confidence to excel in ways I never thought possible.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Michael Chenge',
      role: 'Special Education Teacher',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
      content: 'As an educator, I\'ve seen firsthand how ABLE breaks down barriers. The platform\'s comprehensive approach makes inclusive education truly accessible for all children.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Emily Rodzamhi',
      role: 'Parent & Advocate',
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
      content: 'The support system ABLE provides goes beyond just technology. It\'s a community that understands the unique challenges families face and offers real solutions.',
      rating: 5,
    },
  ];

  return (
    <section className="testimonials-section">
      <div className="container">
        {/* Section header */}
        <div className="section-header-center">
          <span className="section-badge">Testimonials</span>
          <h2 className="section-title">
            What Families & Educators Say About ABLE
          </h2>
          <p className="section-description">
            Real stories from parents, teachers, and advocates who have experienced the transformative power of inclusive education.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-content">
                <Quote className="quote-icon" />
                <div className="rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="star-icon filled" />
                  ))}
                </div>
                <p className="testimonial-text">
                  "{testimonial.content}"
                </p>
              </div>

              <div className="testimonial-author">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="author-image"
                />
                <div className="author-info">
                  <div className="author-name">{testimonial.name}</div>
                  <div className="author-role">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Newsletter Section Component
const NewsletterSection = () => {
  return (
    <section className="newsletter-section" id="newsletter">
      {/* Background decoration */}
      <div className="newsletter-decoration">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
      </div>

      <div className="newsletter-container">
        <div className="newsletter-content">
          <Mail className="newsletter-icon" />
          <h2 className="newsletter-title">
            Stay Updated with ABLE
          </h2>
          <p className="newsletter-description">
            Get the latest updates on inclusive education initiatives, success stories, and ways to make a difference in children's lives.
          </p>
        </div>

        <div className="newsletter-form">
          <div className="form-container">
            <input
              type="email"
              placeholder="Enter your email address"
              className="email-input"
            />
            <button className="subscribe-btn">
              <Send className="btn-icon" />
              <span>Subscribe</span>
            </button>
          </div>
          <p className="privacy-text">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="footer">
      {/* Main footer */}
      <div className="container">
        <div className="footer-content">
          <div className="footer-grid">
            {/* Organization info */}
            <div className="footer-main">
              <div className="footer-logo">
                <Heart className="logo-icon" />
                <span>Advancing Beyond Limits in Education (ABLE)</span>
              </div>
              <p className="footer-description">
                ABLE is dedicated to advancing true educational equality for all children by addressing all disability types in one comprehensive platform. We resolve fragmented accessibility, enhance adaptive learning, provide caregiver support, and ensure scalable solutions.
              </p>
              <div className="contact-list">
                <div className="contact-item">
                  <Phone className="contact-icon" />

                  <span>+263 784714309</span>
                </div>
                <div className="contact-item">
                  <Mail className="contact-icon" />
                  <span>ablebility2025@gmail.com</span>
                </div>
                <div className="contact-item">
                  <MapPin className="contact-icon" />
                  <span>P.O. Box 8, Harare, Zimbabwe</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-column">
              <h3 className="footer-heading">Quick Links</h3>
              <ul className="footer-links">
                <li><Link to="/about">About ABLE</Link></li>
                <li><Link to="/causes">Our Programs</Link></li>
                <li><Link to="/">Success Stories</Link></li>
                <li><Link to="/donate">Get Involved</Link></li>
                <li><Link to="/pages">Resources</Link></li>
                <li><Link to="/contacts">Contact Us</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div className="footer-column">
              <h3 className="footer-heading">Support</h3>
              <ul className="footer-links">
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Accessibility Guide</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
              </ul>

              <button className="footer-donate-btn">
                <Heart className="btn-icon" />
                Donate Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom footer */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="copyright">
              © 2025 Advancing Beyond Limits in Education (ABLE). All rights reserved.
            </div>
            <div className="footer-social">
              <Twitter className="social-icon" />
              <Instagram className="social-icon" />
              <Github className="social-icon" />
              <Facebook className="social-icon" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Scroll Button Component
const ScrollButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrolled = document.documentElement.scrollTop;
      const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;

      if (scrolled > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      if (maxScroll - scrolled < 100) {
        setIsAtBottom(true);
      } else {
        setIsAtBottom(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    toggleVisibility();

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToNewsletter = () => {
    const newsletterSection = document.getElementById('newsletter');
    if (newsletterSection) {
      newsletterSection.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  const scrollToTopOrBottom = () => {
    if (isAtBottom) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    } else {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="scroll-buttons">
      {/* Love Button */}
      <button className="love-button" onClick={scrollToNewsletter}>
        <Link to='/#newsletter'><Heart className="btn-icon" /></Link>
        <span className="sr-only">Go to newsletter subscription</span>
      </button>

      {/* Scroll Button */}
      <button className="scroll-button" onClick={scrollToTopOrBottom}>
        <div className="scroll-icon-container">
          <Accessibility className="accessibility-icon" />
          {isAtBottom ? (
            <ChevronUp className="direction-icon up" />
          ) : (
            <ChevronDown className="direction-icon down" />
          )}
        </div>
        <span className="sr-only">
          {isAtBottom ? 'Scroll to top' : 'Scroll to bottom'}
        </span>
      </button>
    </div>
  );
};

const Home = () => {
  return (
    <ThemeProvider>
      <div className="app">
        <Header />
        <ScrollButton />
        <div className="main-content">
          <HeroSection />
          <StatsSection />
          <div id="about">
            <AboutSection />
          </div>
          <div id="causes">
            <CausesSection />
          </div>
          <div id="testimonials">
            <TestimonialsSection />
          </div>
          <div id="newsletter">
            <NewsletterSection />
          </div>
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
};

export default Home;
export { ThemeProvider, Header, Footer, ScrollButton };