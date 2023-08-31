import './App.css';
import{useState, useEffect} from 'react';

/*const Person = (props) => {
  return (
    <>
      <h1>Name: {props.name}</h1>
      <h2>Last Name: {props.lastName}</h2>
      <h3>Age: {props.age}</h3>
    </>
  );
}
*/

const App = () => {
  /*const name = null;
  const isNameShowing = false;
  return (
    <div className="App">
      <Person name = 'John' lastName  = 'Locke' age = {20*2}/>
      <h1>Hello {isNameShowing ? name : 'someone'}!</h1>
      {name ? (
        <>
          <h1>{name}</h1>
        </>
      ) : (
        <>
          <h1>test</h1>
          <h2>no name</h2>
        </>
      )}
    </div>
    
  );*/

  const [counter, setCounter] = useState(0);

  useEffect(() => {
    //prohibeted counter = 100;
    setCounter(100);
  }, []);

  return (
    <div className="App">
      <button onClick={()=>setCounter((prevCount) => (prevCount - 1))}>-</button>
      <h1>{counter}</h1>
      <button onClick={()=>setCounter((prevCount) => (prevCount + 1))}>+</button>
    </div>
  );
}

export default App;
