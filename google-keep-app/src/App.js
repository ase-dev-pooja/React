import React, { useState } from 'react'
import Header from './Header'
import Content from './Content'
import Note from './Note'
import Footer from './Footer'

const App = () => {
    const [item, setItem] = useState([]);
    const addEvent = (note) => {
        const newItem = [...item]

        newItem.push({
            id: item.length + 1,
            title: note.title,
            content: note.content
        })
        setItem(newItem)
    }
    const onDelete = (id) => {
        const newData = item.filter(item => item.id !== id)
        setItem(newData)
    }
    return <>
        <div className="main-div">
            <Header />
            <Content passNote={addEvent} item={item} />
            <div className='allnote'>
                {
                    item.map((val, index) => {
                        return <Note key={index} id={val.id} title={val.title} content={val.content} deleteItem={onDelete} />
                    })
                }
            </div>
            <Footer />
        </div>
    </>
}

export default App