import './App.css';
import ProductoCard from './components/ProductoCard';
import listaProductos from './resources/Productos';

console.log(listaProductos)

const App = () => {
  return (
    <div className="App">
      <header className="App-header">
        <h1>LISTADO DE PRODUCTOS</h1>
      </header>
      <div className="container">
            {listaProductos.map((producto) => (
              <ProductoCard producto={producto}/>
            ))}
      </div>
    </div>
  );
}

export default App;
