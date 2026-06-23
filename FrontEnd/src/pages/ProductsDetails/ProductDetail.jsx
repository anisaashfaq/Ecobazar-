import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetail.css';
import { useEffect, useState, useContext } from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import { CartContext } from '../../context/CartContext';

function ProductDetail() {
  const [productDetail, setProductDetail] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const baseURL = "http://localhost:3000";

  const getProductDetail = async () => {
    try {
      const response = await fetch(`${baseURL}/api/products/detail/${id}`);
      const data = await response.json();
      setProductDetail(data);
    } catch (err) {
      console.error("Error fetching product details:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProductDetail();
  }, [id]);

  if (isLoading) {
    return (
      <div className="vh-100 d-flex justify-content-center align-items-center bg-light">
        <div className="spinner-grow text-success" role="status">
          <span className="visually-hidden">Loading Product...</span>
        </div>
      </div>
    );
  }

  if (!productDetail || !productDetail.product) {
    return (
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <div className="container py-5 text-center flex-grow-1">
          <i className="bi bi-x-circle text-danger fs-1 mb-3"></i>
          <h4>Product Not Found</h4>
          <p className="text-muted">The product you are trying to view does not exist.</p>
        </div>
        <Footer />
      </div>
    );
  }

  const product = productDetail.product;

  // normalize stock value (admin sends `stock` when creating/updating products)
  const stockVal = parseInt(product.stock) || 0;

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />

      <main className="flex-grow-1 py-5">
        <div className="container bg-white border p-4 p-md-5 rounded-4 shadow-sm">
          <div className="row g-5">
            {/* Left Side - Image */}
            <div className="col-md-6 d-flex align-items-center justify-content-center bg-light rounded-3 p-4">
              <div className="product-detail-img-card" style={{ maxWidth: '380px' }}>
                <img 
                  src={baseURL + product.image} 
                  className="img-fluid rounded shadow-sm" 
                  alt={product.name} 
                  style={{ maxHeight: '350px', objectFit: 'contain' }}
                />
              </div>
            </div>

            {/* Right Side - Details */}
            <div className="col-md-6 text-start">
              <h2 className="product-title fw-bold text-dark mb-1">
                {product.name}
              </h2>

              <h6 className="text-secondary font-monospace mb-4">SKU: <span className="fw-semibold">{product.sku || 'N/A'}</span></h6>

              <div className="price-details d-flex align-items-center gap-3 mb-4">
                <span className="fs-3 fw-bold text-success">${parseFloat(product.price).toFixed(2)}</span>
                {/* <span className="text-decoration-line-through text-muted small">${(parseFloat(product.price) * 1.5).toFixed(2)}</span> */}
                {/* <span className="badge bg-danger rounded-pill px-2.5 py-1" style={{ fontSize: '0.75rem' }}>33% Off</span> */}
              </div>

              {/* Stock badge */}
              <div className="mb-4">
                {stockVal === 0 ? (
                  <span className="badge bg-danger-subtle text-danger px-3 py-2 rounded-pill fw-medium">Out of Stock</span>
                ) : stockVal < 10 ? (
                  <span className="badge bg-warning-subtle text-warning px-3 py-2 rounded-pill fw-medium">Low Stock ({stockVal})</span>
                ) : (
                  <span className="badge bg-success-subtle text-success px-3 py-2 rounded-pill fw-medium">In Stock ({stockVal})</span>
                )}
              </div>

              <hr className="my-4 text-muted" />

              <p className="text-muted mb-4 lead" style={{ fontSize: '0.95rem' }}>
                {product.description || 'This premium quality organic product is hand-picked directly from local farms. It is certified 100% natural, fresh, and chemical-free, ensuring optimal health benefits and rich natural flavors for your household.'}
              </p>

              {/* Quantity + Cart */}
              <div className="cart-section d-flex flex-wrap align-items-center gap-3 mb-4">
                <div className="quantity-box d-flex align-items-center border rounded-3 overflow-hidden bg-light" style={{ height: '48px' }}>
                  <button
                    className="btn px-3 h-100 border-0 text-secondary fw-semibold fs-5"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </button>
                  <span className="px-3 fw-bold text-dark fs-5">{quantity}</span>
                  <button
                    className="btn px-3 h-100 border-0 text-secondary fw-semibold fs-5"
                    onClick={() => {
                      // do not allow quantity to exceed stock
                      if (stockVal === 0) return;
                      setQuantity((q) => Math.min(q + 1, stockVal));
                    }}
                  >
                    +
                  </button>
                </div>

                <button
                  className="add-btn btn btn-success text-white fw-bold px-5 rounded-pill shadow-sm"
                  style={{ height: '48px' }}
                  onClick={() => {
                    if (stockVal === 0) {
                      alert('Sorry, this product is currently out of stock.');
                      return;
                    }
                    if (quantity > stockVal) {
                      alert(`Only ${stockVal} item(s) available. Quantity updated.`);
                      setQuantity(stockVal);
                      return;
                    }
                    addToCart(product, quantity);
                    alert(`${product.name} (${quantity}) added to cart!`);
                  }}
                  disabled={stockVal === 0}
                >
                  <i className="bi bi-cart-plus-fill me-2"></i> Add to Cart
                </button>

                <button
                  className="btn btn-outline-secondary fw-semibold px-4 rounded-pill"
                  style={{ height: '48px' }}
                  onClick={() => navigate('/')}
                >
                  <i className="bi bi-arrow-left me-2"></i>Back to Shop
                </button>
              </div>

              
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ProductDetail;