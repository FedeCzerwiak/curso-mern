import React from 'react';
import './ProductoCard.css'

const ProductoCard = ({producto}) => {
    return(
        <div className="producto">
            <h1>{producto.nombre}</h1>
            <span>{producto.descripcion}</span>
            <h3>{producto.precio}</h3>
        </div>
    );
}

export default ProductoCard;