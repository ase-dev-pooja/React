import React, { useState } from 'react'
import { pure } from 'recompose'

const PureComponent = () => {
    const [num, setNum] = useState({
        data: 10
    })
    console.log(num.data)
    return (
        <>
            <h1>Pure Component {num.data}</h1>
            <button onClick={() => setNum({ ...num, data: 10 })}>Click Me</button>
        </>
    )
}

export default pure(PureComponent)

