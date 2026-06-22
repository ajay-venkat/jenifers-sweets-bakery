import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, Menu, User, Cake } from 'lucide-react';
import { GlobalProvider, useGlobalContext } from './context/GlobalContext';
import OpeningAnimation from './components/OpeningAnimation';

// --- MOCK PAGES (To be extracted to their own files) ---

const Navigation = () => {
  const { cart } = useGlobalContext();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <Cake color="var(--color-primary)" size={28} />
        Jenifer's <span>Sweets</span>
      </Link>
      <div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/shop" className="nav-item">Shop</Link>
        <Link to="/tracking" className="nav-item">Track Order</Link>
        <Link to="/cart" className="nav-item" style={{ position: 'relative' }}>
          <ShoppingBag size={20} />
          {cartCount > 0 && (
            <span style={{
              position: 'absolute', top: -8, right: -8,
              background: 'var(--color-primary)', color: 'white',
              fontSize: '0.7rem', padding: '2px 6px', borderRadius: '10px',
              fontWeight: 'bold'
            }}>
              {cartCount}
            </span>
          )}
        </Link>
        <Link to="/admin" className="nav-item">
          <User size={20} />
        </Link>
      </div>
    </nav>
  );
};

// Home Page
const Home = () => {
  const scrollImagesRow1 = [
    'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1542840410-3092f99611a3?auto=format&fit=crop&w=300&q=80'
  ];
  
  const scrollImagesRow2 = [
    'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1621236378699-8597ffc34082?auto=format&fit=crop&w=300&q=80'
  ];

  // Duplicate arrays to create a seamless infinite scroll effect
  const repeatedRow1 = [...scrollImagesRow1, ...scrollImagesRow1];
  const repeatedRow2 = [...scrollImagesRow2, ...scrollImagesRow2];

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
      <Navigation />
      
      {/* Animated Scrolling Background */}
      <div style={{ 
        position: 'absolute', top: 120, left: 0, width: '100%', height: 'calc(100vh - 120px)', 
        zIndex: -1, display: 'flex', flexDirection: 'column', gap: '40px', opacity: 0.8,
        transform: 'rotate(-5deg) scale(1.1)' 
      }}>
        <div className="scroll-row left">
          {repeatedRow1.map((img, i) => <img key={i} src={img} className="sweet-img" alt="Sweet" />)}
        </div>
        <div className="scroll-row right">
          {repeatedRow2.map((img, i) => <img key={i} src={img} className="sweet-img" alt="Sweet" />)}
        </div>
      </div>

      <header className="container" style={{ padding: '120px 24px', textAlign: 'center', position: 'relative', zIndex: 10 }}>
        <div style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', padding: '60px 40px', borderRadius: '24px', display: 'inline-block', boxShadow: 'var(--shadow-lg)' }}>
          <h1 style={{ fontSize: '4.5rem', marginBottom: '20px' }} className="animate-float">Handcrafted Sweetness</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--color-text-light)', maxWidth: '600px', margin: '0 auto 40px' }}>
            Experience the premium taste of our freshly baked cupcakes, macarons, and more. Perfect for every occasion.
          </p>
          <Link to="/shop" className="btn-primary" style={{ fontSize: '1.2rem', padding: '16px 40px' }}>
            <ShoppingBag size={24} /> Order Now
          </Link>
        </div>
      </header>
    </div>
  );
};

