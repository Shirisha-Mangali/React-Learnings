import React, { useState } from "react"

    type props= {
        user: {
            name: string
        };
    };
const Child=({user}: props)=>{
    console.log("child render");
    return (
        <>
          <h2>user.name</h2> 
        </>
    )
}
export default React.memo(Child);