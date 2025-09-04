import React, { useState } from 'react'

function Toggle() {
    const[isDark,setDark]=useState(false);
  return (
    <div style={{
        backgroundColor: isDark ? '#222' : '#fff',
        color:isDark? '#fff' : '#222',
        height:'100vh',
        textAlign:'center',
        paddingTop:50
    }}>
        <h2> {isDark? 'Dark theme':'White Theme'}</h2>
      <button onClick={() => setDark(!isDark)}>Toogle Theme</button>
    </div>
  )
}

export default Toggle
