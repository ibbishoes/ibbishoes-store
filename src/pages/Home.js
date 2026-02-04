import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GetData } from '../utils/api';
import ProductCard from '../components/common/ProductCard';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      const data = await GetData('/products?featured=true');
      setFeaturedProducts(data.products || []);
    } catch (error) {
      console.error('Error cargando productos destacados:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Bienvenido a Nuestra Tienda</h1>
            <p className="hero-subtitle">
              Encuentra los mejores productos al mejor precio
            </p>
            <Link to="/products" className="btn btn-primary btn-lg">
              Ver Todos los Productos
            </Link>
          </div>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">Productos Destacados</h2>

          {loading ? (
            <div className="loading">Cargando productos...</div>
          ) : featuredProducts.length === 0 ? (
            <p className="text-center">No hay productos destacados</p>
          ) : (
            <div className="grid grid-4">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="grid grid-3">
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 18.5C18.83 18.5 19.5 17.83 19.5 17C19.5 16.17 18.83 15.5 18 15.5C17.17 15.5 16.5 16.17 16.5 17C16.5 17.83 17.17 18.5 18 18.5ZM7 15.5C5.89 15.5 5.01 16.39 5.01 17.5C5.01 18.61 5.89 19.5 7 19.5C8.11 19.5 9 18.61 9 17.5C9 16.39 8.11 15.5 7 15.5ZM16 6V4H14V6H11L10.56 4.78C10.4 4.32 9.96 4 9.46 4H2V6H9.05L9.49 7.22L11 12V14H4.11L2.81 9.17C2.67 8.68 2.24 8.34 1.74 8.34H1V10.34H1.31L3.62 18.26C3.77 18.77 4.22 19.14 4.74 19.14H18.74C19.26 19.14 19.71 18.77 19.86 18.26L22.17 10.34H22.48V8.34H22.22C21.72 8.34 21.29 8.68 21.15 9.17L19.85 14H13V12L14.51 7.22L14.95 6H16Z" fill="currentColor"/>
                </svg>
              </div>
              <h3>Envío Gratis</h3>
              <p>En compras mayores a $50</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 4H4C2.89 4 2.01 4.89 2.01 6L2 18C2 19.11 2.89 20 4 20H20C21.11 20 22 19.11 22 18V6C22 4.89 21.11 4 20 4ZM20 18H4V12H20V18ZM20 8H4V6H20V8Z" fill="currentColor"/>
                </svg>
              </div>
              <h3>Pago Seguro</h3>
              <p>Múltiples métodos de pago</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 6V9L16 5L12 1V4C7.58 4 4 7.58 4 12C4 13.57 4.46 15.03 5.24 16.26L6.7 14.8C6.25 13.97 6 13.01 6 12C6 8.69 8.69 6 12 6ZM18.76 7.74L17.3 9.2C17.74 10.04 18 11 18 12C18 15.31 15.31 18 12 18V15L8 19L12 23V20C16.42 20 20 16.42 20 12C20 10.43 19.54 8.97 18.76 7.74Z" fill="currentColor"/>
                </svg>
              </div>
              <h3>Devoluciones</h3>
              <p>30 días de garantía</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
