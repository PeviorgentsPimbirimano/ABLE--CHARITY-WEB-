import React from 'react';
import { Heart, CheckCircle, Users, Target, Award, Globe, BookOpen, Lightbulb } from 'lucide-react';
import { Header, Footer, ScrollButton, ThemeProvider } from './Home';

const About = () => {
  const teamMembers = [
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Founder & Executive Director',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      bio: 'Special education expert with 15+ years of experience in inclusive education advocacy.'
    },
    {
      name: 'Michael Chen',
      role: 'Program Director',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
      bio: 'Technology specialist focused on developing assistive learning solutions.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Community Outreach Manager',
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
      bio: 'Parent advocate and community organizer with a passion for inclusive education.'
    },
    {
      name: 'Dr. James Wilson',
      role: 'Research Director',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
      bio: 'Educational researcher specializing in disability studies and inclusive pedagogy.'
    }
  ];

  const values = [
    {
      icon: <Globe className="value-icon" />,
      title: 'Inclusivity',
      description: 'We believe every child deserves equal access to quality education, regardless of their abilities or disabilities.'
    },
    {
      icon: <BookOpen className="value-icon" />,
      title: 'Innovation',
      description: 'We leverage cutting-edge technology and research-based practices to create effective learning solutions.'
    },
    {
      icon: <Lightbulb className="value-icon" />,
      title: 'Empowerment',
      description: 'We empower children, families, and educators with the tools and knowledge they need to succeed.'
    },
    {
      icon: <Heart className="value-icon" />,
      title: 'Compassion',
      description: 'We approach every interaction with empathy, understanding, and genuine care for those we serve.'
    }
  ];

  return (
    <ThemeProvider>
      <div className="app">
        <Header />
        <ScrollButton />
        <div className="main-content">
          {/* Hero Section */}
          <section className="page-hero">
            <div className="hero-overlay"></div>
            <div className="container">
              <div className="hero-content-center">
                <h1 className="page-title">About ABLE</h1>
                <p className="page-subtitle">
                  Advancing Beyond Limits in Education - Creating a world where every child has equal access to quality education
                </p>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="stats-section-full">
            <div className="container-full">
              <div className="stats-grid-full">
                <div className="stat-item-full">
                  <Users className="stat-icon" />
                  <div className="stat-number">5,000+</div>
                  <div className="stat-label">Children Supported</div>
                </div>
                <div className="stat-item-full">
                  <Target className="stat-icon" />
                  <div className="stat-number">500+</div>
                  <div className="stat-label">Educators Trained</div>
                </div>
                <div className="stat-item-full">
                  <Award className="stat-icon" />
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Schools Partnered</div>
                </div>
                <div className="stat-item-full">
                  <Globe className="stat-icon" />
                  <div className="stat-number">10+</div>
                  <div className="stat-label">Countries Reached</div>
                </div>
              </div>
            </div>
          </section>

          {/* Mission Section */}
          <section className="about-section">
            <div className="container">
              <div className="about-grid">
                <div className="about-image">
                  <img
                    src="https://images.pexels.com/photos/8364026/pexels-photo-8364026.jpeg"
                    alt="Children learning together"
                    className="main-image"
                  />
                  <div className="experience-badge">
                    <div className="badge-number">5+</div>
                    <div className="badge-text">Years Experience</div>
                  </div>
                </div>

                <div className="about-content">
                  <div className="section-header">
                    <span className="section-badge">Our Mission</span>
                    <h2 className="section-title">
                      Breaking Down Educational Barriers for All Children
                    </h2>
                  </div>

                  <div className="features-list">
                    <div className="feature-item">
                      <CheckCircle className="feature-icon" />
                      <span>Comprehensive platform addressing all disability types</span>
                    </div>
                    <div className="feature-item">
                      <CheckCircle className="feature-icon" />
                      <span>Adaptive learning technologies and resources</span>
                    </div>
                    <div className="feature-item">
                      <CheckCircle className="feature-icon" />
                      <span>Extensive caregiver and family support systems</span>
                    </div>
                    <div className="feature-item">
                      <CheckCircle className="feature-icon" />
                      <span>Scalable solutions for global implementation</span>
                    </div>
                  </div>

                  <p className="about-description">
                    ABLE was founded on the belief that educational equality should not be limited by disability.
                    We work to resolve the fragmented accessibility issues that current educational apps fail to address,
                    providing a unified platform that serves children with all types of disabilities and their support networks.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="values-section">
            <div className="container">
              <div className="section-header-center">
                <span className="section-badge">Our Values</span>
                <h2 className="section-title">What Drives Us Forward</h2>
                <p className="section-description">
                  Our core values guide every decision we make and every program we develop
                </p>
              </div>

              <div className="values-grid">
                {values.map((value, index) => (
                  <div key={index} className="value-card">
                    {value.icon}
                    <h3 className="value-title">{value.title}</h3>
                    <p className="value-description">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="team-section">
            <div className="container">
              <div className="section-header-center">
                <span className="section-badge">Our Team</span>
                <h2 className="section-title">Meet the People Behind ABLE</h2>
                <p className="section-description">
                  Our dedicated team of experts, advocates, and educators work tirelessly to advance inclusive education
                </p>
              </div>

              <div className="team-grid">
                {teamMembers.map((member, index) => (
                  <div key={index} className="team-card">
                    <div className="team-image">
                      <img src={member.image} alt={member.name} />
                    </div>
                    <div className="team-content">
                      <h3 className="team-name">{member.name}</h3>
                      <p className="team-role">{member.role}</p>
                      <p className="team-bio">{member.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>


          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
};

export default About;