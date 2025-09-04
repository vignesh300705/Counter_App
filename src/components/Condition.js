import React, { useState } from 'react'

function Condition() {
    const[num,setNum]=useState(0);
  return (
    <div>
        <h1>Num:{num}</h1>
        <h2>{num%2 ===0? 'Even Number': 'Odd Number'}</h2>
      <button type='button' onClick={() =>setNum(num+1)}>Increment</button>
    </div>
  )
}

export default Condition
