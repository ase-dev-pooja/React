import React, { useState } from 'react';

const Time = () => {
    const [time, setCount] = useState(new Date().toLocaleTimeString());
    const GetTime = () => {
        setCount(new Date().toLocaleTimeString());
    }
    return (
        <>
            <div className="main-div">
                <h1>{time}</h1>
                <button onClick={GetTime}>Get Time</button>
            </div>
        </>
    )
}

export default Time