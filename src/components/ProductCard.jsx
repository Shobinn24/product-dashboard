import '../styles/ProductCard.css'; 
import PropTypes from 'prop-types';

const ProductCard = ({ product, onDelete }) => {
  return (
    <div className={product.inStock ? 'card' : 'card outOfStockClass'}>
      <h3>{product.name}</h3>
      <p><strong>Price:</strong> {product.price}</p>
      <p>
        <strong>Status:</strong>{' '}
        {product.inStock ? (
          <span style={{ color: 'green' }}>In Stock</span>
        ) : (
          <span style={{ color: 'red' }}>Out of Stock</span>
        )}
      </p>
      <button 
        onClick={() => onDelete(product.id)}
        style={{
          backgroundColor: '#e74c3c',
          color: 'white',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '0.9rem',
          marginTop: '10px',
          width: '100%'
        }}
      >
        Remove Product
      </button>
    </div>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.string.isRequired,
    inStock: PropTypes.bool.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ProductCard;