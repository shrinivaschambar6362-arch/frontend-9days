import React from 'react'
import { useState } from 'react'

const Ternary = () => {
    const[isLoggedln,setlsLoggedln]=useState(false);
  return (
    <div>
        <h1>{(isLoggedln)?'Login':'Logout'}</h1>
        <button onClick={()=>setlsLoggedln(!isLoggedln)}>Toggle</button>



    </div>
  )
}

export default Ternary