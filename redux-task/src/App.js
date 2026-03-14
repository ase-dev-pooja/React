import React from 'react';
import Counter from './components/Counter'
import Button from './components/Button';
import { increment, decrement } from './actions/action'
import { useDispatch } from 'react-redux';


function App() {

  const dispath = useDispatch()

  function onIncClick() {
    dispath(increment())
  }

  function onDecClick() {
    dispath(decrement())
  }

  return (
    <div className="App">
      <Counter />
      <Button name={"+"} onClick={onIncClick} />
      <Button name={"-"} onClick={onDecClick} />
    </div>
  );
}

export default App;