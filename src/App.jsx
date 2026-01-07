import { useState } from 'react';
import ProductList from './components/ProductList';

// Initial product data )
const initialProducts = [
  { id: 1, name: 'Laptop', price: '$999', inStock: true },
  { id: 2, name: 'Phone', price: '$699', inStock: false },
  { id: 3, name: 'Tablet', price: '$499', inStock: true },
];

const App = () => {
  const [products, setProducts] = useState(initialProducts);
  const [filter, setFilter] = useState('all');

  const filteredProducts = products.filter(product => {
    if (filter === 'all') return true;
    if (filter === 'inStock') return product.inStock === true;
    if (filter === 'outOfStock') return product.inStock === false;
    return true;
  });

  // Function to delete a product
  const deleteProduct = (id) => {
    setProducts(products.filter(product => product.id !== id));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Product Dashboard</h1>
      
      <div style={{ 
        marginBottom: '20px', 
        display: 'flex', 
        gap: '10px' 
      }}>
        <button 
          onClick={() => setFilter('all')}
          style={{
            padding: '10px 20px',
            backgroundColor: filter === 'all' ? '#3498db' : '#ecf0f1',
            color: filter === 'all' ? 'white' : '#2c3e50',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          All Products
        </button>
        <button 
          onClick={() => setFilter('inStock')}
          style={{
            padding: '10px 20px',
            backgroundColor: filter === 'inStock' ? '#27ae60' : '#ecf0f1',
            color: filter === 'inStock' ? 'white' : '#2c3e50',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          In Stock
        </button>
        <button 
          onClick={() => setFilter('outOfStock')}
          style={{
            padding: '10px 20px',
            backgroundColor: filter === 'outOfStock' ? '#e74c3c' : '#ecf0f1',
            color: filter === 'outOfStock' ? 'white' : '#2c3e50',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Out of Stock
        </button>
      </div>

      <ProductList products={filteredProducts} onDelete={deleteProduct} />
    </div>
  );
};

export default App;