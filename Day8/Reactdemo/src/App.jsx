
import React from 'react'
import { useState } from "react"
import Ternary from './assets/components/Ternary'


const App = () => {
  const[state,setState]=useState(false)
  return (
    <div>
      <h1>{state}</h1>
      <button onClick={()=>setState(state+1)}>Increase</button>
      <button onClick={()=>setState(state-1)}>Decrease</button>
      <button onClick={()=>setState(0)}>Reset</button>
      <Ternary/>
    </div>
  )
}

export default App