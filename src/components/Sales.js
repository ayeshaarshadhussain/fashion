import React from 'react';
import yelloSkirt from '../images/yellowskirt.jpg';
import greenTshirt from '../images/greenshirt.jpg';

const saleProducts = [
  { id: 1, name: 'Yellow Skirt', originalPrice: 60, salePrice: 30, image: yelloSkirt},
  { id: 2, name: 'Green T-shirt', originalPrice: 25, salePrice: 12.5, image: greenTshirt},
];

function Sale() {
  return (
    <div className="page sale">
      <h1>50% Off Sale</h1>
      <div className="products-grid">
        {saleProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>
              <span className="original-price">${product.originalPrice}</span>{' '}
              <span className="sale-price">${product.salePrice}</span>
            </p>
            <button>Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sale;
