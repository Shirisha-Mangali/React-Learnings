import { useState ,useEffect} from "react";

function Counter(){
    const [count,setCount]=useState(0);
    useEffect (() => {
       console.log("effect",count);
       return()=>{
        console.log("cleanup",count);
       }
     },[count]);
     return (
    <button onClick={()=>{setCount(count=>count+1)
        console.log(count)}
    }>
      Click : {count}
    </button>
  );
}
export default Counter


// Final console:

// Effect 0
// Cleanup 0
// Effect 1


// Why Cleanup Prints 0 Instead of 1

// This is where stale closures show up again.

// The cleanup belongs to the effect created during:

// Render #1
// count = 0

// So its closure contains:

// count = 0

// forever.

// When React later calls that cleanup, it prints:

// Cleanup 0

// not

// Cleanup 1
// Visual Timeline
// Render #1
// count = 0
//       ↓
// Effect #1 created
//       ↓
// Commit
//       ↓
// Effect 0

// User clicks.

// Render #2
// count = 1
//       ↓
// Effect #2 created

// Before Effect #2 runs:

// Cleanup Effect #1

// prints:

// Cleanup 0

// Then:

// Effect 1

// runs.

// Senior Developer Mental Model

// Every effect has two parts:

// Setup
// Cleanup

// React guarantees:

// Old Cleanup
//       ↓
// New Setup

// whenever dependencies change.

// Think:

// Effect(count=0)
//         ↓
// count changes
//         ↓
// Cleanup(count=0)
//         ↓
// Effect(count=1)

