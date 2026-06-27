import { useEffect, useState } from "react";
function Counter(){
    const [count,setCount]=useState(0)
    const [show,setShow]=useState(true)    
    return (
        <>
        <div className="flex items-center justify-between">
        <button onClick={()=>{
            setCount(prev=>prev+1)}}>+ {count}</button>
        </div>
        
        </>
    )
    
}
export default Counter;