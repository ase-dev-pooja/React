import React, { useContext } from 'react';
import ConC from './ConC';
import { Name } from './App';

function ConB() {
  const name = useContext(Name);
  // const lname = useContext(Lname);
  return (
    <>
      < h1 > Hi {name.fname + ' ' + name.lname}, How are you?</h1>
      <ConC />
    </>
  );
}

export default ConB;
