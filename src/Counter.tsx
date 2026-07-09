import { useEffect, useState } from "react";
function Counter(){
    const [count,setCount]=useState(0)
    return (
        <>
        <div className="flex items-center justify-between">
        <button onClick={()=>{
            setCount(prev=>prev+1)}}>count: {count}</button>
        </div>
        
        </>
    )
    
}
export default Counter;

