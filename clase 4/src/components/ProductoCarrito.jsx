import React from 'react';
import "./ProductoCarrito.css";

function ProductoCarrito({ title, description, price }) {
  return (
    <div className="ProductoCarrito">
      <h1>{title}</h1>
      <p>{description}</p>
      <p>${price}</p>
    </div>
  );
}

export default ProductoCarrito;
