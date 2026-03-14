import React, { useEffect, useState } from 'react';

function USeEffectExample() {
  const [num, setNum] = useState(0);
  useEffect(() => {
    document.getElementById('title').innerHTML =`You clicked me ${num} times`;
  })
  return (
    <>
      <button id='btn' onClick={() => {
        setNum(num + 1)
      }}>Click me {num}</button>
    </>
  );
}

export default USeEffectExample;