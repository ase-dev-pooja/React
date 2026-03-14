import React from 'react';
// import './index.css';

const myImage1="https://picsum.photos/400/300"
const myImage2="https://picsum.photos/450/300"
const myImage3="https://picsum.photos/500/300"

function MainContent(){
    return(
        <main>
            <p>This is a paragraph of main content......</p>
            <div className="images">
                <img src={myImage1} alt="image1"/>
                <img src={myImage2} alt="image2"/>
                <img src={myImage3} alt="image3"/>
            </div>
        </main>
    )
}

export default MainContent