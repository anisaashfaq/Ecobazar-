import React from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './AboutUs.css';

export default function AboutUs() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />

      <main className="flex-grow-1">
        {/* Banner Section */}
        <section className="about-banner text-white py-5 text-center d-flex align-items-center justify-content-center">
          <div className="container py-4">
            <h1 className="display-4 fw-bold mb-3 font-monospace">About Ecobazar</h1>
            <p className="lead mx-auto" style={{ maxWidth: '650px' }}>
              We are dedicated to bringing fresh, healthy, and organic agricultural products straight from farms to your table.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="container py-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="pe-lg-4">
                <span className="text-success fw-bold uppercase font-monospace mb-2 d-inline-block">Our Journey</span>
                <h2 className="fw-bold mb-4 text-dark text-start">We Deliver the Best Quality Organic Food Since 2012</h2>
                <p className="text-muted mb-4 text-start">
                  Ecobazar started with a simple vision: to bridge the gap between organic local farms and customers who value fresh, chemical-free food. Over the last decade, we have established trust with thousands of households, delivering premium hand-picked vegetables, fruits, and bakery goods.
                </p>
                <div className="row g-3">
                  <div className="col-sm-6 d-flex align-items-center gap-2">
                    <i className="bi bi-patch-check-fill text-success fs-4"></i>
                    <span className="fw-medium text-secondary">100% Organic Products</span>
                  </div>
                  <div className="col-sm-6 d-flex align-items-center gap-2">
                    <i className="bi bi-patch-check-fill text-success fs-4"></i>
                    <span className="fw-medium text-secondary">Direct Farm Sourcing</span>
                  </div>
                  <div className="col-sm-6 d-flex align-items-center gap-2">
                    <i className="bi bi-patch-check-fill text-success fs-4"></i>
                    <span className="fw-medium text-secondary">Eco-Friendly Packaging</span>
                  </div>
                  <div className="col-sm-6 d-flex align-items-center gap-2">
                    <i className="bi bi-patch-check-fill text-success fs-4"></i>
                    <span className="fw-medium text-secondary">Same-Day Express Delivery</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-img-wrapper position-relative">
                <div className="about-img-bg bg-success-subtle position-absolute top-0 start-0 w-100 h-100 rounded-4" style={{ transform: 'translate(15px, 15px)', zIndex: 0 }}></div>
                <img 
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80" 
                  alt="Organic Veggies" 
                  className="img-fluid rounded-4 position-relative shadow" 
                  style={{ zIndex: 1, width: '100%', height: '360px', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards Grid */}
        <section className="bg-white py-5 border-top border-bottom">
          <div className="container">
            <div className="text-center mb-5">
              <span className="text-success fw-bold uppercase font-monospace mb-2 d-inline-block">Why Choose Us</span>
              <h2 className="fw-bold text-dark">We Focus on Health & Good Taste</h2>
            </div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="feature-icon bg-success-subtle text-success mx-auto mb-4 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '64px', height: '64px' }}>
                    <i className="bi bi-heart-fill fs-3"></i>
                  </div>
                  <h5 className="fw-bold text-dark">Healthy & Fresh</h5>
                  <p className="text-muted small mb-0">
                    Our products undergo strict testing to ensure zero chemical traces and maximum freshness on delivery.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="feature-icon bg-primary-subtle text-primary mx-auto mb-4 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '64px', height: '64px' }}>
                    <i className="bi bi-truck fs-3"></i>
                  </div>
                  <h5 className="fw-bold text-dark">Fast Shipping</h5>
                  <p className="text-muted small mb-0">
                    We package with climate-controlled seals and deliver within hours to keep your food perfectly crisp.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="feature-icon bg-warning-subtle text-warning mx-auto mb-4 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '64px', height: '64px' }}>
                    <i className="bi bi-emoji-smile-fill fs-3"></i>
                  </div>
                  <h5 className="fw-bold text-dark">100% Satisfaction</h5>
                  <p className="text-muted small mb-0">
                    If you are not satisfied with the freshness of any item, we offer immediate replacement or a refund.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
