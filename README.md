# Product Dashboard Manager 

A dynamic product dashboard built with React that allows users to view, filter, and manage products in an e-commerce platform.

![Product Dashboard Screenshot](./productdashboard.png)

## Features

- **Product Display** - View all products with name, price, and stock status
- **Dynamic Filtering** - Filter products by availability (All, In Stock, Out of Stock)
- **Conditional Styling** - Out-of-stock products display with distinct styling
- **Delete Products** - Remove products from the dashboard
- **Responsive Design** - Works seamlessly on all screen sizes
- **Real-time Updates** - Product list updates instantly when filtered or deleted

## Technologies Used

- **React 18** - UI framework with hooks (useState)
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with hover effects
- **Vitest** - Testing framework
- **React Testing Library** - Component testing
- **JSON Server** - Mock REST API for product data

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## Setup Instructions

### 1. Clone the repository
```bash
git clone <https://github.com/Shobinn24/product-dashboard.git>
cd lab-product-dashboard-vite
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the JSON Server (Terminal 1)
```bash
npm run server
```

This starts the mock API server on `http://localhost:4000`

### 4. Start the development server (Terminal 2)
```bash
npm run dev
```

This starts the Vite dev server on `http://localhost:5173`

### 5. Open in browser

Navigate to `http://localhost:5173`

## Running Tests
```bash
npm test
```

All tests should pass:
- ✓ Renders product dashboard title
- ✓ Displays all products initially
- ✓ Applies conditional styling for out-of-stock products
- ✓ Removes product from dashboard when "Remove" button is clicked

## Project Structure
```
lab-product-dashboard-vite/
├── src/
│   ├── components/
│   │   ├── ProductList.jsx       # Lists all products
│   │   ├── ProductCard.jsx       # Individual product card
│   ├── styles/
│   │   └── ProductCard.css       # Product card styling
│   ├── __tests__/
│   │   └── indexTest.test.jsx    # Component tests
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # App styling
│   └── main.jsx                  # App entry point
├── db.json                       # Mock product data
├── package.json
└── README.md
```

## Component Architecture

### Component Tree
```
App (Parent - manages state)
├── Filter Buttons (inline)
└── ProductList (Child - receives products array)
    └── ProductCard (Child - receives individual product)
```

### Data Flow
- **Parent → Child (Props):** App passes filtered products array to ProductList, which passes individual products to ProductCard
- **Child → Parent (Callbacks):** ProductCard calls onDelete function to update App's state
- **State Management:** All product data and filter state managed in App component

## Key Concepts Demonstrated

### 1. State Management
```javascript
const [products, setProducts] = useState(initialProducts);
const [filter, setFilter] = useState('all');
```

### 2. Array Filtering
```javascript
const filteredProducts = products.filter(product => {
  if (filter === 'all') return true;
  if (filter === 'inStock') return product.inStock === true;
  if (filter === 'outOfStock') return product.inStock === false;
  return true;
});
```

### 3. Conditional Rendering & Styling
```javascript
<div className={product.inStock ? 'card' : 'card outOfStockClass'}>
```

### 4. Props Usage
- ProductList receives `products` array and `onDelete` function
- ProductCard receives individual `product` object and `onDelete` callback

### 5. Event Handling
```javascript
const deleteProduct = (id) => {
  setProducts(products.filter(product => product.id !== id));
};
```

## Features Breakdown

### Filter Functionality
- Click "All Products" to view all items
- Click "In Stock" to show only available products
- Click "Out of Stock" to show only unavailable products
- Active filter button highlights with color

### Conditional Styling
- In-stock products: White background, green status text
- Out-of-stock products: Pink background, red status text, reduced opacity
- Hover effects on all product cards

### Delete Feature (Bonus)
- Each product has a "Remove Product" button
- Clicking removes the product from the dashboard
- State updates immediately without page reload

## Responsive Design

The dashboard is fully responsive:
- **Desktop** - Multi-column grid layout
- **Mobile** - Single column with adjusted padding

## Testing

Tests verify:
1. **Title Rendering** - Dashboard title displays correctly
2. **Product Display** - All products render on initial load
3. **Conditional Styling** - Out-of-stock products have correct CSS class
4. **Delete Functionality** - Products can be removed from the dashboard

## Future Enhancements

- Add product editing functionality
- Implement search by product name
- Add sorting (by price, name, etc.)
- Persist deleted products to backend
- Add product images
- Create "Add New Product" form
- Implement pagination for large product lists

## Author

Shobinn Clark
- GitHub: [@shobinn24](https://github.com/shobinn24)

## License

This project is part of the Flatiron School Full-Stack Software Engineering curriculum.

## Acknowledgments

- Built as part of Full-Stack Software Engineering bootcamp at Flatiron School
- React documentation: https://react.dev
- Vite documentation: https://vitejs.dev
- Testing Library: https://testing-library.com