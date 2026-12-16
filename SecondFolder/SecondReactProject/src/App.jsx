
import { useState } from 'react';
import './App.css';

function App() {

  const [value, setCounter] = useState(0);
  const [message, setMessage] = useState('');

  const addValue = () => {

    if (value < 20) {
      setCounter(value + 1);
      setMessage('');
    } 
    else {
      setMessage("Please don't exceed 20");
    }

  };

  const removeValue = () => {

    if (value > 0) {
      setCounter(value - 1);
      setMessage('');
    } 
    else {
      setMessage("Please don't go below 0");
    }

  };

  return (
    <>
      <h1>Hello World</h1>

      <h2>Counter Value: {value}</h2>

      <button onClick={addValue}>
        Add Value
      </button>

      <br />

      <button onClick={removeValue}>
        Remove Value
      </button>

      <p>{message}</p>
    </>
  );
}

export default App;
