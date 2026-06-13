import { useState ,useEffect, useRef} from "react";

function Counter() {
  const ref = useRef(0);
  const inputRef =useRef<HTMLInputElement>(null);
  console.log(inputRef);//null
  console.log(
    "Render",
    ref.current
  ); //null 
  useEffect(()=>{
    console.log("Effect",inputRef.current)
  },[]);

  return (
    <>
    <input ref={inputRef} />
    <button
      onClick={() => {
        ref.current++;

      }}
    >
      Click
    </button>
    </>
  );
}
export default Counter


// Render Phase
// ref.current = null (initially)

// Commit Phase
// React assigns DOM node

// Effect Phase
// Safe to use DOM node