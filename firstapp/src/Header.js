import React from 'react';
import './index.css';

const name = 'Pooja Baldha'
const today = new Date();

function Header() {
    return (
        // <header className="navbar">
        //     <h1>This is Header portion</h1>
        // </header>
        <>
            <h1 className="navbar">{`My name is ${name}`}</h1>
            <p>{`Today's date is ${today.toLocaleDateString()}`}</p>
            <p>{`Current time is ${today.toLocaleTimeString()}`}</p>
        </>
    )
}

export default Header