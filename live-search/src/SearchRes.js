import React from 'react';

const SearchRes = (props) => {
    const img = `https://source.unsplash.com/800x600?${props.value}`;
    return (
        <>
            <div className='result'>
                <img src={img} alt='result' />
            </div>
        </>
    );
}

export default SearchRes;