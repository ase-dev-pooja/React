import React, { createContext, useState } from 'react'
import ConA from './ConA'

const Name = createContext();
// const Lname = createContext();

function App() {
  const [fname, setFname] = useState('Pooja');
  const [lname, setLname] = useState('Baldha');
  return (
    <>
      <Name.Provider value={{ fname, setFname, lname, setLname }}>
        {/* <Lname.Provider value={'Baldha'}> */}
        <ConA />
        {/* </Lname.Provider> */}
      </Name.Provider>
    </>
  );
}

export default App;
export { Name };