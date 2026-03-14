import React, { useContext } from 'react';
import { Name } from './App';

function ConC() {
    const nameContext = useContext(Name);
    // console.log(nameContext)
    const changeName = (e) => {
        nameContext.setFname(e.target.value)
    }
    const changeSurname = (e) => {
        nameContext.setLname(e.target.value)
    }
    return (
        <>
            <input type='text' name='fname' placeholder='fname' autoComplete='off' onChange={(e) => changeName(e)} />
            <input type='text' name='lname' placeholder='lname' autoComplete='off' onChange={(e) => changeSurname(e)} />
            {/* <button onClick={changeName}>Change Lname</button> */}
        </>
    );
}

export default ConC;
