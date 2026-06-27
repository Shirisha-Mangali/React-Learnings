
import './App.css'
import Counter from './counter'
import {useState} from 'react'
function App() {  
  const [show,setShow]=useState(true);

  return (
    <>
    <button onClick={()=>setShow(!show)}>toggle</button>
      {show && <Counter/> }
    </>
  )
}

export default App
