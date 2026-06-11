import { useState,useEffect } from "react";
function Counter(){
    const [count,setCount]=useState(0);
     useEffect(()=>{
        setInterval(()=>{
            console.log("interval",count);
        },1000);
    },[count])
    return (
        <>
        <div className="flex items-center justify-between">
        <p>Count: {count}</p>
        <button onClick={()=>{
            setCount(prev=>prev+1);
            console.log("count:" +count)
        }}>click me to increment</button>
        </div>
        </>
    )
    
}
export default Counter;


// Visual Timeline
// Click 0
// ↓
// Interval A
// ↓
// prints 0 forever


// Click 1
// ↓
// Interval B
// ↓
// prints 1 forever



// Click 2
// ↓
// Interval C
// ↓
// prints 2 forever



// Click 3
// ↓
// Interval D
// ↓
// prints 3 forever



// After some time:

// 0
// 1
// 2
// 3
// 4
// 5
// 6
// 7
// 8
// 9

// appear repeatedly.

// Not because React is restoring old state.

// Not because state became stale.

// But because: 10 different intervals exist.

// Each interval remembers the value that existed when it was created.