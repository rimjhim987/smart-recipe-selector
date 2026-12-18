
import { Search } from 'lucide-react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'
import React, { useState } from 'react'
import Footer from '../components/Footer'

const Home = (props) => {

  const [search, setSearch] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedDifficulties, setSelectedDifficulties] = useState([])

  const recipesPerPage = 8

  // Category selection
  const handleCategoryChange = (category) => {
    setSelectedCategories((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category)
        : [...previous, category]
    )

    setCurrentPage(1)
  }

  // Difficulty selection
  const handleDifficultyChange = (difficulty) => {
    setSelectedDifficulties((previous) =>
      previous.includes(difficulty)
        ? previous.filter((item) => item !== difficulty)
        : [...previous, difficulty]
    )

    setCurrentPage(1)
  }

  // Apply all filters
  const filteredItems = props.recipes.filter((item) => {

    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase().trim())

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(item.category)

    const itemDifficulty = item.difficulty?.toLowerCase()

    const matchesDifficulty =
      selectedDifficulties.length === 0 ||
      selectedDifficulties.some((level) =>
        level.toLowerCase() === itemDifficulty ||
        (level === "Hard" && itemDifficulty === "difficult")
      )

    return matchesSearch && matchesCategory && matchesDifficulty
  })

  // Pagination
  const totalPages = Math.ceil(
    filteredItems.length / recipesPerPage
  )

  const startIndex = (currentPage - 1) * recipesPerPage

  const currentRecipes = filteredItems.slice(
    startIndex,
    startIndex + recipesPerPage
  )

  return (
    <div className="w-full h-full">

      <div className="relative w-full">
        <img
          src="https://i.pinimg.com/736x/b6/3c/97/b63c9707605ce9442d0cec5d865c5e86.jpg"
          alt="Recipe"
          className="w-full h-50 object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pb-7">
          <h2 className="text-white text-4xl font-bold">
            Find something good to cook
          </h2>

          <h4 className="text-white text-lg mt-3">
            Quick picks based on what you have on hand
          </h4>
        </div>

        <div className="absolute left-1/2 -bottom-6 -translate-x-1/2 w-[55%]">
          <div className="flex items-center gap-3 bg-white h-12 px-6 rounded-full shadow-md">
            <Search size={20} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search ingredients or recipes..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setCurrentPage(1)
              }}
              className="w-full outline-none text-gray-800 bg-transparent"
            />
          </div>
        </div>
      </div>

      <div className="mt-10 ml-10">
        <h1 className="text-3xl font-bold">
          Good Food is Good Medicine
        </h1>

        <p className="text-lg mt-3">
          Nourish your body with delicious and healthy recipes.
        </p>
      </div>

      <div className="flex w-full h-full flex-row">

        <LeftContent
          selectedCategories={selectedCategories}
          onCategoryChange={handleCategoryChange}
          selectedDifficulties={selectedDifficulties}
          onDifficultyChange={handleDifficultyChange}
        />

        <RightContent
          recipes={currentRecipes}
          toggleFavorite={props.onToggleFavorite}
          favorites={props.favorites}
        />

      </div>

      <div className="flex justify-center items-center gap-3 mt-10 mb-10">

        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-green-800 text-white rounded disabled:opacity-40"
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`px-4 py-2 rounded ${
              currentPage === index + 1
                ? "bg-green-800 text-white"
                : "bg-gray-200 text-green-800"
            }`}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="px-4 py-2 bg-green-800 text-white rounded disabled:opacity-40"
        >
          Next
        </button>

      </div>

      <Footer />

    </div>
  )
}

export default Home
