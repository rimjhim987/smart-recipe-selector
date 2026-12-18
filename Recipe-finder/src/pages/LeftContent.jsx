
import React from 'react'
import { ChevronDown } from 'lucide-react'

const LeftContent = (props) => {
  const categories = [
    "Vegetarian",
    "Non-Vegetarian",
    "Vegan",
    "Dessert"
  ]

  const difficulties = ["Easy", "Medium", "Hard"]

  return (
    <div className="w-1/3 h-full p-5 border-r border-gray-400">

      {/* Categories */}
      <div className="mb-5">
        <h2 className="text-lg font-semibold mb-3">
          Categories
        </h2>

        <div className="flex flex-col gap-2">
          {categories.map((category) => (
            <label
              key={category}
              className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer"
            >
              <input
                type="checkbox"
                className="accent-green-700"
                checked={props.selectedCategories.includes(category)}
                onChange={() => props.onCategoryChange(category)}
              />
              {category}
            </label>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div className="border-t border-gray-200 py-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold">Difficulty</h2>
          <ChevronDown size={18} />
        </div>

        <div className="flex flex-col gap-2">
          {difficulties.map((level) => (
            <label
              key={level}
              className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer"
            >
              <input
                type="checkbox"
                className="accent-green-700"
                checked={props.selectedDifficulties.includes(level)}
                onChange={() => props.onDifficultyChange(level)}
              />
              {level}
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LeftContent
