import React from 'react'
import RightContent from './RightContent'

const Fav = (props) => {
  return (
    <div className='flex flex-col items-center justify-center h-screen'>
        <RightContent 
        recipes={props.favorites}
        toggleFavorite={props.onToggleFavorite}
        favorites={props.favorites}
        />

    </div>
  )
}

export default Fav