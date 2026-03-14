import React, { useState } from 'react';

// let count = 0;

const App = () => {
    const state = useState();
    const [count, setCount] = useState(0);
    const Increment = () => {
        setCount(count+1);
    }
    return (
        <>
            <div className="main-div">
                <h1>{count}</h1>
                <button onClick={Increment}>Click Me</button>
            </div>
        </>
    )
}

export default App