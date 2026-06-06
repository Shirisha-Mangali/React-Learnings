import { useState } from "react";
import Child from "./child";
function Counter(){
    const [count,setCount]=useState(0);
    console.log("render");
    console.log(count);
    return (
        <>
        <div className="flex items-center justify-between">
        <p>Count: {count}</p>
        <button onClick={()=>{
            setCount(count+1)
            console.log(count);}}>click me to increment</button>
        <Child/>
        </div>
        </>
    )
    
}
export default Counter;