import React from 'react';
import redDressImg from '../images/red.jpg';
import blueJeans from '../images/bluejeans.jpg';
import blackJacket from '../images/blackjacket.jpg'

const productsList = [
  { id: 1, name: 'Red Dress', price: 50, image: redDressImg },
  { id: 2, name: 'Blue Jeans', price: 40, image: blueJeans },
  { id: 3, name: 'Black Jacket', price: 80, image: blackJacket },
];

function Products() {
  return (
    <div className="page products">
      <h1>Products</h1>
      <div className="products-grid">
        {productsList.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
