import React from 'react'
import Card from './Card'
import Sdata from './Sdata'

const netCard = (val) => {
    return (
        <Card
            key={val.id}
            cardImg={val.cardImg}
            title={val.title}
            series={val.sname}
            link={val.link}
        />
    )
}

function App() {
    return (
        <>
            <header>List of Netflix Series</header>
            <div className="cards">
                {
                    Sdata.map(netCard)
                }
            </div>
        </>)
}

export default App