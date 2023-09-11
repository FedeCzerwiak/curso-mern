import { useState } from 'react';
import './Productos.css';

function Productos({ title, description, price, agregarAlCarrito }) {

    const [agregar, setCarrito] = useState(false)
    const handleClick = () => {
        setCarrito(!agregar)
        agregarAlCarrito({ title, description, price });
    }


    return (<div className="Productos">
        <h2>{title}</h2>
        <p>{description}</p>
        <p>${price}</p>

        <button onClick={handleClick}>{agregar ? "Eliminar del carrito" : "Agregar al carrito"}</button>
        {agregar && <p>Agregado al carrito</p>}
        
    </div>
    );

}

export default Productos;
