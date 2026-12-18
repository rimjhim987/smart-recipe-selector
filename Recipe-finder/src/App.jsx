import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Fav from './pages/Fav'
import Settings from './pages/Settings'
import Account from './pages/Account'
import { useState , useEffect } from 'react'
import RecipesDetails from './pages/RecipesDetails'



const ingredients = [
  "Vegtarian",
  "Non-Vegtarian",
  "Vegan",
  "Dessert",
 
]


const App = () => {

  
  const [recipes, setRecipes] = useState([])
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
     fetch("http://localhost:3000/api/recipes")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch recipes");
        }

        return response.json();
      })
      .then((data) => {
        setRecipes(data);
      })
      .catch((error) => {
        console.log("Error fetching recipes:", error);
      });

  }, []);


  function toggleFavorite(recipe){
    const alreadyAdd = favorites.some(
      (item) => item.name === recipe.name
    )
    if(alreadyAdd){
      setFavorites(
        favorites.filter((item) => item.name != recipe.name)
      )
    }
    else{
      setFavorites([...favorites , recipe])
    }
  }
  return (
    <div>

      <Navbar/>
      <Routes>
        <Route 
        path='/' 
        element={<Home 
          ingredients={ingredients} 
          recipes={recipes}
          onToggleFavorite={toggleFavorite} 
          favorites={favorites} 
         />} />
         <Route
          path="/recipes/:id"
          element={<RecipesDetails />}
        />
        <Route path='/fav' element={<Fav 
        onToggleFavorite={toggleFavorite}
        favorites={favorites}
        />} />
        <Route path='/settings' element={<Settings />} />
        <Route path='/account' element={<Account />} />
      </Routes>

     
    </div>
  )
}

export default App