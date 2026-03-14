import React, { useState } from 'react';
import ToDoList from './ToDoList';

function App() {
    const [input, setInput] = useState();
    const [item, setItem] = useState([]);

    const ItemEvent = (e) => {
        setInput(e.target.value)
    }
    const ListItem = () => {
        setItem((oldval) => {
            return [...oldval, input]
        })
        setInput('')
    }

    const DeleteItem = (id) => {
        setItem((oldval) => {
            return oldval.filter((arr, index) => {
                return index !== id;
            })
        })
    }

    return (
        <>
            <div className="main">
                <div className="main-div">
                    <br />
                    <h1>ToDo List</h1>
                    <br />
                    <input type="text" value={input} placeholder="Enter list" onChange={ItemEvent} />
                    <button onClick={ListItem}>+</button>

                    <ol>
                        {/* <li>{input}</li> */}
                        {
                            item.map((val, index) => {
                                return (
                                    <>
                                        <ToDoList key={index} id={index} text={val} onSelect={DeleteItem} />
                                    </>
                                )
                            })
                        }
                    </ol>
                </div>
            </div>
        </>
    )
}
export default App