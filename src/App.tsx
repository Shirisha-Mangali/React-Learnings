import { useEffect, useState, useRef } from "react";
import Child from "./child";
function App() {
  const [count,setCount]=useState(0);

  return (
    <>
      <button onClick={()=>{
        setCount(prev=>prev+1)
      }}>Count: {count}</button>
      <Child user={{name: "Shirisha"}}></Child>
    </>
  );
}
export default App




// First Render

// App executes:

// <Child user={{ name: "Shirisha" }} />

// Question:

// When is this object created?

// { name: "Shirisha" }

// Answer:

// During the render of App().

// Suppose it gets memory address:

// Address A

// Memory:

// user
//  │
//  ▼
// Address A
// {
//   name: "Shirisha"
// }

// React passes this object to Child.

// Child renders.

// Click the Button
// setCount(c => c + 1)

// React re-renders App.

// Now App() executes again.

// It reaches:

// <Child user={{ name: "Shirisha" }} />

// Question:

// Does React reuse the old object?

// No.

// JavaScript creates a new object every time this line executes.

// Now memory looks like:

// Address B
// {
//   name: "Shirisha"
// }

// Notice:

// Address A ≠ Address B

// Although the contents are identical.

// Now React.memo Runs

// Internally, React compares the props.

// Old props:

// user -> Address A

// New props:

// user -> Address B

// Comparison:

// Object.is(AddressA, AddressB)

// Result:

// false

// React concludes:

// "Props changed."

// So it renders Child again.

// Console:

// Child Render



// Whenever you write:

// {}

// inside JSX:

// <Child user={{ name: "Shirisha" }} />

// a new object is created on every render.

// Similarly:

// <Child users={[]} />

// creates a new array every render.

// And:

// <Child onClick={() => {}} />

// creates a new function every render.

// All three create new references, causing React.memo to think the props changed.