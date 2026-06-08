import { useState } from "react";
import Child from "./child";
function Counter(){
    const [count,setCount]=useState(0);
     console.log("Before return:", count);
     const handleClick=()=>{
        setTimeout(()=>{
            console.log(count);
        },3000)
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
            console.log("count2:" +count)
}}>click me to increment</button>
        <button onClick={handleClick}>click me to log after 3 secs</button>
        <Child/>
        </div>
        </>
    )
    
}
export default Counter;


// Initial:

// count = 0

// Click:

// Log After 3 Seconds

// Immediately click:

// Increment
// Increment
// Increment

// Now UI shows:

// 3

// Actual output: 

// 0 - console


// Because:

// Effect created during first render

// and captured:

// count = 0

// forever.

// Classic stale closure bug.