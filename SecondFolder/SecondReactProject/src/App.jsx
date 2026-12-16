
import './App.css'

function App() {

 

  let Value = 0;

  const addValue = () =>{
    Value++;
    console.log(Value);
  }
  
  const removeValue = () =>{
    Value--;
    console.log(Value);
  }

  return (
    <>
    <h1>Hello world</h1>
    <h2>Counter Value: { Value }</h2>

    <button onClick={addValue}>Add Value</button>
    <br />
    <button onClick={removeValue}>Remove Value</button>
    </>
  )
}

export default App
