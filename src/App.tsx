
import './App.css'
import Child from './child';
import Parent from './Parent';
import {useState} from 'react'
function App() {  
  const [isParent,setParent]=useState(false);

  return (
    <>
    <button onClick={()=>setParent(!isParent)}>toggle</button>
      {isParent ? <Parent/>:<Child/> }
    </>
  )
}

export default App
