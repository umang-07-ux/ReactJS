import React from 'react'

const Card = (props) => {

    console.log(props.user);
  return (
    <div className="card">
        <img src={props.img} alt="" />
        <h1>{props.user}, {props.age}</h1>
        <p>Software Engineer</p>
        <button>View Profile</button>
    </div>
  )
}

export default Card

// Yaha par humlog 'props' variable se 'App.jsx'se pass hue values ko catch kar rahe hai and uska use kar rahe hai.