import { useState, useEffect, useContext } from 'react';
import './adminDashboard.css';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('products'); // 'products' | 'orders'
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [stock, setStock] = useState(0);
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');

  const baseURL = 'http://localhost:3000';
  const navigate = useNavigate();
  const { user, logoutUser } = useContext(CartContext);

  // Admin guard — redirect non-admin users
  useEffect(() => {
    if (!user || user.password !== 'admin123') {
      navigate('/');
    }
  }, [user]);

  const handleAdminLogout = (e) => {
    e.preventDefault();
    logoutUser();
    alert('Logged out successfully.');
    navigate('/login');
  };

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${baseURL}/api/products`);
      const data = await response.json();
      if (data.status) {
        setProducts(data.products || []);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAllOrders = async () => {
    setOrdersLoading(true);
    try {
      const res = await fetch(`${baseURL}/api/orders`);
      const data = await res.json();
      if (data.status) setOrders(data.orders || []);
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setOrdersLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`${baseURL}/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.status) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
        );
      }
    } catch (err) {
      console.error('Status update error:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchAllOrders();
  }, []);

  // Refresh products if stocks change after orders
  useEffect(() => {
    const handler = (e) => {
      // if specific stocks provided, we still refresh full list to keep UI simple
      fetchProducts();
    };
    window.addEventListener('productsUpdated', handler);
    return () => window.removeEventListener('productsUpdated', handler);
  }, []);

  const resetForm = () => {
    setName('');
    setSku('');
    setPrice('');
    setDescription('');
    setStock(0);
    setImageFile(null);
    setImageUrl('');
    setSelectedProduct(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setShowAddModal(true);
  };

  const handleOpenEdit = (product) => {
    setSelectedProduct(product);
    setName(product.name || '');
    setSku(product.sku || '');
    setPrice(product.price || '');
    setDescription(product.description || '');
    setStock(product.stock || 0);
    setImageUrl(product.image || '');
    setImageFile(null);
    setShowEditModal(true);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('sku', sku);
      formData.append('price', price);
      formData.append('description', description);
      formData.append('stock', stock);
      
      if (imageFile) {
        formData.append('image', imageFile);
      } else if (imageUrl) {
        formData.append('image_url', imageUrl);
      }

      const response = await fetch(`${baseURL}/api/products`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (data.status) {
        alert(data.message);
        setShowAddModal(false);
        resetForm();
        fetchProducts();
      } else {
        alert(data.message || 'Failed to add product');
      }
    } catch (error) {
      console.error('Error adding product:', error);
      alert('An error occurred while adding the product.');
    }
  };

  const handleEditProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('sku', sku);
      formData.append('price', price);
      formData.append('description', description);
      formData.append('stock', stock);
      
      if (imageFile) {
        formData.append('image', imageFile);
      } else if (imageUrl) {
        formData.append('image_url', imageUrl);
      }

      const response = await fetch(`${baseURL}/api/products/${selectedProduct.id}`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (data.status) {
        alert(data.message);
        setShowEditModal(false);
        resetForm();
        fetchProducts();
      } else {
        alert(data.message || 'Failed to update product');
      }
    } catch (error) {
      console.error('Error updating product:', error);
      alert('An error occurred while updating the product.');
    }
  };

  const handleDeleteProduct = async (id, productName) => {
    if (window.confirm(`Are you sure you want to delete "${productName}"?`)) {
      try {
        const response = await fetch(`${baseURL}/api/products/${id}`, {
          method: 'DELETE',
        });
        const data = await response.json();
        if (data.status) {
          alert(data.message);
          fetchProducts();
        } else {
          alert(data.message || 'Failed to delete product');
        }
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('An error occurred while deleting the product.');
      }
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.sku && p.sku.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Stats calculation
  const totalProducts = products.length;
  const outOfStock = products.filter((p) => parseInt(p.stock) === 0).length;
  const totalValue = products.reduce((acc, p) => acc + (parseFloat(p.price) || 0) * (parseInt(p.stock) || 0), 0);
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === 'Pending').length;

  const statusColors = {
    Pending:    { color: '#f59e0b', bg: '#fef3c7' },
    Processing: { color: '#3b82f6', bg: '#dbeafe' },
    Shipped:    { color: '#8b5cf6', bg: '#ede9fe' },
    Delivered:  { color: '#10b981', bg: '#d1fae5' },
    Cancelled:  { color: '#ef4444', bg: '#fee2e2' },
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  if (isLoading) {
    return (
      <div className="vh-100 d-flex justify-content-center align-items-center bg-light">
        <div className="spinner-grow text-success" role="status">
          <span className="visually-hidden">Loading Dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      {/* Admin Top Navbar */}
      <header className="admin-header py-3 px-4 shadow-sm d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
          <img src="/images/Shopery/logo.jpg" alt="Logo" className="admin-logo" />
          <h2 className="admin-title mb-0">Ecobazar <span className="badge bg-success-subtle text-success fs-6 fw-semibold">Admin Panel</span></h2>
        </div>
        <button className="btn btn-outline-secondary btn-sm rounded-pill px-3" onClick={handleAdminLogout}>
          <i className="bi bi-box-arrow-right me-1"></i> Logout
        </button>
      </header>

      <div className="container py-4">
        {/* Stats Grid */}
        <section className="row g-3 mb-4">
          <div className="col-md-3">
            <div className="admin-stat-card card border-0 shadow-sm p-3 d-flex flex-row align-items-center justify-content-between">
              <div>
                <span className="text-muted small fw-medium">Total Products</span>
                <h2 className="mt-1 mb-0 fw-bold">{totalProducts}</h2>
              </div>
              <div className="icon-badge bg-primary-subtle text-primary">
                <i className="bi bi-box"></i>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="admin-stat-card card border-0 shadow-sm p-3 d-flex flex-row align-items-center justify-content-between">
              <div>
                <span className="text-muted small fw-medium">Out of Stock</span>
                <h2 className="mt-1 mb-0 fw-bold text-danger">{outOfStock}</h2>
              </div>
              <div className="icon-badge bg-danger-subtle text-danger">
                <i className="bi bi-exclamation-triangle"></i>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="admin-stat-card card border-0 shadow-sm p-3 d-flex flex-row align-items-center justify-content-between">
              <div>
                <span className="text-muted small fw-medium">Total Value</span>
                <h2 className="mt-1 mb-0 fw-bold text-success">${totalValue.toFixed(2)}</h2>
              </div>
              <div className="icon-badge bg-success-subtle text-success">
                <i className="bi bi-currency-dollar"></i>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="admin-stat-card card border-0 shadow-sm p-3 d-flex flex-row align-items-center justify-content-between" style={{cursor:'pointer'}} onClick={() => setActiveTab('orders')}>
              <div>
                <span className="text-muted small fw-medium">Total Orders</span>
                <h2 className="mt-1 mb-0 fw-bold text-warning">{totalOrders}</h2>
                {/* <span className="text-muted" style={{fontSize:'0.72rem'}}>{pendingOrders} pending</span> */}
              </div>
              <div className="icon-badge bg-warning-subtle text-warning">
                <i className="bi bi-bag-check"></i>
              </div>
            </div>
          </div>
        </section>

        {/* Tab Switcher */}
        <section className="mb-4">
          <div className="d-flex gap-2">
            <button
              className={`btn rounded-pill px-4 py-2 fw-semibold ${activeTab === 'products' ? 'btn-dark' : 'btn-outline-secondary'}`}
              onClick={() => setActiveTab('products')}
            >
              <i className="bi bi-box me-2"></i>Products
            </button>
            <button
              className={`btn rounded-pill px-4 py-2 fw-semibold ${activeTab === 'orders' ? 'btn-dark' : 'btn-outline-secondary'}`}
              onClick={() => setActiveTab('orders')}
            >
              <i className="bi bi-bag-check me-2"></i>Orders
              {pendingOrders > 0 && (
                <span className="badge bg-warning text-dark rounded-pill ms-2" style={{fontSize:'0.7rem'}}>{pendingOrders}</span>
              )}
            </button>
          </div>
        </section>

        {/* ===================== PRODUCTS TAB ===================== */}
        {activeTab === 'products' && (
          <>
            {/* Toolbar */}
            <section className="card border-0 shadow-sm mb-4">
              <div className="card-body py-3 px-4 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3">
                <div className="search-wrapper position-relative w-100" style={{ maxWidth: '350px' }}>
                  <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                  <input
                    type="text"
                    placeholder="Search by name or SKU..."
                    className="form-control rounded-pill ps-5"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <button className="btn btn-success rounded-pill px-4 py-2 text-white fw-medium d-flex align-items-center gap-2 w-100 w-sm-auto justify-content-center" onClick={handleOpenAdd}>
                  <i className="bi bi-plus-circle"></i> Add New Product
                </button>
              </div>
            </section>

            {/* Products Table Card */}
            <section className="card border-0 shadow-sm overflow-hidden">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light text-muted uppercase font-monospace">
                    <tr>
                      <th scope="col" className="ps-4">ID</th>
                      <th scope="col">Image</th>
                      <th scope="col">Product Name</th>
                      <th scope="col">SKU</th>
                      <th scope="col">Price</th>
                      <th scope="col">Stock Status</th>
                      <th scope="col" className="pe-4 text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="text-center py-5 text-muted">
                          <i className="bi bi-inbox fs-1 d-block mb-2 text-secondary"></i>
                          No products found
                        </td>
                      </tr>
                    ) : (
                      filteredProducts.map((product) => {
                        const stockVal = parseInt(product.stock) || 0;
                        let stockBadge = <span className="badge bg-success-subtle text-success px-3 py-2 rounded-pill fw-medium">In Stock ({stockVal})</span>;
                        if (stockVal === 0) {
                          stockBadge = <span className="badge bg-danger-subtle text-danger px-3 py-2 rounded-pill fw-medium">Out of Stock</span>;
                        } else if (stockVal < 10) {
                          stockBadge = <span className="badge bg-warning-subtle text-warning px-3 py-2 rounded-pill fw-medium">Low Stock ({stockVal})</span>;
                        }
                        const imgUrl = product.image && product.image.startsWith('http')
                          ? product.image
                          : `${baseURL}${product.image || '/uploads/Products/apple.png'}`;
                        return (
                          <tr key={product.id} className="product-table-row">
                            <td className="ps-4 text-muted fw-semibold">#{product.id}</td>
                            <td>
                              <img src={imgUrl} alt={product.name} className="product-thumb rounded shadow-sm" />
                            </td>
                            <td>
                              <div className="fw-semibold text-dark">{product.name}</div>
                              <div className="text-muted small text-truncate" style={{ maxWidth: '250px' }}>{product.description || 'No description available'}</div>
                            </td>
                            <td><span className="font-monospace text-secondary fw-medium">{product.sku || 'N/A'}</span></td>
                            <td><span className="fw-bold text-dark">${parseFloat(product.price).toFixed(2)}</span></td>
                            <td>{stockBadge}</td>
                            <td className="pe-4 text-end">
                              <div className="d-inline-flex gap-2">
                                <button className="btn btn-outline-primary btn-sm rounded-circle action-btn" onClick={() => handleOpenEdit(product)} title="Edit Product">
                                  <i className="bi bi-pencil-fill"></i>
                                </button>
                                <button className="btn btn-outline-danger btn-sm rounded-circle action-btn" onClick={() => handleDeleteProduct(product.id, product.name)} title="Delete Product">
                                  <i className="bi bi-trash-fill"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {/* ===================== ORDERS TAB ===================== */}
        {activeTab === 'orders' && (
          <section className="card border-0 shadow-sm overflow-hidden">
            <div className="card-header bg-white py-3 px-4 border-bottom d-flex justify-content-between align-items-center">
              <h6 className="fw-bold mb-0 text-dark"><i className="bi bi-bag-check me-2 text-success"></i>All Customer Orders</h6>
              <button className="btn btn-sm btn-outline-secondary rounded-pill px-3" onClick={fetchAllOrders}>
                <i className="bi bi-arrow-clockwise me-1"></i>Refresh
              </button>
            </div>

            {ordersLoading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-success" role="status"><span className="visually-hidden">Loading...</span></div>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <i className="bi bi-bag-x fs-1 d-block mb-2 text-secondary"></i>
                No orders placed yet.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light text-muted font-monospace" style={{fontSize:'0.78rem', textTransform:'uppercase'}}>
                    <tr>
                      <th className="ps-4">Order</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th className="pe-4 text-center">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => {
                      const cfg = statusColors[order.status] || statusColors['Pending'];
                      const isExpanded = expandedOrderId === order.id;
                      return (
                        <>
                          <tr key={order.id} className="product-table-row">
                            <td className="ps-4">
                              <span className="fw-bold text-success">#{order.id}</span>
                            </td>
                            <td>
                              <div className="fw-semibold text-dark" style={{fontSize:'0.88rem'}}>{order.user_name || 'Unknown'}</div>
                              <div className="text-muted" style={{fontSize:'0.75rem'}}>{order.user_email}</div>
                            </td>
                            <td className="text-muted small">{formatDate(order.created_at)}</td>
                            <td>
                              <span className="badge bg-secondary-subtle text-secondary rounded-pill px-3 py-1 fw-medium">
                                {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                              </span>
                            </td>
                            <td><span className="fw-bold text-dark">${parseFloat(order.total).toFixed(2)}</span></td>
                            <td>
                              <select
                                className="form-select form-select-sm rounded-pill border-0 fw-semibold"
                                style={{ background: cfg.bg, color: cfg.color, width: '130px', fontSize:'0.78rem' }}
                                value={order.status}
                                onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                              >
                                {['Pending','Processing','Shipped','Delivered','Cancelled'].map(s => (
                                  <option key={s} value={s}>{s}</option>
                                ))}
                              </select>
                            </td>
                            <td className="pe-4 text-center">
                              <button
                                className="btn btn-sm btn-outline-success rounded-circle action-btn"
                                title={isExpanded ? 'Collapse' : 'View Items'}
                                onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                              >
                                <i className={`bi ${isExpanded ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                              </button>
                            </td>
                          </tr>
                          {isExpanded && (
                            <tr key={`${order.id}-items`} style={{background:'#f8fffe'}}>
                              <td colSpan="7" className="px-4 py-3">
                                <div className="fw-semibold text-muted small mb-2 text-uppercase" style={{letterSpacing:'0.05em'}}>Order Items</div>
                                <div className="d-flex flex-column gap-2">
                                  {order.items.map((item, i) => (
                                    <div key={i} className="d-flex justify-content-between align-items-center bg-white rounded-3 px-3 py-2 shadow-sm border">
                                      <div className="d-flex align-items-center gap-2">
                                        <div style={{width:8,height:8,borderRadius:'50%',background:'#22c55e',flexShrink:0}}></div>
                                        <span className="fw-medium text-dark" style={{fontSize:'0.88rem'}}>{item.product_name}</span>
                                      </div>
                                      <div className="d-flex gap-4 text-muted small">
                                        <span>×{item.quantity}</span>
                                        <span>${parseFloat(item.price).toFixed(2)} each</span>
                                        <span className="fw-bold text-success">${(item.price * item.quantity).toFixed(2)}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </td>
                            </tr>
                          )}
                        </>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>

      {/* --- ADD MODAL --- */}
      {showAddModal && (
        <div className="admin-modal-backdrop" onClick={() => setShowAddModal(false)}>
          <div className="admin-modal-card card border-0 shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header py-3 px-4 border-bottom d-flex justify-content-between align-items-center">
              <h5 className="modal-title fw-bold text-dark mb-0">Add New Product</h5>
              <button type="button" className="btn-close" onClick={() => setShowAddModal(false)}></button>
            </div>
            <form onSubmit={handleAddProduct}>
              <div className="modal-body p-4 overflow-y-auto" style={{ maxHeight: '70vh' }}>
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label small fw-semibold text-muted">Product Name*</label>
                    <input type="text" required className="form-control" placeholder="e.g. Fresh Mangoes" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">SKU Code*</label>
                    <input type="text" required className="form-control font-monospace" placeholder="e.g. MNG-01" value={sku} onChange={(e) => setSku(e.target.value)} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">Price ($)*</label>
                    <input type="number" step="0.01" required className="form-control" placeholder="e.g. 5.99" value={price} onChange={(e) => setPrice(e.target.value)} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">Stock Quantity*</label>
                    <input type="number" min="0" required className="form-control" placeholder="e.g. 100" value={stock} onChange={(e) => setStock(parseInt(e.target.value) || 0)} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">Image Source</label>
                    <div className="d-flex gap-2 align-items-center pt-2">
                      <div className="form-check form-check-inline m-0">
                        <input className="form-check-input" type="radio" name="imgSource" id="sourceFile" defaultChecked onClick={() => setImageUrl('')} />
                        <label className="form-check-label small" htmlFor="sourceFile">File Upload</label>
                      </div>
                      <div className="form-check form-check-inline m-0">
                        <input className="form-check-input" type="radio" name="imgSource" id="sourceUrl" onClick={() => setImageFile(null)} />
                        <label className="form-check-label small" htmlFor="sourceUrl">Direct URL</label>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    {!imageUrl ? (
                      <div>
                        <label className="form-label small fw-semibold text-muted">Upload Image File</label>
                        <input type="file" accept="image/*" className="form-control" onChange={(e) => setImageFile(e.target.files[0])} />
                      </div>
                    ) : (
                      <div>
                        <label className="form-label small fw-semibold text-muted">Image Path/URL</label>
                        <input type="text" className="form-control" placeholder="e.g. /uploads/Products/apple.png" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
                      </div>
                    )}
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold text-muted">Description</label>
                    <textarea className="form-control" rows="3" placeholder="Describe the product..." value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
                  </div>
                </div>
              </div>
              <div className="modal-footer py-3 px-4 border-top d-flex gap-2 justify-content-end">
                <button type="button" className="btn btn-light rounded-pill px-4" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-success rounded-pill px-4 text-white">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- EDIT MODAL --- */}
      {showEditModal && (
        <div className="admin-modal-backdrop" onClick={() => setShowEditModal(false)}>
          <div className="admin-modal-card card border-0 shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header py-3 px-4 border-bottom d-flex justify-content-between align-items-center">
              <h5 className="modal-title fw-bold text-dark mb-0">Edit Product: #{selectedProduct?.id}</h5>
              <button type="button" className="btn-close" onClick={() => setShowEditModal(false)}></button>
            </div>
            <form onSubmit={handleEditProduct}>
              <div className="modal-body p-4 overflow-y-auto" style={{ maxHeight: '70vh' }}>
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label small fw-semibold text-muted">Product Name*</label>
                    <input type="text" required className="form-control" placeholder="e.g. Fresh Mangoes" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">SKU Code*</label>
                    <input type="text" required className="form-control font-monospace" placeholder="e.g. MNG-01" value={sku} onChange={(e) => setSku(e.target.value)} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">Price ($)*</label>
                    <input type="number" step="0.01" required className="form-control" placeholder="e.g. 5.99" value={price} onChange={(e) => setPrice(e.target.value)} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">Stock Quantity*</label>
                    <input type="number" min="0" required className="form-control" placeholder="e.g. 100" value={stock} onChange={(e) => setStock(parseInt(e.target.value) || 0)} />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">Image Source</label>
                    <div className="d-flex gap-2 align-items-center pt-2">
                      <div className="form-check form-check-inline m-0">
                        <input className="form-check-input" type="radio" name="editImgSource" id="editSourceFile" defaultChecked onClick={() => setImageUrl('')} />
                        <label className="form-check-label small" htmlFor="editSourceFile">Upload File</label>
                      </div>
                      <div className="form-check form-check-inline m-0">
                        <input className="form-check-input" type="radio" name="editImgSource" id="editSourceUrl" onClick={() => setImageFile(null)} />
                        <label className="form-check-label small" htmlFor="editSourceUrl">Direct URL/Path</label>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    {!imageUrl ? (
                      <div>
                        <label className="form-label small fw-semibold text-muted">Upload Image File (Leaves unchanged if blank)</label>
                        <input type="file" accept="image/*" className="form-control" onChange={(e) => setImageFile(e.target.files[0])} />
                      </div>
                    ) : (
                      <div>
                        <label className="form-label small fw-semibold text-muted">Image Path/URL</label>
                        <input type="text" className="form-control" placeholder="e.g. /uploads/Products/apple.png" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
                      </div>
                    )}
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold text-muted">Description</label>
                    <textarea className="form-control" rows="3" placeholder="Describe the product..." value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
                  </div>
                </div>
              </div>
              <div className="modal-footer py-3 px-4 border-top d-flex gap-2 justify-content-end">
                <button type="button" className="btn btn-light rounded-pill px-4" onClick={() => setShowEditModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-success rounded-pill px-4 text-white">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
