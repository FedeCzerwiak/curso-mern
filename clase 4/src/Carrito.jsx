import React from 'react';
import Productos from './components/Productos';
import ProductoCarrito from './components/ProductoCarrito';
import { Link } from 'react-router-dom';
import "./components/ProductoCarrito.css";

function Carrito() {
  const [carrito, setCarrito] = React.useState([]);

  const linkStyle = {
    color: 'blue',
    textDecoration: 'none',
    fontSize: '24px',
    padding: '10px',
    border: '1px solid gray',
    borderRadius: '5px',
    position: 'absolute',
    top: '10px',
    right: '10px',
  };

  React.useEffect(() => {
    const storedCarrito = JSON.parse(localStorage.getItem('carrito') || '[]');
    setCarrito(storedCarrito);
  }, []);

  console.log('carrito:', carrito);
  const listaCarrito = carrito.map((producto, index) => (
    <ProductoCarrito
      key={index}
      title={producto.title}
      description={producto.description}
      price={producto.price}
    />
    
  ))

  return (
    <div className="Carrito">
      <h1>Listado de productos del carrito</h1>
      <div className="CarritoLista">
      {listaCarrito}
      </div>
      <Link
        to="/"
        style={linkStyle}
        onClick={() => {
          localStorage.setItem('carrito', JSON.stringify(carrito));
        }}
      >
        Volver
      </Link>
    </div>
  );
}

export default Carrito;
