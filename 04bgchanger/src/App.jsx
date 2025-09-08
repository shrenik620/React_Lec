import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const[color, setColor] = useState("white")

  return(
    <div className="w-[100vw] h-[100vh] duration-300"
    style={{backgroundColor:color}}>
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 text-black'>
          
          <button onClick={()=>setColor("red")} className='outline-none px-4 py-2 rounded-full shadow-2xl'
          style={{backgroundColor:"red"}}>Red</button>

          <button onClick={()=>setColor("green")} className='outline-none px-4 py-2 rounded-full shadow-2xl'
          style={{backgroundColor:"green"}}>Green</button>

          <button onClick={()=>setColor("pink")} className='outline-none px-4 py-2 rounded-full shadow-2xl'
          style={{backgroundColor:"pink"}}>Pink</button>

          <button onClick={()=>setColor("black")}  className='outline-none px-4 py-2 rounded-full shadow-2xl text-white'
          style={{backgroundColor:"black"}}>Black</button>
          
           <button onClick={()=>setColor("yellow")}  className='outline-none px-4 py-2 rounded-full shadow-2xl text-black'
          style={{backgroundColor:"yellow"}}>Yellow</button>
           
        </div>
      </div>
    </div> )
}

export default App
