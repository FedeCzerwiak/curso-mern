import './App.css';

const Person = () => {
  return (
    <>
      <h1>Name: John</h1>
      <h2>Last Name: Locke</h2>
      <h3>Age: 40</h3>
    </>
  );
}

const App = () => {
  const name = null;
  const isNameShowing = false;
  return (
    <div className="App">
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
  );
}

export default App;
