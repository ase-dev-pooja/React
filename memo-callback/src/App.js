import React, { useState, useMemo, useCallback } from "react";
import Home from "./Home";
import PureComponent from "./PureComponent";

function App() {
  const [number, setNumber] = useState(0);
  const [ctr, setCtr] = useState(0);
  const [data, setData] = useState(50);

  // const Sqrtnum = getSquare(number);

  const Sqrtnum = useCallback(() => {
    return getSquare(number);
  }, [number])
  // console.log('useCallback:' + Sqrtnum());

  // const Sqrtnum = useMemo(() => {
  //   return getSquare(number);
  // }, [number])

  // console.log('useMemo:' + Sqrtnum());

  const onChangeHandler = (e) => {
    setNumber(e.target.value)
  }

  const counterHandler = () => {
    setCtr(ctr + 1)
  }

  function getSquare(num) {
    // console.log("sqrt");
    return num * num;
  }
  return (
    <>
      <div className='main-div'>
        <h1>Sqrtnum:{Sqrtnum()}</h1>
        <h1>ctr:{ctr}</h1>
        <input type="number" placeholder="Enter a number" value={number} onChange={onChangeHandler}></input>
        <button onClick={counterHandler}>Counter</button>
        <br />
        <br />
        Memo {ctr}
        <Home data={data} />
        <button onClick={() => { setData(data + 1) }}>Click</button>

        <PureComponent score={0} />
      </div>
    </>
  );
}

export default App;