// Shop Page
const Shop = () => {
  const { products, addToCart } = useGlobalContext();
  return (
    <div>
      <Navigation />
      <div className="container" style={{ padding: '40px 24px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Our Bakery</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
          {products.map(p => (
            <div key={p.id} className="card card-hover">
              <div style={{ 
                height: '200px', 
                background: `url(${p.image}) center/cover`, 
                borderRadius: '8px',
                marginBottom: '16px'
              }} />
              <h3 style={{ fontSize: '1.4rem' }}>{p.name}</h3>
              <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '16px', minHeight: '40px' }}>
                {p.description}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--color-secondary)' }}>
                  ${p.price.toFixed(2)}
                </span>
                <button className="btn-primary" onClick={() => addToCart(p)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Cart Page
const Cart = () => {
  const { cart, updateCartQuantity, removeFromCart, getCartTotal } = useGlobalContext();
  const navigate = useNavigate();

  return (
    <div>
      <Navigation />
      <div className="container" style={{ padding: '40px 24px', maxWidth: '800px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Your Cart</h2>
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <ShoppingBag size={64} color="var(--color-primary-dark)" style={{ opacity: 0.5, marginBottom: '20px' }} />
            <h3>Your cart is empty</h3>
            <Link to="/shop" className="btn-secondary" style={{ marginTop: '20px' }}>Continue Shopping</Link>
          </div>
        ) : (
          <div>
            {cart.map(item => (
              <div key={item.product.id} className="card cart-item" style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '16px' }}>
                <div style={{ width: '80px', height: '80px', background: `url(${item.product.image}) center/cover`, borderRadius: '8px' }} />
                <div style={{ flex: 1 }}>
                  <h4>{item.product.name}</h4>
                  <span style={{ color: 'var(--color-text-light)' }}>${item.product.price.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)} style={{ padding: '4px 10px', background: '#eee', borderRadius: '4px' }}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)} style={{ padding: '4px 10px', background: '#eee', borderRadius: '4px' }}>+</button>
                </div>
                <span style={{ fontWeight: 'bold', width: '80px', textAlign: 'right' }}>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </span>
                <button onClick={() => removeFromCart(item.product.id)} style={{ color: 'var(--color-error)', background: 'none', fontSize: '1.2rem' }}>×</button>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '30px', borderTop: '2px solid #eee', paddingTop: '20px' }}>
              <h3>Total:</h3>
              <h2 style={{ color: 'var(--color-secondary)' }}>${getCartTotal().toFixed(2)}</h2>
            </div>
            <div style={{ textAlign: 'right', marginTop: '30px' }}>
              <Link to="/checkout" className="btn-primary">Proceed to Checkout</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Checkout Page
const Checkout = () => {
  const { placeOrder, getCartTotal, cart } = useGlobalContext();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', pickupTime: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if(cart.length === 0) return;
    const order = placeOrder({ name: formData.name, phone: formData.phone, email: formData.email }, formData.pickupTime);
    navigate(`/confirmation/${order.id}`);
  };

  return (
    <div>
      <Navigation />
      <div className="container" style={{ padding: '40px 24px', maxWidth: '600px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Checkout</h2>
        <div className="card">
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Full Name</label>
              <input required className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Phone Number</label>
              <input required type="tel" className="input-field" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Email (Optional)</label>
              <input type="email" className="input-field" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Pickup Time</label>
              <input required type="time" className="input-field" value={formData.pickupTime} onChange={e => setFormData({...formData, pickupTime: e.target.value})} />
            </div>
            
            <div style={{ borderTop: '1px solid #eee', paddingTop: '20px', marginTop: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Total to pay at pickup:</span>
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>${getCartTotal().toFixed(2)}</span>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>Place Order</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// Confirmation Page
const Confirmation = () => {
  const { orders } = useGlobalContext();
  const orderId = window.location.pathname.split('/').pop();
  const order = orders.find(o => o.id === orderId);

  if(!order) return <div><Navigation/><div className="container" style={{padding: '40px'}}>Order not found.</div></div>;

  return (
    <div>
      <Navigation />
      <div className="container" style={{ padding: '40px 24px', maxWidth: '600px', textAlign: 'center' }}>
        <div style={{ background: 'var(--color-success)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'white' }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Order Placed!</h2>
        <p style={{ color: 'var(--color-text-light)', fontSize: '1.1rem', marginBottom: '30px' }}>
          Thank you for choosing Jenifer's Sweets & Bakery.
        </p>
        
        <div className="card" style={{ textAlign: 'left' }}>
          <h3 style={{ marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Order Details</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ color: 'var(--color-text-light)' }}>Order Number:</span>
            <span style={{ fontWeight: 'bold' }}>{order.id}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ color: 'var(--color-text-light)' }}>Pickup Time:</span>
            <span style={{ fontWeight: 'bold' }}>{order.pickupTime}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ color: 'var(--color-text-light)' }}>Status:</span>
            <span className="badge badge-pending">Pending</span>
          </div>
          
          <div style={{ marginTop: '30px', textAlign: 'center' }}>
            <Link to="/tracking" className="btn-secondary">Track Your Order</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

// Tracking Page
const OrderTracking = () => {
  const { orders } = useGlobalContext();
  const [searchId, setSearchId] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();
    const order = orders.find(o => o.id === searchId);
    if(order) setTrackedOrder(order);
    else alert('Order not found!');
  };

  const steps = ['Pending', 'Preparing', 'Ready For Pickup', 'Collected'];

  return (
    <div>
      <Navigation />
      <div className="container" style={{ padding: '40px 24px', maxWidth: '600px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '30px', textAlign: 'center' }}>Track Your Order</h2>
        
        <form onSubmit={handleTrack} style={{ display: 'flex', gap: '10px', marginBottom: '40px' }}>
          <input 
            className="input-field" 
            placeholder="Enter Order ID (e.g. JSB-2026-1045)"
            value={searchId}
            onChange={e => setSearchId(e.target.value)}
          />
          <button type="submit" className="btn-primary">Track</button>
        </form>

        {trackedOrder && (
          <div className="card">
            <h3 style={{ marginBottom: '20px' }}>Order: {trackedOrder.id}</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', marginBottom: '30px', marginTop: '40px' }}>
              <div style={{ position: 'absolute', top: '15px', left: '0', right: '0', height: '4px', background: '#eee', zIndex: 0 }} />
              
              {steps.map((step, idx) => {
                const currentIdx = steps.indexOf(trackedOrder.status);
                const isActive = idx <= currentIdx;
                
                return (
                  <div key={step} style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '25%' }}>
                    <div style={{ 
                      width: '30px', height: '30px', borderRadius: '50%', 
                      background: isActive ? 'var(--color-primary)' : '#eee',
                      color: isActive ? 'white' : 'var(--color-text-light)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 'bold', marginBottom: '10px',
                      transition: 'all var(--transition-normal)'
                    }}>
                      {idx + 1}
                    </div>
                    <span style={{ fontSize: '0.8rem', textAlign: 'center', fontWeight: isActive ? 'bold' : 'normal', color: isActive ? 'var(--color-text)' : 'var(--color-text-light)' }}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
            
            <div style={{ background: '#fafafa', padding: '16px', borderRadius: '8px' }}>
              <p><strong>Customer:</strong> {trackedOrder.customer.name}</p>
              <p><strong>Pickup Time:</strong> {trackedOrder.pickupTime}</p>
              <p><strong>Items:</strong> {trackedOrder.items.reduce((acc, item) => acc + item.quantity, 0)} items</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Admin Login
const AdminLogin = () => {
  const { loginAdmin, isAdmin } = useGlobalContext();
  const navigate = useNavigate();
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');

  if(isAdmin) {
    navigate('/admin/dashboard');
    return null;
  }

  const handleLogin = (e) => {
    e.preventDefault();
    if(loginAdmin(user, pass)) {
      navigate('/admin/dashboard');
    } else {
      alert('Invalid credentials. Use admin/password');
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: 'var(--color-background)' }}>
      <div className="card" style={{ width: '400px', textAlign: 'center' }}>
        <Cake color="var(--color-primary)" size={48} style={{ marginBottom: '20px' }} />
        <h2 style={{ marginBottom: '30px' }}>Admin Login</h2>
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <input className="input-field" placeholder="Username" value={user} onChange={e=>setUser(e.target.value)} required />
          <input className="input-field" type="password" placeholder="Password" value={pass} onChange={e=>setPass(e.target.value)} required />
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Login</button>
        </form>
        <p style={{ marginTop: '20px', fontSize: '0.8rem', color: 'var(--color-text-light)' }}>Hint: admin / password</p>
      </div>
    </div>
  );
};

// Admin Dashboard
const AdminDashboard = () => {
  const { orders, isAdmin } = useGlobalContext();
  const navigate = useNavigate();

  if(!isAdmin) {
    navigate('/admin');
    return null;
  }

  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingCount = orders.filter(o => o.status === 'Pending').length;

  return (
    <div className="admin-layout" style={{ display: 'flex', minHeight: '100vh' }}>
      <div className="admin-sidebar" style={{ width: '250px', background: 'var(--color-surface)', padding: '30px 20px', borderRight: '1px solid #eee' }}>
        <h2 style={{ marginBottom: '40px', color: 'var(--color-secondary)' }}>Admin Portal</h2>
        <div className="admin-nav" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Link to="/admin/dashboard" style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>Dashboard</Link>
          <Link to="/admin/orders" className="nav-item">Order Management</Link>
          <Link to="/" className="nav-item" style={{ marginTop: 'auto' }}>Exit Admin</Link>
        </div>
      </div>
      
      <div className="admin-content" style={{ flex: 1, padding: '40px', background: 'var(--color-background)', overflowY: 'auto' }}>
        <h1 style={{ marginBottom: '30px' }}>Dashboard Overview</h1>
        
        <div className="admin-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '40px' }}>
          <div className="card">
            <h3 style={{ color: 'var(--color-text-light)', fontSize: '1rem' }}>Total Revenue</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--color-success)' }}>${revenue.toFixed(2)}</p>
          </div>
          <div className="card">
            <h3 style={{ color: 'var(--color-text-light)', fontSize: '1rem' }}>Total Orders</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{orders.length}</p>
          </div>
          <div className="card">
            <h3 style={{ color: 'var(--color-text-light)', fontSize: '1rem' }}>Pending Orders</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--color-warning)' }}>{pendingCount}</p>
          </div>
        </div>
        
        {/* Placeholder for Chart */}
        <div className="card" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fafafa' }}>
          <p style={{ color: 'var(--color-text-light)' }}>Sales Chart Visualization</p>
        </div>
      </div>
    </div>
  );
};

// Admin Orders
const AdminOrders = () => {
  const { orders, updateOrderStatus, isAdmin } = useGlobalContext();
  const navigate = useNavigate();

  if(!isAdmin) {
    navigate('/admin');
    return null;
  }

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  return (
    <div className="admin-layout" style={{ display: 'flex', minHeight: '100vh' }}>
      <div className="admin-sidebar" style={{ width: '250px', background: 'var(--color-surface)', padding: '30px 20px', borderRight: '1px solid #eee' }}>
        <h2 style={{ marginBottom: '40px', color: 'var(--color-secondary)' }}>Admin Portal</h2>
        <div className="admin-nav" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Link to="/admin/dashboard" className="nav-item">Dashboard</Link>
          <Link to="/admin/orders" style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>Order Management</Link>
          <Link to="/" className="nav-item" style={{ marginTop: 'auto' }}>Exit Admin</Link>
        </div>
      </div>
      
      <div className="admin-content" style={{ flex: 1, padding: '40px', background: 'var(--color-background)', overflowY: 'auto' }}>
        <h1 style={{ marginBottom: '30px' }}>Order Management</h1>
        
        <div className="card table-responsive" style={{ padding: '0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#fafafa', borderBottom: '2px solid #eee' }}>
                <th style={{ padding: '16px' }}>Order ID</th>
                <th style={{ padding: '16px' }}>Customer</th>
                <th style={{ padding: '16px' }}>Pickup Time</th>
                <th style={{ padding: '16px' }}>Total</th>
                <th style={{ padding: '16px' }}>Status</th>
                <th style={{ padding: '16px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '16px', fontWeight: 'bold' }}>{o.id}</td>
                  <td style={{ padding: '16px' }}>{o.customer.name}</td>
                  <td style={{ padding: '16px' }}>{o.pickupTime}</td>
                  <td style={{ padding: '16px' }}>${o.total.toFixed(2)}</td>
                  <td style={{ padding: '16px' }}>
                    <span className={`badge badge-${o.status.toLowerCase().replace(/ /g, '')}`}>
                      {o.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <select 
                      className="input-field" 
                      style={{ padding: '8px', fontSize: '0.9rem', width: 'auto' }}
                      value={o.status}
                      onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Preparing">Preparing</option>
                      <option value="Ready For Pickup">Ready For Pickup</option>
                      <option value="Collected">Collected</option>
                    </select>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ padding: '30px', textAlign: 'center', color: 'var(--color-text-light)' }}>
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};


// Main App Component
const AppContent = () => {
  const [showAnimation, setShowAnimation] = useState(true);

  if (showAnimation) {
    return <OpeningAnimation onComplete={() => setShowAnimation(false)} />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/confirmation/:id" element={<Confirmation />} />
        <Route path="/tracking" element={<OrderTracking />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
      </Routes>
    </Router>
  );
};

export default function App() {
  return (
    <GlobalProvider>
      <AppContent />
    </GlobalProvider>
  );
}
