import { useEffect, useState } from "react";
function Parent(){
    const [count,setCount]=useState(0)
    return (
        <>
        <div className="flex items-center justify-between">
        <button onClick={()=>{
            setCount(prev=>prev+1)}}>Parent: {count}</button>
        </div>
        
        </>
    )
    
}
export default Parent;

