import React from 'react'

const LeftText = ({ ingredient }) => {
  return (
    <div>
    <label className="text-gray-600 cursor-pointer">

    <input
        type="checkbox"
        className="w-4 h-4 accent-green-700"
    />
    <span>{ingredient}</span>
    </label>
    </div>
   
  )
}

export default LeftText
