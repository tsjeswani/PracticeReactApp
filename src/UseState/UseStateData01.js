import React from 'react'
import { useState } from 'react'

export const UseStateData01 = () => {
    //var name="Jayesh"
    var[name,setName]=useState("Jayesh");
    var changeName=()=>{
        console.log(name);
        setName("Trishala");
        console.log(name);
    }
  return (
    <div>
        <h3>{name}</h3>
        <button onClick={changeName}>Change Name</button>
    </div>
  )
}

export default UseStateData01
