import React, { useEffect } from 'react';
import { Calendar, User, Tag, ArrowRight, Newspaper, Megaphone, Users, BookOpen } from 'lucide-react';
import { Header, Footer, ScrollButton, ThemeProvider } from './Home';

const News = () => {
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

  const latestNews = [
    {
      id: 1,
      title: "ABLE Launches New Adaptive Learning Platform",
      excerpt: "Revolutionary platform integrates AI-powered personalization with comprehensive accessibility features for students with diverse learning needs.",
      image: "https://images.pexels.com/photos/8364026/pexels-photo-8364026.jpeg",
      date: "March 15, 2024",
      author: "Dr. Sarah Mitchell",
      category: "Technology",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Partnership with Zimbabwe Ministry of Education",
      excerpt: "ABLE signs landmark agreement to implement inclusive education programs across 100 schools in Zimbabwe.",
      image: "https://images.pexels.com/photos/8197530/pexels-photo-8197530.jpeg",
      date: "March 10, 2024",
      author: "Emily Rodriguez",
      category: "Partnership",
      readTime: "3 min read"
    },
    {
      id: 3,
      title: "Research Shows 85% Improvement in Student Outcomes",
      excerpt: "New study reveals significant improvements in academic performance and social integration among students using ABLE's programs.",
      image: "https://images.pexels.com/photos/8363028/pexels-photo-8363028.jpeg",
      date: "March 5, 2024",
      author: "Dr. James Wilson",
      category: "Research",
      readTime: "7 min read"
    }
  ];

  const pressReleases = [
    {
      title: "ABLE Receives $2M Grant for Inclusive Education Initiative",
      date: "February 28, 2024",
      summary: "Major funding will support expansion of adaptive learning resources to underserved communities."
    },
    {
      title: "ABLE Named 'Education Innovation Leader' by UNESCO",
      date: "February 15, 2024",
      summary: "Recognition highlights ABLE's groundbreaking work in inclusive education technology."
    },
    {
      title: "New Teacher Training Program Launches in 5 Countries",
      date: "January 30, 2024",
      summary: "Comprehensive professional development program reaches educators across Africa and Asia."
    }
  ];

  const upcomingEvents = [
    {
      title: "Global Inclusive Education Summit 2024",
      date: "April 15-17, 2024",
      location: "Harare, Zimbabwe",
      type: "Conference",
      description: "Join educators, policymakers, and advocates for three days of learning and collaboration."
    },
    {
      title: "Teacher Training Workshop Series",
      date: "April 22-26, 2024",
      location: "Virtual Event",
      type: "Workshop",
      description: "Intensive training on inclusive teaching methodologies and assistive technology integration."
    },
    {
      title: "Community Outreach Program Launch",
      date: "May 5, 2024",
      location: "Bulawayo, Zimbabwe",
      type: "Community Event",
      description: "Bringing inclusive education resources directly to families and local communities."
    }
  ];

  const blogPosts = [
    {
      title: "5 Essential Strategies for Inclusive Classroom Management",
      author: "Michael Chen",
      date: "March 12, 2024",
      category: "Education Tips",
      excerpt: "Practical approaches to creating supportive learning environments for all students."
    },
    {
      title: "The Role of Technology in Breaking Down Learning Barriers",
      author: "Dr. Sarah Mitchell",
      date: "March 8, 2024",
      category: "Technology",
      excerpt: "Exploring how assistive technology is revolutionizing education for students with disabilities."
    },
    {
      title: "Parent's Guide to Supporting Inclusive Education at Home",
      author: "Emily Rodriguez",
      date: "March 3, 2024",
      category: "Parent Resources",
      excerpt: "Tips and strategies for families to reinforce inclusive learning principles at home."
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
                <h1 className="page-title">News & Updates</h1>
                <p className="page-subtitle">
                  Stay informed about our latest developments, research findings, and community impact
                </p>
              </div>
            </div>
          </section>

          {/* Latest News Section */}
          <section id="latest-news" className="news-section">
            <div className="container">
              <div className="section-header-center">
                <span className="section-badge">Latest News</span>
                <h2 className="section-title">Recent Developments</h2>
              </div>

              <div className="news-grid">
                {latestNews.map((article) => (
                  <article key={article.id} className="news-card">
                    <div className="news-image">
                      <img src={article.image} alt={article.title} />
                      <div className="news-category">{article.category}</div>
                    </div>
                    <div className="news-content">
                      <div className="news-meta">
                        <div className="meta-item">
                          <Calendar className="meta-icon" />
                          {article.date}
                        </div>
                        <div className="meta-item">
                          <User className="meta-icon" />
                          {article.author}
                        </div>
                        <div className="meta-item">
                          <Tag className="meta-icon" />
                          {article.readTime}
                        </div>
                      </div>
                      <h3 className="news-title">{article.title}</h3>
                      <p className="news-excerpt">{article.excerpt}</p>
                      <button className="read-more-btn">
                        Read More <ArrowRight className="btn-icon" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Press Releases Section */}
          <section id="press-releases" className="press-section">
            <div className="container">
              <div className="section-header-center">
                <span className="section-badge">Press Releases</span>
                <h2 className="section-title">Official Announcements</h2>
              </div>

              <div className="press-list">
                {pressReleases.map((release, index) => (
                  <div key={index} className="press-item">
                    <div className="press-icon">
                      <Megaphone className="icon" />
                    </div>
                    <div className="press-content">
                      <div className="press-date">{release.date}</div>
                      <h3 className="press-title">{release.title}</h3>
                      <p className="press-summary">{release.summary}</p>
                      <button className="press-link">Read Full Release →</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Events Section */}
          <section id="events" className="events-section">
            <div className="container">
              <div className="section-header-center">
                <span className="section-badge">Upcoming Events</span>
                <h2 className="section-title">Join Us</h2>
                <p className="section-description">
                  Connect with our community at upcoming conferences, workshops, and outreach events
                </p>
              </div>

              <div className="events-grid">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="event-card">
                    <div className="event-header">
                      <div className="event-type">{event.type}</div>
                      <Users className="event-icon" />
                    </div>
                    <div className="event-content">
                      <h3 className="event-title">{event.title}</h3>
                      <div className="event-details">
                        <div className="event-detail">
                          <Calendar className="detail-icon" />
                          {event.date}
                        </div>
                        <div className="event-detail">
                          <Tag className="detail-icon" />
                          {event.location}
                        </div>
                      </div>
                      <p className="event-description">{event.description}</p>
                      <button className="event-btn">Learn More</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Blog Section */}
          <section id="blog" className="blog-section">
            <div className="container">
              <div className="section-header-center">
                <span className="section-badge">Blog</span>
                <h2 className="section-title">Insights & Resources</h2>
                <p className="section-description">
                  Expert insights, practical tips, and resources for inclusive education
                </p>
              </div>

              <div className="blog-grid">
                {blogPosts.map((post, index) => (
                  <article key={index} className="blog-card">
                    <div className="blog-header">
                      <BookOpen className="blog-icon" />
                      <div className="blog-category">{post.category}</div>
                    </div>
                    <div className="blog-content">
                      <h3 className="blog-title">{post.title}</h3>
                      <p className="blog-excerpt">{post.excerpt}</p>
                      <div className="blog-meta">
                        <div className="meta-item">
                          <User className="meta-icon" />
                          {post.author}
                        </div>
                        <div className="meta-item">
                          <Calendar className="meta-icon" />
                          {post.date}
                        </div>
                      </div>
                      <button className="blog-btn">
                        Read Article <ArrowRight className="btn-icon" />
                      </button>
                    </div>
                  </article>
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

export default News;