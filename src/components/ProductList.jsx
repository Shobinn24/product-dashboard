import ProductCard from './ProductCard';
import PropTypes from 'prop-types';

const ProductList = ({ products, onDelete }) => {
  // Check if product list is empty
  if (!products || products.length === 0) {
    return <p>No products available.</p>;
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
      {/* Iterate over products and render ProductCard for each */}
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onDelete={onDelete}
        />
        
      ))}
    </div>
  );
};

ProductList.propTypes = {
  products: PropTypes.array.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ProductList;