import { useState } from "react";
import Child from "./child";
function Counter(){
    const [count,setCount]=useState(0);
     console.log("Before return:", count);
     const handleClick=()=>{
        setTimeout(()=>{
            console.log(count);
        },3000);
     }
    return (
        <>
        <div className="flex items-center justify-between">
        <p>Count: {count}</p>
        <button onClick={()=>{
           // setCount(count + 1);
           // console.log("count1:" +count)
           // setCount(count + 1);
           // console.log("count1:" +count)
            setCount(prev=>prev+1);
            console.log("count1:" +count)
            setCount(prev=>prev+1);
            console.log("count2:" +count)
}}>click me to increment</button>

            <button onClick={handleClick}>click me to log after 3 secs</button>
        <Child/>
        </div>
        </>
    )
    
}
export default Counter;

// User Click
//     ↓
// Event Handler Starts
//     ↓
// setState()
// setState()
// setState()
//     ↓
// Updates Added To Queue
//     ↓
// Event Handler Finishes
//     ↓
// React Processes Queue
//     ↓
// Render Phase
//     ↓
// Commit Phase