import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cart, loading, removeFromCart, updateCartItem, getCartTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated()) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h2>Debes iniciar sesión para ver tu carrito</h2>
        <Link to="/login" style={{ color: '#667eea', fontSize: '1.1rem' }}>Iniciar Sesión</Link>
      </div>
    );
  }

  if (loading) {
    return <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>Cargando carrito...</div>;
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h2>Tu carrito está vacío</h2>
        <Link to="/products" style={{ color: '#667eea', fontSize: '1.1rem' }}>Ver Productos</Link>
      </div>
    );
  }

  const total = getCartTotal();

  return (
    <div className="container" style={{ padding: '2rem 1rem', minHeight: '70vh' }}>
      <h1 style={{ marginBottom: '2rem' }}>Carrito de Compras</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', maxWidth: '1200px' }}>
        <div>
          {cart.items.map((item) => (
            <div key={item.id} style={{
              display: 'flex',
              gap: '1rem',
              padding: '1.5rem',
              background: 'white',
              borderRadius: '12px',
              marginBottom: '1rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
              {item.product?.images?.[0] && (
                <img
                  src={`http://localhost:5000${item.product.images[0]}`}
                  alt={item.product.name}
                  style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }}
                />
              )}
              <div style={{ flex: 1 }}>
                <h3>{item.product?.name || 'Producto'}</h3>
                <div style={{ margin: '0.5rem 0' }}>
                  {item.product?.discount > 0 ? (
                    <div>
                      <span style={{ color: '#667eea', fontSize: '1.1rem', fontWeight: '600', marginRight: '0.5rem' }}>
                        ${((item.product?.finalPrice || item.product?.price * (1 - (item.product?.discount || 0) / 100)) * item.quantity).toFixed(2)}
                      </span>
                      <span style={{ color: '#999', textDecoration: 'line-through', fontSize: '0.9rem', marginRight: '0.5rem' }}>
                        ${(item.product?.price * item.quantity).toFixed(2)}
                      </span>
                      <span style={{ background: '#ef4444', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '600' }}>
                        -{item.product?.discount}%
                      </span>
                    </div>
                  ) : (
                    <p style={{ color: '#666' }}>${(item.product?.price * item.quantity).toFixed(2)}</p>
                  )}
                </div>
                {item.size && <p style={{ fontSize: '0.9rem', color: '#888' }}>Talla: {item.size}</p>}
                {item.color && <p style={{ fontSize: '0.9rem', color: '#888' }}>Color: {item.color}</p>}

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', alignItems: 'center' }}>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateCartItem(item.id, parseInt(e.target.value))}
                    style={{ width: '80px', padding: '0.5rem', borderRadius: '6px', border: '1px solid #ddd' }}
                  />
                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      padding: '0.5rem 1rem',
                      background: '#ef4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
              <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
                {item.product?.discount > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <span style={{ color: '#667eea' }}>
                      ${((item.product?.finalPrice || item.product?.price * (1 - (item.product?.discount || 0) / 100)) * item.quantity).toFixed(2)}
                    </span>
                    <span style={{ color: '#999', textDecoration: 'line-through', fontSize: '0.9rem', fontWeight: 'normal' }}>
                      ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ) : (
                  <span>${((item.product?.price || 0) * item.quantity).toFixed(2)}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          height: 'fit-content'
        }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Resumen</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 'bold' }}>
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            style={{
              width: '100%',
              padding: '1rem',
              marginTop: '1.5rem',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Proceder al Pago
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
