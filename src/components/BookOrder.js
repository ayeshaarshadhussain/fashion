import React, { useState } from 'react';

function BookOrder() {
  const [formData, setFormData] = useState({ name: '', email: '', product: '', quantity: 1 });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Order placed for ${formData.quantity} ${formData.product}(s) by ${formData.name}`);
    setFormData({ name: '', email: '', product: '', quantity: 1 });
  };

  return (
    <div className="page book-order">
      <h1>Book an Order</h1>
      <form onSubmit={handleSubmit} className="order-form">
        <label>Name:</label>
        <input name="name" value={formData.name} onChange={handleChange} required />
        <label>Email:</label>
        <input name="email" type="email" value={formData.email} onChange={handleChange} required />
        <label>Product:</label>
        <input name="product" value={formData.product} onChange={handleChange} required />
        <label>Quantity:</label>
        <input name="quantity" type="number" min="1" value={formData.quantity} onChange={handleChange} required />
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default BookOrder;
