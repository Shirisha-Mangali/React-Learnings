import { useState ,useEffect} from "react";

function Counter(){
    const [count,setCount]=useState(0);
    useEffect (() => {
       console.log(count);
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