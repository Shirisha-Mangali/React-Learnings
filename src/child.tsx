import React, { useState } from "react"
const Child=()=>{
    const [count,setCount]=useState(0)
    return (
        <>
          <button onClick={()=>{setCount(prev=>prev+1)}}>child : {count} </button> 
        </>
    )
}
export default Child