import React from "react";

let greet = '';
var style = {};
let currTime = new Date().getHours();
console.log(currTime)
if (currTime >= 1 && currTime < 12) {
    greet = 'Good Morning';
    style.color = 'green'
}
else if (currTime >= 12 && currTime < 16) {
    greet = 'Good Afternoon';
    style.color = 'yellow'
}
else if (currTime >= 16 && currTime < 20) {
    greet = 'Good Evening';
    style.color = 'orange'
}
else {
    greet = 'Good Night';
    style.color = 'black'
}

function Greetings() {
    return (
        <>
            <div className="greet">
                <h1>Hello Sir, <span style={style}>{greet}</span></h1>
            </div>
        </>
    )
}

export default Greetings 