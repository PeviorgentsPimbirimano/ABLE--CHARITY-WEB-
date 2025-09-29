import React, { useState } from 'react';
import { Heart, CreditCard, Smartphone, Building, Globe, CheckCircle, Users, Target, Award } from 'lucide-react';
import { Header, Footer, ScrollButton, ThemeProvider } from './Home';

const Donate = () => {
  const [selectedAmount, setSelectedAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('');
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: '',
    anonymous: false
  });

  const predefinedAmounts = [
    { value: '25', label: '$25', description: 'Provides learning materials for 1 child' },
    { value: '50', label: '$50', description: 'Supports assistive technology for 2 children' },
    { value: '100', label: '$100', description: 'Funds teacher training workshop' },
    { value: '250', label: '$250', description: 'Sponsors inclusive classroom setup' },
    { value: '500', label: '$500', description: 'Supports 10 children for a month' },
    { value: '1000', label: '$1000', description: 'Funds complete accessibility program' }
  ];

  const paymentMethods = [
    {
      id: 'ecocash',
      name: 'EcoCash',
      icon: <Smartphone className="payment-icon" />,
      description: 'Mobile money transfer - Most popular in Zimbabwe',
      details: 'Dial *151# or use EcoCash app'
    },
    {
      id: 'onemoney',
      name: 'OneMoney',
      icon: <Smartphone className="payment-icon" />,
      description: 'NetOne mobile money service',
      details: 'Dial *111# or use OneMoney app'
    },
    {
      id: 'telecash',
      name: 'TeleCash',
      icon: <Smartphone className="payment-icon" />,
      description: 'Telecel mobile money platform',
      details: 'Dial *482# or use TeleCash app'
    },
    {
      id: 'bank_transfer',
      name: 'Bank Transfer',
      icon: <Building className="payment-icon" />,
      description: 'Direct bank transfer (ZWL/USD)',
      details: 'CBZ, Stanbic, FBC, Steward Bank supported'
    },
    {
      id: 'visa_mastercard',
      name: 'Visa/Mastercard',
      icon: <CreditCard className="payment-icon" />,
      description: 'International credit/debit cards',
      details: 'Secure online payment processing'
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: <Globe className="payment-icon" />,
      description: 'International PayPal payments',
      details: 'For international donors'
    }
  ];

  const impactStats = [
    { icon: <Users className="stat-icon" />, number: '2,500+', label: 'Children Supported' },
    { icon: <Target className="stat-icon" />, number: '150+', label: 'Schools Reached' },
    { icon: <Award className="stat-icon" />, number: '500+', label: 'Teachers Trained' },
    { icon: <Heart className="stat-icon" />, number: '95%', label: 'Success Rate' }
  ];

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e) => {
    setCustomAmount(e.target.value);
    setSelectedAmount('');
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDonorInfo(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = selectedAmount || customAmount;
    if (!amount || !selectedPayment) {
      alert('Please select an amount and payment method');
      return;
    }
    
    // Here you would integrate with actual payment processing
    alert(`Thank you for your donation of $${amount} via ${paymentMethods.find(p => p.id === selectedPayment)?.name}!`);
  };

  const getCurrentAmount = () => selectedAmount || customAmount;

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
                <h1 className="page-title">Make a Donation</h1>
                <p className="page-subtitle">
                  Your contribution helps us create inclusive educational opportunities for children with disabilities
                </p>
              </div>
            </div>
          </section>

          {/* Impact Stats */}
          <section className="stats-section-full">
            <div className="container-full">
              <div className="stats-grid-full">
                {impactStats.map((stat, index) => (
                  <div key={index} className="stat-item-full">
                    {stat.icon}
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Donation Form */}
          <section className="donation-form-section">
            <div className="container">
              <div className="donation-form-grid">
                {/* Left Column - Form */}
                <div className="donation-form-container">
                  <div className="section-header">
                    <span className="section-badge">Donate Now</span>
                    <h2 className="section-title">Choose Your Donation Amount</h2>
                    <p className="section-description">
                      Every contribution makes a difference in a child's educational journey
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="donation-form">
                    {/* Amount Selection */}
                    <div className="amount-section">
                      <h3 className="form-section-title">Select Amount</h3>
                      <div className="amount-grid">
                        {predefinedAmounts.map((amount) => (
                          <button
                            key={amount.value}
                            type="button"
                            onClick={() => handleAmountSelect(amount.value)}
                            className={`amount-card ${selectedAmount === amount.value ? 'selected' : ''}`}
                          >
                            <div className="amount-label">{amount.label}</div>
                            <div className="amount-description">{amount.description}</div>
                          </button>
                        ))}
                      </div>
                      
                      <div className="custom-amount">
                        <label htmlFor="customAmount" className="form-label">Or enter custom amount (USD)</label>
                        <input
                          type="number"
                          id="customAmount"
                          name="customAmount"
                          value={customAmount}
                          onChange={handleCustomAmountChange}
                          placeholder="Enter amount"
                          className="form-input"
                          min="1"
                        />
                      </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="payment-section">
                      <h3 className="form-section-title">Choose Payment Method</h3>
                      <div className="payment-methods">
                        {paymentMethods.map((method) => (
                          <label key={method.id} className="payment-method">
                            <input
                              type="radio"
                              name="paymentMethod"
                              value={method.id}
                              checked={selectedPayment === method.id}
                              onChange={(e) => setSelectedPayment(e.target.value)}
                              className="payment-radio"
                            />
                            <div className={`payment-card ${selectedPayment === method.id ? 'selected' : ''}`}>
                              {method.icon}
                              <div className="payment-info">
                                <div className="payment-name">{method.name}</div>
                                <div className="payment-description">{method.description}</div>
                                <div className="payment-details">{method.details}</div>
                              </div>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Donor Information */}
                    <div className="donor-info-section">
                      <h3 className="form-section-title">Donor Information</h3>
                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="name" className="form-label">Full Name *</label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={donorInfo.name}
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
                            value={donorInfo.email}
                            onChange={handleInputChange}
                            className="form-input"
                            required
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label htmlFor="phone" className="form-label">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={donorInfo.phone}
                          onChange={handleInputChange}
                          className="form-input"
                          placeholder="+263..."
                        />
                      </div>
                      <div className="form-checkbox">
                        <input
                          type="checkbox"
                          id="anonymous"
                          name="anonymous"
                          checked={donorInfo.anonymous}
                          onChange={handleInputChange}
                          className="checkbox-input"
                        />
                        <label htmlFor="anonymous" className="checkbox-label">
                          Make this donation anonymous
                        </label>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="donate-submit-btn">
                      <Heart className="btn-icon" />
                      Donate ${getCurrentAmount() || '0'} Now
                    </button>
                  </form>
                </div>

                {/* Right Column - Impact Info */}
                <div className="impact-info-container">
                  <div className="impact-card">
                    <h3 className="impact-title">Your Impact</h3>
                    <p className="impact-description">
                      See how your donation will make a difference in children's lives
                    </p>
                    
                    <div className="impact-examples">
                      <div className="impact-item">
                        <CheckCircle className="impact-icon" />
                        <div className="impact-text">
                          <strong>$25</strong> provides specialized learning materials for one child
                        </div>
                      </div>
                      <div className="impact-item">
                        <CheckCircle className="impact-icon" />
                        <div className="impact-text">
                          <strong>$50</strong> funds assistive technology tools for two children
                        </div>
                      </div>
                      <div className="impact-item">
                        <CheckCircle className="impact-icon" />
                        <div className="impact-text">
                          <strong>$100</strong> sponsors a teacher training workshop
                        </div>
                      </div>
                      <div className="impact-item">
                        <CheckCircle className="impact-icon" />
                        <div className="impact-text">
                          <strong>$250</strong> creates an inclusive classroom environment
                        </div>
                      </div>
                    </div>

                    <div className="security-info">
                      <h4 className="security-title">Secure & Trusted</h4>
                      <p className="security-text">
                        Your donation is processed securely through encrypted channels. 
                        We are committed to transparency and will provide regular updates 
                        on how your contribution is making a difference.
                      </p>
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

export default Donate;