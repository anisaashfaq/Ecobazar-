import { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './OrderHistory.css';

export default function OrderHistory() {
  const { user } = useContext(CartContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`http://localhost:3000/api/orders/user/${user.id}`);
      const data = await res.json();
      if (data.status) {
        setOrders(data.orders);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const statusConfig = {
    Pending:    { color: '#f59e0b', bg: '#fef3c7', icon: 'bi-hourglass-split' },
    Processing: { color: '#3b82f6', bg: '#dbeafe', icon: 'bi-gear' },
    Shipped:    { color: '#8b5cf6', bg: '#ede9fe', icon: 'bi-truck' },
    Delivered:  { color: '#10b981', bg: '#d1fae5', icon: 'bi-bag-check-fill' },
    Cancelled:  { color: '#ef4444', bg: '#fee2e2', icon: 'bi-x-circle' },
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (isLoading) {
    return (
      <div className="vh-100 d-flex justify-content-center align-items-center bg-light">
        <div className="spinner-grow text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <main className="flex-grow-1 order-history-bg py-5">
        <div className="container" style={{ maxWidth: '860px' }}>

          {/* Page Header */}
          <div className="order-history-header mb-5">
            <div className="d-flex align-items-center gap-3 mb-2">
              <div className="order-history-icon-wrap">
                <i className="bi bi-clock-history"></i>
              </div>
              <div>
                <h1 className="fw-bold text-dark mb-0" style={{ fontSize: '1.75rem' }}>My Orders</h1>
                <p className="text-muted small mb-0">
                  Welcome back, <strong>{user?.firstname}</strong> — you have{' '}
                  <strong>{orders.length}</strong> order{orders.length !== 1 ? 's' : ''}.
                </p>
              </div>
            </div>
          </div>

          {/* Empty state */}
          {orders.length === 0 ? (
            <div className="order-empty-state text-center py-5">
              <i className="bi bi-bag-x text-secondary" style={{ fontSize: '4rem', opacity: 0.4 }}></i>
              <h5 className="fw-bold text-dark mt-3 mb-2">No orders yet</h5>
              <p className="text-muted mb-4">Looks like you haven't placed any orders. Start shopping!</p>
              <button className="btn btn-success rounded-pill px-4 fw-semibold" onClick={() => navigate('/')}>
                <i className="bi bi-bag me-2"></i>Browse Products
              </button>
            </div>
          ) : (
            <div className="order-list d-flex flex-column gap-4">
              {orders.map((order) => {
                const cfg = statusConfig[order.status] || statusConfig['Pending'];
                const isExpanded = expandedOrderId === order.id;

                return (
                  <div key={order.id} className="order-card">
                    {/* Order Card Header */}
                    <div
                      className="order-card-header d-flex flex-wrap gap-2 justify-content-between align-items-center"
                      onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                      role="button"
                    >
                      <div className="d-flex align-items-center gap-3">
                        <div className="order-num-badge">
                          <span className="fw-bold text-success">#{order.id}</span>
                        </div>
                        <div>
                          <div className="fw-semibold text-dark" style={{ fontSize: '0.95rem' }}>
                            {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                          </div>
                          <div className="text-muted small">{formatDate(order.created_at)}</div>
                        </div>
                      </div>

                      <div className="d-flex align-items-center gap-3">
                        <span
                          className="order-status-badge"
                          style={{ color: cfg.color, background: cfg.bg }}
                          title={order.status}
                        >
                          <i className={`bi ${cfg.icon} me-1`}></i>
                        </span>
                        <span className="fw-bold text-dark fs-6">${parseFloat(order.total).toFixed(2)}</span>
                        <i className={`bi ${isExpanded ? 'bi-chevron-up' : 'bi-chevron-down'} text-muted`}></i>
                      </div>
                    </div>

                    {/* Order Items (collapsible) */}
                    {isExpanded && (
                      <div className="order-card-body">
                        <div className="order-items-table">
                          <div className="order-items-header d-flex text-muted small fw-semibold px-3 py-2">
                            <span style={{ flex: 3 }}>Product</span>
                            <span style={{ flex: 1 }} className="text-center">Qty</span>
                            <span style={{ flex: 1 }} className="text-center">Price</span>
                            <span style={{ flex: 1 }} className="text-end">Total</span>
                          </div>
                          {order.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="order-item-row d-flex align-items-center px-3 py-3"
                            >
                              <div style={{ flex: 3 }} className="d-flex align-items-center gap-2">
                                <div className="order-item-dot"></div>
                                <span className="fw-medium text-dark">{item.product_name}</span>
                              </div>
                              <span style={{ flex: 1 }} className="text-center text-muted">×{item.quantity}</span>
                              <span style={{ flex: 1 }} className="text-center text-muted">
                                ${parseFloat(item.price).toFixed(2)}
                              </span>
                              <span style={{ flex: 1 }} className="text-end fw-semibold text-success">
                                ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="order-card-footer d-flex justify-content-between align-items-center px-3 py-3">
                          <span className="text-muted small">
                            <i className="bi bi-calendar3 me-1"></i>
                            Placed on {formatDate(order.created_at)}
                          </span>
                          <div className="d-flex align-items-center gap-2">
                            <span className="text-muted small fw-medium">Order Total:</span>
                            <span className="fw-bold text-success fs-6">${parseFloat(order.total).toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
