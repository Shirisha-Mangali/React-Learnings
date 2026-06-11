import { useState,useEffect } from "react";
function Counter(){
    const [count,setCount]=useState(0);
    const [c,setC]=useState(100);
     useEffect(()=>{
        console.log("without dependency arr", count)
     })
     useEffect(()=>{
        console.log("with dependency arr ",count);
    },[count])
    useEffect(()=>{
        console.log("with empty dependency arr",count);
    },[]);
    return (
        <>
        <div className="flex items-center justify-between">
        <button onClick={()=>{
            setCount(prev=>prev+1);
            console.log("count:" +count)
        }}>count:{count}</button>
        <button onClick={()=>{
            setC(prev=>prev+1);
            console.log("c:" +c)
        }}>c: {c}</button>
        </div>
        </>
    )
    
}
export default Counter;

