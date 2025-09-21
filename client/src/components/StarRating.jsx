import React from 'react'
import { assets } from '../assets/assets'   // <- assets import karna na bhoolna

const StarRating = ({ rating }) => {
  return (
    <div className="flex">
      {Array(5).fill('').map((_, index) => (
        <img
          key={index}
          src={rating > index ? assets.starIconFilled : assets.starIconOutlined}
          alt="star-icon"
          className="w-4 h-4"
        />
      ))}
    </div>
  )
}

export default StarRating
