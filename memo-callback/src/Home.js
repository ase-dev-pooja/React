import React, { memo } from 'react'

const Home = (props) => {
    console.log("hii")
    return <h1>Hello {props.data}</h1>
}
export default memo(Home)