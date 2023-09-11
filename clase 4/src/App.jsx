import './App.css';
import Productos from './components/Productos.jsx';
import listaProductos from './resources/Productos.js';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function App() {

  let index = 0;
  const [carrito, setCarrito] = useState([]);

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

  const agregarAlCarrito = (producto) => {
    const productoExistente = carrito.find((p) => p.title === producto.title);

    if (productoExistente) {
      const nuevoCarrito = carrito.filter((p) => p.title !== producto.title);
      setCarrito(nuevoCarrito);
    } else {
      setCarrito([...carrito, producto]);
    }
  };

  useEffect(() => {
    const storedCarrito = JSON.parse(localStorage.getItem('carrito') || '[]');
    setCarrito(storedCarrito);
  }, []);

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }, [carrito]);


  const productosList = listaProductos.map((v) => (
    <Productos
      key={index++}
      title={v.nombre}
      description={v.descripcion}
      price={v.precio}
      agregarAlCarrito={agregarAlCarrito}
    />
  ));

  return (
    <div className="App">
      <div className="lista">
        <h1>Listado de productos</h1>
        {productosList}
      </div>

      <Link
        to="/carrito"
        style = {linkStyle}
        onClick={() => {
          localStorage.setItem('carrito', JSON.stringify(carrito));
        }
      }
      >Ir al carrito</Link>
    </div>
  );
}

export default App;
