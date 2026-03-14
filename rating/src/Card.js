import React, { useState } from 'react'
import StarRatingComponent from 'react-star-rating-component';
// import Rating from 'react-rating'

function Card(props) {
    // const [rating, setRating] = useState(1)
    const onStarClick = (nextValue) => {
        // setRating(nextValue);
    }
    // console.log(rating)
    return (
        <>
            <div className="card">
                <img src={props.cardImg} alt="mypic" className="card_img" />
                <div className="card_info">
                    <span className="card_title">{props.title}</span>
                    <h3 className="sname">{props.series}</h3>
                    <a href={props.link} target="_blank">
                        <button>Watch Now</button>
                    </a>
                    <StarRatingComponent
                        className='rating'
                        name="rate1"
                        starCount={5}
                        value={props.rating}
                        onStarClick={props.onClick}
                    />
                </div>

            </div>
        </>
    )
}

export default Card