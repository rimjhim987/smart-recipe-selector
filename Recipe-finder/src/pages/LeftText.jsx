import React from 'react'

const LeftText = ({ ingredients = [] }) => {
  const ingredient = ingredients[0]

  return (
    <div>
      {ingredient && (
        <label>
          <input type='checkbox' value={ingredient} />
          {ingredient}
        </label>
      )}
    </div>
  )
}

export default LeftText