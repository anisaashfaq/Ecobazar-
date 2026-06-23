import { useEffect, useState, useContext } from 'react';
import './Shop.css';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import { CartContext } from '../../context/CartContext';

function Shopery() {
  const [products, setProducts] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const baseURL = 'http://localhost:3000';
  const navigate = useNavigate();

  const getProducts = async () => {
    try {
      const response = await fetch(`${baseURL}/api/products`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
    // Scroll to popular products if anchor is set in URL
    if (window.location.hash === '#popular-products') {
      setTimeout(() => {
        const el = document.getElementById('popular-products');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }
  }, []);

  if (isLoading) {
    return (
      <div className='vh-100 d-flex justify-content-center align-items-center bg-light'>
        <div className="spinner-grow text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <main className="flex-grow-1">
        {/* ---------------------BANNER SECTION START------------------- */}
        <div className="container">
          <section className='Banner'>
            <div className="row gy-3 align-items-stretch my-4">

              {/* Banner 1 — Main Hero */}
              <div className="col-lg-12">
                <div className="big-banner rounded-3 overflow-hidden shadow-sm h-100" style={{ minHeight: '380px', position: 'relative' }}>
                  <div className="banner-text d-flex flex-column justify-content-center align-items-start h-100 text-white p-5">
                    <p className="welcome mb-2 small font-monospace text-uppercase" style={{ color: '#00b517', fontWeight: 'bold' }}>WELCOME TO SHOPERY</p>
                    <h1 className="title display-5 fw-bold mb-4" style={{ maxWidth: '400px' }}>Fresh and healthy organic food</h1>
                    <button className="shop-btn btn btn-success rounded-pill px-4 py-2 text-white fw-semibold" onClick={() => document.getElementById('popular-products')?.scrollIntoView({ behavior: 'smooth' })}>
                      Shop Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* ---------------------BANNER SECTION END------------------- */}

          {/* --------------------SERVICES SECTION START --------------------- */}
          <section className='Services my-4'>
            <div className='d-flex flex-wrap justify-content-between text-center gap-3 shadow-sm p-4 rounded bg-white border'>
              <article className='service-item d-flex align-items-center gap-3 text-start'>
                <div className="bg-success-subtle text-success p-3 rounded-circle">
                  <i className='bi bi-truck fs-3'></i>
                </div>
                <div>
                  <h5 className="mb-1 fw-bold text-dark">Free Shipping</h5>
                  <p className="mb-0 text-muted small">Free shipping on all orders</p>
                </div>
              </article>

              <article className='service-item d-flex align-items-center gap-3 text-start'>
                <div className="bg-success-subtle text-success p-3 rounded-circle">
                  <i className='bi bi-headset fs-3'></i>
                </div>
                <div>
                  <h5 className="mb-1 fw-bold text-dark">24/7 Support</h5>
                  <p className="mb-0 text-muted small">Support team available 24/7</p>
                </div>
              </article>

              <article className='service-item d-flex align-items-center gap-3 text-start'>
                <div className="bg-success-subtle text-success p-3 rounded-circle">
                  <i className='bi bi-bag-check fs-3'></i>
                </div>
                <div>
                  <h5 className="mb-1 fw-bold text-dark">Secure Payment</h5>
                  <p className="mb-0 text-muted small">100% secure money checkout</p>
                </div>
              </article>

              <article className='service-item d-flex align-items-center gap-3 text-start'>
                <div className="bg-success-subtle text-success p-3 rounded-circle">
                  <i className='bi bi-box-seam fs-3'></i>
                </div>
                <div>
                  <h5 className="mb-1 fw-bold text-dark">Money Back</h5>
                  <p className="mb-0 text-muted small">30 days refund guarantee</p>
                </div>
              </article>
            </div>
          </section>
          {/* --------------------SERVICES SECTION END --------------------- */}

          {/* --------------------PRODUCTS SECTION START --------------------- */}
          <section className="product-grid mb-5">
            <div className="row g-3">
              <h1 id="popular-products" className='popular-products text-start fw-bold mb-4 text-dark'>Popular Products</h1>

              {products != null &&
                products.products.map((product) => (
                  <div key={product.id} className="col-6 col-sm-6 col-md-4 col-lg-3">
                    <div className="card product-card h-100 shadow-sm border" style={{ cursor: 'pointer' }} onClick={() => navigate(`products/detail/${product.id}`)}>
                      <div className="position-relative overflow-hidden bg-light text-center">
                        <img
                          src={baseURL + product.image}
                          className="card-img-top img-fluid product-img py-3"
                          alt={product.name}
                          loading="lazy"
                          style={{ maxHeight: '200px', objectFit: 'contain' }}
                        />
                        <button
                          className="btn btn-light rounded-circle position-absolute top-0 end-0 m-2 p-2 shadow-sm product-cart-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                            alert(`${product.name} added to cart!`);
                          }}
                          title="Add to Cart"
                        >
                          <i className="bi bi-bag-plus fs-5 text-success"></i>
                        </button>
                      </div>

                      <div className="card-body p-3 text-start">
                        <h5 className="card-title mb-1 text-dark fw-semibold text-truncate">{product.name}</h5>
                        <p className="text-muted small mb-2 text-truncate">{product.description}</p>

                        <div className="d-flex justify-content-between align-items-center">
                          <span className="fw-bold fs-5 text-success">${parseFloat(product.price).toFixed(2)}</span>
                          <div className="text-warning small">
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              }
            </div>
          </section>
          {/* --------------------PRODUCTS SECTION END --------------------- */}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Shopery;