import React, { useEffect, useState } from 'react'
import Card from './Card'
import Sdata from './Sdata'


const data = localStorage.setItem("netflix", JSON.stringify(Sdata))

const netCard = (val) => {
  // const [netData, setData] = useState(Sdata)
  const onStarClick = (nextValue) => {
    // setRating(nextValue);
    const net = JSON.parse(localStorage.getItem("netflix"))
    const net2 = [...net]

    net2.map(item => {
      if (item.id == val.id) {
        item.rating = nextValue
      }
      return item
    })

    localStorage.setItem("netflix", JSON.stringify(net2))

  }
  return (
    <Card
      key={val.id}
      cardImg={val.cardImg}
      title={val.title}
      series={val.sname}
      link={val.link}
      rating={val.rating}
      onClick={onStarClick}
    />
  )
}

function App() {
  const [ndata, setNdata] = useState([])
  useEffect(() => {
    const netData = JSON.parse(localStorage.getItem("netflix"));
    netData.sort((a, b) => b.rating - a.rating)

    console.log(netData)
    setNdata(netData)
  }, [ndata])
  // const ndata = JSON.parse(localStorage.getItem("netflix"))
  return (
    <>
      <header>List of Netflix Series</header>
      <div className="cards">
        {
          ndata.map(netCard)
        }
      </div>
    </>)
}

export default App