import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Pikachu() {
    const [num, setNum] = useState();
    const [name, setName] = useState();
    const [moves, setMoves] = useState();
    useEffect(() => {
        async function getData() {
            const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${num}`);
            setName(res.data.name);
            setMoves(res.data.moves.length);
        }
        getData();
    })
    return (
        <>
            <h1>You select <span style={{color:'red'}}>{num}</span> value</h1>
            <h1>My name is <span style={{color:'red'}}>{name}</span></h1>
            <h1>I have <span style={{color:'red'}}>{moves}</span></h1>
            <select value={num} onChange={(e) => {
                setNum(e.target.value)
            }}>
                <option value='1'>1</option>
                <option value='25'>25</option>
                <option value='3'>3</option>
                <option value='7'>7</option>
                <option value='4'>4</option>
                <option value='5'>5</option>
                <option value='10'>10</option>
                <option value='21'>21</option>
                <option value='13'>13</option>
            </select>
        </>
    );
}

export default Pikachu;