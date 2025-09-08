import { useState, useCallback , useEffect,useRef} from 'react'


function App() {
const[length, setLength] = useState(8)
const[numberAllowed,setNumberAllowed] = useState(false);
const [charAllowed,setCharAllowed] = useState(false)
const[password,setPassword]=useState("")

//useref hook
const passwordref = useRef(null)

const passGenerator = useCallback(()=>{
let pass=""
let str="ABCDEFGHIJKLMNOPQRTSTUVWXYZabcdefghijklmnopqrstuvwxyz"
  if(numberAllowed) str+="0123456789"
  if(charAllowed) str+="!@#$%^&*()_+|~"

  for (let i = 1; i <= length; i++) {
    let char = Math.floor(Math.random()*str.length + 1)
    pass += str.charAt(char)
    
  }
setPassword(pass)


},[length,numberAllowed,charAllowed,setPassword])

const copyToClipBoard= useCallback(()=>{
  passwordref.current?.select()
  passwordref.current?.setSelectionRange(0,51);
  window.navigator.clipboard.writeText(password)
},[password])

useEffect(()=>{
  passGenerator()
},[length,numberAllowed,charAllowed,passGenerator])

  return (
    <>
     <div className=' w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-10 my-8 text-shadow-cyan-300 text-bold bg-gradient-to-r from-cyan-200 via-green-200 to-purple-200 text-gray-900 p-6 rounded-lg shadow-lg bg-opacity-80 backdrop-blur-sm"'>
      <h1 className='text-3xl text-center text-black mb-4 my-1'>Password generator</h1>
      <div className='flex px-4 py-2 gap-2'>
        <input 
        type='text'
        value={password}
        className='border border-black text-black w-80 px-4 placeholder:text-left py-2 bg-amber-50'
        placeholder='Password_here'
        readOnly
        ref={passwordref}
        />
        <br />
<button
onClick={copyToClipBoard}
 className='hover:bg-blue-700 bg-blue-500 text-white  p-2 rounded-2xl'><span class="material-symbols-outlined">
content_copy
</span></button>

      </div>
<div className='flex text-sm gap-x-2'>
<div className='flex items-center gap-x-1' >
  <input
   type="range"
    min={5}
    max={50}
    value={length}
    className='cursor-cell'
    onChange={(e)=>{setLength(e.target.value)}}
   />
   <label htmlFor="">Length:{length}</label>
</div>
<div className='flex items-center gap-1'>
  <input 
  type="checkbox"
  defaultChecked={numberAllowed}
  id='numberInput'
  onChange={()=>{
    setNumberAllowed((prev)=>!prev);
  }}
  />
  <label htmlFor="NumberInput">Numbers </label>
</div>
<div className='flex items-center gap-x-1'>
  <input 
  type="checkbox"
  defaultChecked={charAllowed}
  id='numberInput'
  onChange={()=>{
    setCharAllowed((prev)=>!prev);
  }}
  />
  <label htmlFor="CharacterInput">Characters </label>
</div>

</div>

      </div> 
 
    </>
  )
}
//  bg-[url("/bg.jpg")] 

export default App
