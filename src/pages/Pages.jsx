import React, { useEffect } from 'react';
import { Heart, Target, Users, Award, BookOpen, TrendingUp, Calendar, FileText } from 'lucide-react';
import { Header, Footer, ScrollButton, ThemeProvider } from './Home';

const Pages = () => {
  useEffect(() => {
    // Handle hash navigation
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  const impactStories = [
    {
      title: "Emma's Journey to Independence",
      category: "Success Story",
      image: "https://images.pexels.com/photos/8364026/pexels-photo-8364026.jpeg",
      excerpt: "How adaptive technology helped Emma, a student with visual impairment, excel in her studies and gain confidence.",
      date: "March 2024"
    },
    {
      title: "Transforming Classroom Dynamics",
      category: "Teacher Impact",
      image: "https://images.pexels.com/photos/8197530/pexels-photo-8197530.jpeg",
      excerpt: "Mrs. Johnson's classroom became a model of inclusive education after implementing ABLE's training program.",
      date: "February 2024"
    },
    {
      title: "Community Support Network",
      category: "Family Story",
      image: "https://images.pexels.com/photos/8363028/pexels-photo-8363028.jpeg",
      excerpt: "How the Rodriguez family found support and resources through ABLE's community outreach program.",
      date: "January 2024"
    }
  ];

  const teamMembers = [
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Founder & Executive Director',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      expertise: 'Special Education, Policy Development',
      experience: '15+ years'
    },
    {
      name: 'Michael Chen',
      role: 'Technology Director',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
      expertise: 'Assistive Technology, Software Development',
      experience: '12+ years'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Community Outreach Manager',
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg',
      expertise: 'Community Engagement, Parent Advocacy',
      experience: '8+ years'
    },
    {
      name: 'Dr. James Wilson',
      role: 'Research Director',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
      expertise: 'Educational Research, Data Analysis',
      experience: '10+ years'
    }
  ];

  const reports = [
    {
      year: '2023',
      title: 'Annual Impact Report 2023',
      description: 'Comprehensive overview of our achievements, programs, and financial transparency.',
      downloadUrl: '#',
      highlights: ['5,000+ children supported', '500+ teachers trained', '50+ schools partnered']
    },
    {
      year: '2022',
      title: 'Annual Impact Report 2022',
      description: 'Our journey of growth and expansion in inclusive education advocacy.',
      downloadUrl: '#',
      highlights: ['3,500+ children supported', '350+ teachers trained', '35+ schools partnered']
    },
    {
      year: '2021',
      title: 'Annual Impact Report 2021',
      description: 'Building foundations and establishing key partnerships in the education sector.',
      downloadUrl: '#',
      highlights: ['2,000+ children supported', '200+ teachers trained', '20+ schools partnered']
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
                <h1 className="page-title">Our Resources</h1>
                <p className="page-subtitle">
                  Explore our mission, meet our team, discover impact stories, and access our annual reports
                </p>
              </div>
            </div>
          </section>

          {/* Our Mission Section */}
          <section id="our-mission" className="mission-section">
            <div className="container">
              <div className="section-header-center">
                <span className="section-badge">Our Mission</span>
                <h2 className="section-title">Advancing True Educational Equality</h2>
              </div>

              <div className="mission-grid">
                <div className="mission-card">
                  <Target className="mission-icon" />
                  <h3 className="mission-title">Our Vision</h3>
                  <p className="mission-description">
                    A world where every child, regardless of their abilities or disabilities, has equal access to quality education and the opportunity to reach their full potential.
                  </p>
                </div>

                <div className="mission-card">
                  <Heart className="mission-icon" />
                  <h3 className="mission-title">Our Mission</h3>
                  <p className="mission-description">
                    To advance true educational equality by addressing all disability types in one comprehensive platform, resolving fragmented accessibility and providing scalable solutions.
                  </p>
                </div>

                <div className="mission-card">
                  <BookOpen className="mission-icon" />
                  <h3 className="mission-title">Our Approach</h3>
                  <p className="mission-description">
                    We combine cutting-edge technology, evidence-based practices, and community support to create inclusive educational environments where all children can thrive.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Our Team Section */}
          <section id="our-team" className="team-section-detailed">
            <div className="container">
              <div className="section-header-center">
                <span className="section-badge">Our Team</span>
                <h2 className="section-title">Meet Our Dedicated Professionals</h2>
                <p className="section-description">
                  Our team combines expertise in education, technology, research, and advocacy to drive meaningful change
                </p>
              </div>

              <div className="team-grid-detailed">
                {teamMembers.map((member, index) => (
                  <div key={index} className="team-card-detailed">
                    <div className="team-image-detailed">
                      <img src={member.image} alt={member.name} />
                    </div>
                    <div className="team-content-detailed">
                      <h3 className="team-name">{member.name}</h3>
                      <p className="team-role">{member.role}</p>
                      <div className="team-details">
                        <div className="team-detail">
                          <strong>Expertise:</strong> {member.expertise}
                        </div>
                        <div className="team-detail">
                          <strong>Experience:</strong> {member.experience}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Impact Stories Section */}
          <section id="impact-stories" className="impact-stories-section">
            <div className="container">
              <div className="section-header-center">
                <span className="section-badge">Impact Stories</span>
                <h2 className="section-title">Real Stories, Real Impact</h2>
                <p className="section-description">
                  Discover how ABLE is transforming lives and creating positive change in communities
                </p>
              </div>

              <div className="stories-grid">
                {impactStories.map((story, index) => (
                  <div key={index} className="story-card">
                    <div className="story-image">
                      <img src={story.image} alt={story.title} />
                      <div className="story-category">{story.category}</div>
                    </div>
                    <div className="story-content">
                      <div className="story-date">
                        <Calendar className="date-icon" />
                        {story.date}
                      </div>
                      <h3 className="story-title">{story.title}</h3>
                      <p className="story-excerpt">{story.excerpt}</p>
                      <button className="read-more-btn">Read Full Story →</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Annual Reports Section */}
          <section id="annual-reports" className="reports-section">
            <div className="container">
              <div className="section-header-center">
                <span className="section-badge">Annual Reports</span>
                <h2 className="section-title">Transparency & Accountability</h2>
                <p className="section-description">
                  Access our annual reports to see our impact, financial transparency, and future goals
                </p>
              </div>

              <div className="reports-grid">
                {reports.map((report, index) => (
                  <div key={index} className="report-card">
                    <div className="report-header">
                      <FileText className="report-icon" />
                      <div className="report-year">{report.year}</div>
                    </div>
                    <div className="report-content">
                      <h3 className="report-title">{report.title}</h3>
                      <p className="report-description">{report.description}</p>
                      
                      <div className="report-highlights">
                        <h4>Key Highlights:</h4>
                        <ul>
                          {report.highlights.map((highlight, idx) => (
                            <li key={idx}>{highlight}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <button className="download-btn">
                        <FileText className="btn-icon" />
                        Download Report
                      </button>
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

export default Pages;