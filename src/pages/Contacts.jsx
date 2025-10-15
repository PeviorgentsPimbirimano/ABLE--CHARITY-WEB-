import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Users, Heart } from 'lucide-react';
import { Header, Footer, ScrollButton, ThemeProvider } from './Home';

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    type: 'general'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      type: 'general'
    });
    alert('Thank you for your message! We will get back to you soon.');
  };

  const contactInfo = [
    {
      icon: <Phone className="contact-info-icon" />,
      title: "Phone",
      details: ["+263 784714309", "+263 774947792"],
      description: "Available Monday - Friday, 9 AM - 5 PM"
    },
    {
      icon: <Mail className="contact-info-icon" />,
      title: "Email",
      details: ["ablebility2025@gmail.com", "support@ablebility2025"],
      description: "We respond within 24 hours"
    },
    {
      icon: <MapPin className="contact-info-icon" />,
      title: "Address",
      details: ["P.O. Box 8", "Harare, Zimbabwe"],
      description: "Visit us during business hours"
    },
    {
      icon: <Clock className="contact-info-icon" />,
      title: "Office Hours",
      details: ["Monday - Friday: 9 AM - 5 PM", "Saturday: 10 AM - 2 PM"],
      description: "Closed on Sundays and holidays"
    }
  ];

  const departments = [
    {
      name: "General Inquiries",
      email: "info@ablebility2025.org",
      description: "For general questions about ABLE and our programs"
    },
    {
      name: "Program Support",
      email: "programs@ablebility2025.org",
      description: "For questions about our educational programs and services"
    },
    {
      name: "Technical Support",
      email: "tech@ablebility2025.org",
      description: "For technical assistance with our platform and tools"
    },
    {
      name: "Partnership Opportunities",
      email: "partnerships@ablebility2025.org",
      description: "For collaboration and partnership inquiries"
    },
    {
      name: "Media & Press",
      email: "media@ablebility2025.org",
      description: "For media inquiries and press-related questions"
    },
    {
      name: "Donations & Fundraising",
      email: "donations@ablebility2025.org",
      description: "For donation inquiries and fundraising opportunities"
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
                <h1 className="page-title">Contact Us</h1>
                <p className="page-subtitle">
                  Get in touch with our team - we're here to help and answer any questions you may have
                </p>
              </div>
            </div>
          </section>

          {/* Contact Info Section */}
          <section className="contact-info-section">
            <div className="container">
              <div className="contact-info-grid">
                {contactInfo.map((info, index) => (
                  <div key={index} className="contact-info-card">
                    {info.icon}
                    <h3 className="contact-info-title">{info.title}</h3>
                    <div className="contact-info-details">
                      {info.details.map((detail, idx) => (
                        <div key={idx} className="contact-detail">{detail}</div>
                      ))}
                    </div>
                    <p className="contact-info-description">{info.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact Form Section */}
          <section className="contact-form-section">
            <div className="container">
              <div className="contact-form-grid">
                {/* Contact Form */}
                <div className="contact-form-container">
                  <div className="section-header">
                    <span className="section-badge">Get In Touch</span>                    <h2 className="section-title">Send Us a Message</h2>
                    <p className="section-description">
                      Fill out the form below and we'll get back to you as soon as possible
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="name" className="form-label">Full Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="form-input"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="email" className="form-label">Email Address *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="form-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="type" className="form-label">Inquiry Type</label>
                        <select
                          id="type"
                          name="type"
                          value={formData.type}
                          onChange={handleInputChange}
                          className="form-select"
                        >
                          <option value="general">General Inquiry</option>
                          <option value="program">Program Information</option>
                          <option value="technical">Technical Support</option>
                          <option value="partnership">Partnership</option>
                          <option value="donation">Donation</option>
                          <option value="media">Media Inquiry</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label htmlFor="subject" className="form-label">Subject *</label>
                        <input
                          type="text"
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          className="form-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="message" className="form-label">Message *</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows="6"
                        className="form-textarea"
                        required
                      ></textarea>
                    </div>

                    <button type="submit" className="form-submit-btn">
                      <Send className="btn-icon" />
                      Send Message
                    </button>
                  </form>
                </div>

                {/* Departments List */}
                <div className="departments-container">
                  <div className="section-header">
                    <span className="section-badge">Departments</span>
                    <h2 className="section-title">Direct Contact</h2>
                    <p className="section-description">
                      Reach out directly to the appropriate department for faster assistance
                    </p>
                  </div>

                  <div className="departments-list">
                    {departments.map((dept, index) => (
                      <div key={index} className="department-card">
                        <div className="department-header">
                          <MessageCircle className="department-icon" />
                          <h3 className="department-name">{dept.name}</h3>
                        </div>
                        <p className="department-description">{dept.description}</p>
                        <a href={`mailto:${dept.email}`} className="department-email">
                          {dept.email}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Get Involved Section */}
          <section className="get-involved-section">
            <div className="container">
              <div className="section-header-center">
                <span className="section-badge">Get Involved</span>
                <h2 className="section-title">Join Our Mission</h2>
                <p className="section-description">
                  There are many ways to support inclusive education and make a difference
                </p>
              </div>

              <div className="involvement-grid">
                <div className="involvement-card">
                  <Users className="involvement-icon" />
                  <h3 className="involvement-title">Become a Volunteer</h3>
                  <p className="involvement-description">
                    Join our community of dedicated volunteers and help us create inclusive educational opportunities.
                  </p>
                  <button className="involvement-btn">Learn More</button>
                </div>

                <div className="involvement-card">
                  <Heart className="involvement-icon" />
                  <h3 className="involvement-title">Make a Donation</h3>
                  <p className="involvement-description">
                    Your contribution helps us provide essential resources and support to children with disabilities.
                  </p>
                  <button className="involvement-btn">Donate Now</button>
                </div>

                <div className="involvement-card">
                  <MessageCircle className="involvement-icon" />
                  <h3 className="involvement-title">Partner With Us</h3>
                  <p className="involvement-description">
                    Collaborate with ABLE to expand inclusive education initiatives in your community.
                  </p>
                  <button className="involvement-btn">Partner Up</button>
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

export default Contacts;