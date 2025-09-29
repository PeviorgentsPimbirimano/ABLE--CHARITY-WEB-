import React, { useEffect } from 'react';
import { Heart, CheckCircle, Users, Target, Award } from 'lucide-react';
import { Header, Footer, ScrollButton, ThemeProvider } from './Home';

const Causes = () => {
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

  const causes = [
    {
      id: 1,
      category: 'Education Support',
      title: 'Adaptive Learning Resources & Live Secure Future',
      description: 'Providing specialized learning materials and adaptive resources to ensure children with disabilities have access to appropriate educational tools.',
      raised: '$15,000',
      goal: '$20,000',
      progress: 75,
      image: 'https://images.pexels.com/photos/8364026/pexels-photo-8364026.jpeg',
      features: [
        'Customized learning materials for different disabilities',
        'Interactive digital resources and tools',
        'Accessible textbooks and educational content',
        'Specialized equipment and assistive devices'
      ]
    },
    {
      id: 2,
      category: 'Technology Access',
      title: 'Assistive Technology and Learning Support',
      description: 'Implementing cutting-edge assistive technology solutions to help children with disabilities fully participate in classroom learning and activities.',
      raised: '$10,200',
      goal: '$15,000',
      progress: 68,
      image: 'https://images.pexels.com/photos/8197530/pexels-photo-8197530.jpeg',
      features: [
        'Screen readers and voice recognition software',
        'Communication devices and apps',
        'Mobility and navigation assistance tools',
        'Sensory support technologies'
      ]
    },
    {
      id: 3,
      category: 'Teacher Training',
      title: 'Teacher Training & Inclusive Education Programs',
      description: 'Training educators in inclusive teaching methods and providing ongoing professional development to support children with diverse learning needs.',
      raised: '$7,550',
      goal: '$12,000',
      progress: 63,
      image: 'https://images.pexels.com/photos/8363028/pexels-photo-8363028.jpeg',
      features: [
        'Inclusive teaching methodology workshops',
        'Disability awareness and sensitivity training',
        'Classroom adaptation strategies',
        'Ongoing mentorship and support programs'
      ]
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
                <h1 className="page-title">Our Causes</h1>
                <p className="page-subtitle">
                  Supporting inclusive education through targeted programs that address the unique needs of children with disabilities
                </p>
              </div>
            </div>
          </section>

          {/* Education Support Section */}
          <section id="education-support" className="cause-detail-section">
            <div className="container">
              <div className="cause-detail-grid">
                <div className="cause-detail-content">
                  <span className="section-badge">Education Support</span>
                  <h2 className="section-title">{causes[0].title}</h2>
                  <p className="cause-detail-description">
                    {causes[0].description} Our comprehensive approach ensures that every child has access to materials and resources tailored to their specific learning needs, creating an environment where all students can thrive.
                  </p>
                  
                  <div className="features-list">
                    {causes[0].features.map((feature, index) => (
                      <div key={index} className="feature-item">
                        <CheckCircle className="feature-icon" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="progress-section">
                    <div className="progress-labels">
                      <span>Raised {causes[0].raised}</span>
                      <span>Goal {causes[0].goal}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${causes[0].progress}%` }}></div>
                    </div>
                  </div>

                  <button className="donate-btn-full">
                    <Heart className="btn-icon" />
                    <span>Support This Cause</span>
                  </button>
                </div>
                
                <div className="cause-detail-image">
                  <img src={causes[0].image} alt={causes[0].title} />
                  <div className="stats-overlay">
                    <div className="stat-item">
                      <Users className="stat-icon" />
                      <div className="stat-number">2,500+</div>
                      <div className="stat-label">Children Helped</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Technology Access Section */}
          <section id="technology-access" className="cause-detail-section alt">
            <div className="container">
              <div className="cause-detail-grid reverse">
                <div className="cause-detail-image">
                  <img src={causes[1].image} alt={causes[1].title} />
                  <div className="stats-overlay">
                    <div className="stat-item">
                      <Target className="stat-icon" />
                      <div className="stat-number">1,800+</div>
                      <div className="stat-label">Devices Provided</div>
                    </div>
                  </div>
                </div>
                
                <div className="cause-detail-content">
                  <span className="section-badge">Technology Access</span>
                  <h2 className="section-title">{causes[1].title}</h2>
                  <p className="cause-detail-description">
                    {causes[1].description} We bridge the digital divide by providing essential assistive technologies that enable students with disabilities to access curriculum, communicate effectively, and participate fully in their educational journey.
                  </p>
                  
                  <div className="features-list">
                    {causes[1].features.map((feature, index) => (
                      <div key={index} className="feature-item">
                        <CheckCircle className="feature-icon" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="progress-section">
                    <div className="progress-labels">
                      <span>Raised {causes[1].raised}</span>
                      <span>Goal {causes[1].goal}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${causes[1].progress}%` }}></div>
                    </div>
                  </div>

                  <button className="donate-btn-full">
                    <Heart className="btn-icon" />
                    <span>Support This Cause</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Teacher Training Section */}
          <section id="teacher-training" className="cause-detail-section">
            <div className="container">
              <div className="cause-detail-grid">
                <div className="cause-detail-content">
                  <span className="section-badge">Teacher Training</span>
                  <h2 className="section-title">{causes[2].title}</h2>
                  <p className="cause-detail-description">
                    {causes[2].description} Our comprehensive training programs equip educators with the knowledge, skills, and confidence needed to create truly inclusive classrooms where every student can succeed.
                  </p>
                  
                  <div className="features-list">
                    {causes[2].features.map((feature, index) => (
                      <div key={index} className="feature-item">
                        <CheckCircle className="feature-icon" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="progress-section">
                    <div className="progress-labels">
                      <span>Raised {causes[2].raised}</span>
                      <span>Goal {causes[2].goal}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${causes[2].progress}%` }}></div>
                    </div>
                  </div>

                  <button className="donate-btn-full">
                    <Heart className="btn-icon" />
                    <span>Support This Cause</span>
                  </button>
                </div>
                
                <div className="cause-detail-image">
                  <img src={causes[2].image} alt={causes[2].title} />
                  <div className="stats-overlay">
                    <div className="stat-item">
                      <Award className="stat-icon" />
                      <div className="stat-number">500+</div>
                      <div className="stat-label">Teachers Trained</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
};

export default Causes;