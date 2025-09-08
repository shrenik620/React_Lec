import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter,setCounter] = useState(19)
  let [Error,setError]=useState("")
  
  // let Counter=15

  const addValue=()=>{
    if(counter>=20){
      setError(" warning: value is more than Expected")
    }else{
 counter = counter+1
    setCounter(counter )
    setError("")
      console.log("clicked",counter); 
    }
   
  }

  const removeValue=() => {
    if(counter<0){
      setError("Warning : value cant be negative")
    } else{
 counter=counter-1
    setCounter(counter)
     setError("")
    console.log("clicked",counter);
    
    }
   
  }
   
  return (
    <>
      <h1>Chai aur Shrenikkk</h1>
      <h2>Counter value: {counter}</h2>

      <button onClick={addValue}>Add value</button><br></br>
      <button onClick={removeValue}>Remove Value</button>

      <p>{Error}</p>
     
    </>
  )
}

export default App
