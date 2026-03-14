import React from 'react'

let emoji=""

function Card(props) {
    return(
        <>
            <div className="card">
                <img src={props.cardImg} alt="mypic" className="card_img"/>
                <div className="card_info">
                    <span className="card_title">{props.title}</span>
                    <h3 className="sname">{props.series}</h3>
                    <a href={props.link} target="_blank">
                        <button>Watch Now</button>
                    </a>
                </div>
            </div>
        </>
    )
}

export default Card