
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Clock, Star, ArrowLeft, ChefHat } from "lucide-react";

const RecipeDetails = () => {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:3000/api/recipes/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Recipe not found");
        }
        return response.json();
      })
      .then((data) => {
        setRecipe(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p className="text-center mt-20">Loading recipe...</p>;
  }

  if (error || !recipe) {
    return (
      <div className="text-center mt-20">
        <p className="text-red-500 mb-4">{error || "Recipe not found"}</p>
        <Link to="/" className="text-orange-500 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  // Convert JSON strings from the database into JavaScript arrays.
  const ingredients = recipe.ingredients
    ? JSON.parse(recipe.ingredients)
    : [];

  const instructions = recipe.instructions
    ? JSON.parse(recipe.instructions)
    : [];

  return (
    <div className="min-h-screen bg-gray-50 p-5 md:p-10">

      <Link
        to="/"
        className="flex items-center gap-2 text-orange-600 mb-6"
      >
        <ArrowLeft size={18} />
        Back to Recipes
      </Link>

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md overflow-hidden">

        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-64 md:h-96 object-cover"
        />

        <div className="p-6 md:p-10">

          <h1 className="text-3xl font-bold mb-3">
            {recipe.name}
          </h1>

          <p className="text-gray-600 mb-5">
            {recipe.description || "No description available yet."}
          </p>

          <div className="flex flex-wrap gap-5 text-sm text-gray-600 mb-8">

            <div className="flex items-center gap-2">
              <Clock size={18} className="text-orange-500" />
              {recipe.time}
            </div>

            <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full">
              {recipe.difficulty}
            </span>

            <div className="flex items-center gap-1">
              <Star size={17} className="text-orange-500 fill-orange-500" />
              {recipe.rating}
            </div>

          </div>

          <div className="grid md:grid-cols-2 gap-10">

            <section>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <ChefHat className="text-orange-500" />
                Ingredients
              </h2>

              {ingredients.length > 0 ? (
                <ul className="space-y-3">
                  {ingredients.map((item, index) => (
                    <li key={index} className="flex gap-2 text-gray-700">
                      <span className="text-orange-500">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">
                  Ingredients not added yet.
                </p>
              )}
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">
                How to Make It
              </h2>

              {instructions.length > 0 ? (
                <ol className="space-y-4">
                  {instructions.map((step, index) => (
                    <li key={index} className="flex gap-3 text-gray-700">
                      <span className="bg-orange-100 text-orange-600 rounded-full w-7 h-7 flex items-center justify-center shrink-0 font-semibold">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-gray-500">
                  Cooking instructions not added yet.
                </p>
              )}
            </section>

          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
