import React from 'react'
import nitinPic from  '../assets/nitinPic.jpg'
import './userCards.css'

const Usercards = (props) => {
  return (
     <div className='user-container' style={props.style}>
      <p id='user-name'>{props.name}</p>
      <img
      id='user-img'
        src={props.image}
        alt={props.image}
      />
      <p id='user-desc'>{props.desc}</p>
    </div>
  )
}

export default Usercards
