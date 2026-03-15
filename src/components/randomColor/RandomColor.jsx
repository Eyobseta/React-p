import React, { useState } from 'react'
import './style.css'

export default function RandomColor() {
  
    const [colorType,setColorType] = useState("hex");
    const [code,setCode] = useState("#FFFFFF");

    function handleRandomColorHex(){
      const hex = ["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F"];
        let hexValue = "#";

        for(let i=0;i<6;i++){
            hexValue += hex[Math.floor(Math.random()*hex.length)];
        }

        setCode(hexValue)
    }


     function handleRandomColorRgb() {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    
    const newColor = `rgb(${red}, ${green}, ${blue})`;

    setCode(newColor);
  }

  return (
    <div className='container' style={{
        backgroundColor:code
    }}>
       <div className='actionWrapper'>
          <button onClick={()=>
            {
                setColorType("hex")
            }
          }>Create hex Color</button>
          <button onClick={()=>
             {
                setColorType("rgb")
            }
          }>Create rgb Color</button>
          <button onClick={colorType==="hex"?handleRandomColorHex:handleRandomColorRgb}>Generate Random Color</button>
       </div>

       <h3 className='content'>{colorType} Color</h3>
       <h4 className='content'>{code}</h4>
    </div>
  )
}
