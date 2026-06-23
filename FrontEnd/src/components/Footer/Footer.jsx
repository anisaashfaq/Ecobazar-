import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer py-5 mt-auto">
      <div className="container">
        <div className="row">
          {/* Logo + Info */}
          <div className="col-md-3 mb-4">
            <h4 className="text-white fw-bold mb-3">Ecobazar</h4>
            <p className="small text-white-50 mb-2">
              Morbi cursus porttitor enim lobortis molestie.
            </p>
            <p className="small text-white-50 mb-1">
              <i className="bi bi-telephone text-white me-2"></i>(219) 555-0114
            </p>
            <p className="small text-white-50">
              <i className="bi bi-envelope text-white me-2"></i>Proxy@gmail.com
            </p>
          </div>

          {/* My Account */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-semibold text-white mb-3">My Account</h6>
            <p className="small text-white-50 mb-2 footer-link">My Account</p>
            <p className="small text-white-50 mb-2 footer-link">Order History</p>
            <p className="small text-white-50 mb-2 footer-link">Shopping Cart</p>
           
          </div>

          {/* Helps */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-semibold text-white mb-3">Helps</h6>
            <p className="small text-white-50 mb-2 footer-link">Contact</p>
            <p className="small text-white-50 mb-2 footer-link">Terms &amp; Condition</p>
            <p className="small text-white-50 mb-2 footer-link">Privacy Policy</p>
          </div>

          {/* Proxy */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-semibold text-white mb-3">Proxy</h6>
            <p className="small text-white-50 mb-2 footer-link">About</p>
            <p className="small text-white-50 mb-2 footer-link">Shop</p>
            <p className="small text-white-50 mb-2 footer-link">Product</p>
            
          </div>

          {/* Categories */}
          <div className="col-md-3 mb-4">
            <h6 className="fw-semibold text-white mb-3">Categories</h6>
            <p className="small text-white-50 mb-2 footer-link">Fruit &amp; Vegetables</p>
            <p className="small text-white-50 mb-2 footer-link">Meat &amp; Fish</p>
            <p className="small text-white-50 mb-2 footer-link">Bread &amp; Bakery</p>
          </div>
        </div>

        <hr className="my-4" style={{ borderColor: 'rgba(255,255,255,0.15)' }} />

        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
          <p className="small mb-0 text-white-50">
            Ecobazar eCommerce &copy; 2021. All Rights Reserved
          </p>

          <div className="payment-badges d-flex gap-2">
            <span className="badge bg-white bg-opacity-10 text-white border border-white border-opacity-25 p-2">Apple Pay</span>
            <span className="badge bg-white bg-opacity-10 text-white border border-white border-opacity-25 p-2">Visa</span>
            <span className="badge bg-white bg-opacity-10 text-white border border-white border-opacity-25 p-2">Discover</span>
            <span className="badge bg-white bg-opacity-10 text-white border border-white border-opacity-25 p-2">Secure Payment</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
