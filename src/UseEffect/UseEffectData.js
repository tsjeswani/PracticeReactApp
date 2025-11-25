import React, { useEffect } from 'react'
import { useState } from 'react';

const UseEffectData = () => {
    var[name,setName]=useState("Jayesh");
    var changeName=()=>{
        setName("Chirag");
    }
    useEffect(()=>{alert("Hello,Good Morning ")},[])
  return (
    <div>
        <h3>{name}</h3>
        <button onClick={changeName}>Change Name</button>
        <h2>This is useEffect component</h2>
      
    </div>
  )
}

export default UseEffectData
