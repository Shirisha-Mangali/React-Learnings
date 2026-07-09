import { useEffect, useState, useRef } from "react";

function App() {
  const fileRef=useRef<HTMLInputElement>(null);

  return (
    <>
      <input ref={fileRef} type="file"/>
      <button onClick={()=>{
        console.log(fileRef.current?.files)
      }}>printFile</button>
    </>
  );
}
export default App