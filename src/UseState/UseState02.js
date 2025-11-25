import React from 'react'
import { useState } from 'react';
const UseState02 = () => {
    var[num,setCounter]=useState(1);
    var valIncrement=()=>{
        setCounter(num++);
        
    }
  return (
    <div>
      <h3>{num}</h3>
      <button onClick={valIncrement}>Increment</button>
    </div>
  )
}

export default UseState02
