import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { GetData } from '../utils/api';
import ProductCard from '../components/common/ProductCard';
import './Products.css';

const Products = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    // Leer parámetros de la URL
    const search = searchParams.get('search') || '';
    const categoryId = searchParams.get('categoryId') || '';
    const featured = searchParams.get('featured') || '';

    setSearchQuery(search);

    // Si hay búsqueda, limpiar la categoría seleccionada
    if (search) {
      setSelectedCategory('');
    } else if (categoryId) {
      // Si viene categoryId de la URL, establecer la categoría
      setSelectedCategory(categoryId);
    } else if (featured) {
      // Si viene featured, limpiar categoría para mostrar productos destacados
      setSelectedCategory('');
    }
  }, [searchParams]);

  useEffect(() => {
    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, searchQuery]);

  const loadData = async () => {
    try {
      const data = await GetData('/categories');
      setCategories(data.categories || []);
    } catch (error) {
      console.error('Error cargando categorías:', error);
    }
  };

  const loadProducts = async () => {
    try {
      setLoading(true);

      // Construir parámetros de búsqueda
      const params = new URLSearchParams();

      if (searchQuery) {
        params.append('search', searchQuery);
      }

      if (selectedCategory && !searchQuery) {
        params.append('categoryId', selectedCategory);
      }

      // Agregar parámetro featured si está en la URL
      const featured = searchParams.get('featured');
      if (featured && !searchQuery && !selectedCategory) {
        params.append('featured', featured);
      }

      const endpoint = `/products${params.toString() ? `?${params.toString()}` : ''}`;
      const data = await GetData(endpoint);
      setProducts(data.products || []);
    } catch (error) {
      console.error('Error cargando productos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (categoryId) => {
    // Limpiar parámetros de búsqueda de la URL
    navigate('/products');
    setSelectedCategory(categoryId);
    setSearchQuery('');
  };

  return (
    <div className="products-page">
      <div className="container">
        <h1 className="page-title">
          {searchQuery ? `Resultados de búsqueda: "${searchQuery}"` :
           searchParams.get('featured') ? 'Ofertas Especiales' :
           selectedCategory ? categories.find(c => c.id === selectedCategory)?.name || 'Productos' :
           'Todos los Productos'}
        </h1>

        {/* Filtros */}
        <div className="filters">
          <button
            className={`filter-btn ${selectedCategory === '' && !searchQuery ? 'active' : ''}`}
            onClick={() => handleCategoryChange('')}
          >
            Todos
          </button>
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => handleCategoryChange(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Productos */}
        {loading ? (
          <div className="loading">Cargando productos...</div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <p>No se encontraron productos</p>
          </div>
        ) : (
          <div className="grid grid-4">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
