import React from "react"
const Child=React.memo(()=>{
    console.log("child render")
    return (
        <>
            <p>Child</p>       
            <input type="text" placeholder="enter text"></input> 
        </>
    )
})
export default Child