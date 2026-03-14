import React, { useState } from 'react';
import SearchRes from './SearchRes';

const Search = () => {
    const [img, setImg] = useState('');
    const InputEvent = (e) => {
        const data = e.target.value;
        setImg(data);
        // console.log(data);
    }
    return (
        <>
            <div className='search-div'>
                <input type='text' value={img} onChange={InputEvent} placeholder='Search anything...' />
            </div>
            <SearchRes value={img} />
        </>
    );
}

export default Search;