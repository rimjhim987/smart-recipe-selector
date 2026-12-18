
import React from 'react'
import { Heart, Clock, Star } from 'lucide-react'
import { Link } from 'react-router-dom'

const RightContent = (props) => {
  return (
    <div className="w-2/3 h-full p-5">

      <h2 className="text-lg font-semibold mb-5">
        Trending Recipes
      </h2>

      {props.recipes.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">
          No recipes found 😔
        </p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

          {props.recipes.map((recipe) => (

            <Link
              to={`/recipes/${recipe.id}`}
              key={recipe.id}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 block"
            >

              <div className="relative">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-32 object-cover"
                />

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    props.toggleFavorite(recipe);
                  }}
                  className="absolute top-2 right-2 bg-white rounded-full p-1"
                >
                  <Heart
                    size={19}
                    className={
                      props.favorites.some((item) => item.id === recipe.id)
                        ? "text-red-500 fill-red-500"
                        : "text-orange-500"
                    }
                  />
                </button>
              </div>

              <div className="p-3">

                <h3 className="font-semibold text-sm mb-2">
                  {recipe.name}
                </h3>

                <div className="flex items-center gap-1 text-gray-500 text-xs mb-3">
                  <Clock size={13} />
                  {recipe.time}
                </div>

                <div className="flex items-center justify-between">

                  <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full">
                    {recipe.difficulty}
                  </span>

                  <div className="flex items-center gap-1 text-sm">
                    <Star size={15} className="text-orange-500 fill-orange-500" />
                    {recipe.rating}
                  </div>

                </div>

              </div>

            </Link>

          ))}

        </div>
      )}

    </div>
  )
}

export default RightContent
