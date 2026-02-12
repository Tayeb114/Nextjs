"use client"
import React, { useState } from 'react'

const State = () => {
    const [value,setvalue] = useState(0);

    const add = () => {
        setvalue(value+1)
    }
  return (
    <div>
        <p>Value is added: {value}</p>
       <button onClick={add}>Add value</button>
    </div>
  )
}

export default State