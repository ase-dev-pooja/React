import React, { useState } from 'react'
import Tooltip from '@material-ui/core/Tooltip';

const App = () => {
    let [num, setNum] = useState(0);
    const incrNum = () => {
        setNum(num = num + 1);
    }
    const decrNum = () => {
        if (num > 0)
            setNum(num = num - 1);
        else
            alert("Number is 0 !");
    }
    return (
        <>
            <div className="main">
                <div className="main-div">
                    <br />
                    <h1>{num}</h1>
                    <div className="buttons">
                        <Tooltip title="Increment">
                            <button onClick={incrNum}>Incr</button>
                        </Tooltip>
                        <Tooltip title="Decrement">
                            <button onClick={decrNum}>Decr</button>
                        </Tooltip>
                    </div>
                </div>
            </div>
        </>
    )
}

export default App 