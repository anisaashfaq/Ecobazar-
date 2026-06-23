import React, { useState } from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './ContactUs.css';

export default function ContactUs() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${name}! Your message has been sent successfully. We will contact you back at ${email} shortly.`);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />

      <main className="flex-grow-1 py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-success fw-bold uppercase font-monospace mb-2 d-inline-block">Get In Touch</span>
            <h2 className="fw-bold text-dark">We are Here to Help You</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: '500px' }}>
              Have any questions about products, shipping, or partnerships? Drop us a line!
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {/* Info Cards Side */}
            <div className="col-lg-4">
              <div className="d-flex flex-column gap-3 h-100">
                <div className="card border-0 shadow-sm p-4 d-flex flex-row gap-3 align-items-center">
                  <div className="contact-icon bg-success-subtle text-success rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                    <i className="bi bi-geo-alt-fill fs-4"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Our Location</h6>
                    <span className="small text-muted">123 Green Farm Avenue, Lahore, Pakistan</span>
                  </div>
                </div>

                <div className="card border-0 shadow-sm p-4 d-flex flex-row gap-3 align-items-center">
                  <div className="contact-icon bg-success-subtle text-success rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                    <i className="bi bi-envelope-fill fs-4"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Email Address</h6>
                    <span className="small text-muted">support@ecobazar.com</span>
                  </div>
                </div>

                <div className="card border-0 shadow-sm p-4 d-flex flex-row gap-3 align-items-center">
                  <div className="contact-icon bg-success-subtle text-success rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                    <i className="bi bi-telephone-fill fs-4"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Call Us 24/7</h6>
                    <span className="small text-muted">(219) 555-0114</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Side */}
            <div className="col-lg-7">
              <div className="card border-0 shadow-sm p-4">
                <h4 className="fw-bold mb-4 text-dark text-start">Send Us a Message</h4>
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted">Your Name*</label>
                      <input 
                        type="text" 
                        required 
                        className="form-control py-2.5 rounded-3" 
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted">Email Address*</label>
                      <input 
                        type="email" 
                        required 
                        className="form-control py-2.5 rounded-3" 
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold text-muted">Subject*</label>
                      <input 
                        type="text" 
                        required 
                        className="form-control py-2.5 rounded-3" 
                        placeholder="Inquiry about product freshness"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold text-muted">Message*</label>
                      <textarea 
                        required 
                        rows="4" 
                        className="form-control rounded-3" 
                        placeholder="Type your message here..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      ></textarea>
                    </div>
                    <div className="col-12 text-end">
                      <button type="submit" className="btn btn-success py-2.5 px-4 rounded-pill fw-semibold text-white shadow-sm">
                        Send Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
