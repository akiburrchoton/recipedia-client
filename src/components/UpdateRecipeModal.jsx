import React, { useEffect, useRef, useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";

function UpdateRecipeModal({ recipe, userBasedRecipes, setuserBasedRecipes }) {
  const {
    _id,
    title,
    ingredients,
    image,
    instructions,
    cuisine,
    prepTime,
    categories,
  } = recipe;
  const navigate = useNavigate();
  const formRef = useRef();
  const [recipeCategories, setRecipeCategories] = useState({ categories: [] });

  const allCategories = ["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"];

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;

    const newCategories = checked
      ? [...recipeCategories.categories, value]
      : recipeCategories.categories.filter((c) => c !== value);
    setRecipeCategories({ ...recipeCategories, categories: newCategories });
  };

  useEffect(() => {
    if (recipe && recipe.categories) {
      setRecipeCategories({ categories: recipe.categories });
    }
  }, [recipe]);

  const handleSubmit = (e) => {
    const form = e.target;
    const formData = new FormData(form);
    const updatedRecipe = Object.fromEntries(formData.entries());
    updatedRecipe.categories = recipeCategories.categories;

    console.log("updatedRecipe before database", updatedRecipe);
    console.log("userBasedRecipes", userBasedRecipes);
    // console.log("type", typeof userBasedRecipes);
    // Send Updated data to Database
    fetch(`https://recipe-book-server-sigma.vercel.app/updateRecipe/${_id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updatedRecipe),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.modifiedCount > 0) {
          const updatedRecipeWithId = { ...updatedRecipe, _id };

          setuserBasedRecipes((prev) =>
            prev.map((recipe) =>
              recipe._id === updatedRecipeWithId._id
                ? { ...recipe, ...updatedRecipeWithId }
                : recipe
            )
          );
        }
      });

    navigate("/myrecipes");
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box">
          <form
            ref={formRef}
            method="dialog"
            onSubmit={handleSubmit}
            className="form-control space-y-4"
          >
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <h2 className="text-2xl font-bold mb-4">Update Recipe</h2>
              <label className="label">Image</label>
              <input
                type="text"
                name="image"
                defaultValue={image}
                className="input w-full"
                placeholder="Paste image url"
              />
              <label className="label">Title</label>
              <input
                type="text"
                name="title"
                defaultValue={title}
                className="input w-full"
                placeholder="Title"
              />
              <label className="label">Ingredients</label>
              <input
                type="text"
                name="ingredients"
                defaultValue={ingredients}
                className="input w-full"
                placeholder="List ingredients separated by commas"
              />
              <label className="label">Instructions</label>
              <input
                type="text"
                name="instructions"
                defaultValue={instructions}
                className="input w-full"
                placeholder="Describe how to cook the recipe"
              />
              <label className="label">Cuisine Type</label>

              <select
                name="cuisine"
                defaultValue={cuisine}
                className="select select-bordered w-full"
              >
                <option>Select Cuisine Type</option>
                <option>Italian</option>
                <option>Mexican</option>
                <option>Indian</option>
                <option>Chinese</option>
                <option>Others</option>
              </select>
              <label className="label">Preparation Time (mins)</label>
              <input
                type="number"
                name="prepTime"
                defaultValue={prepTime}
                className="input w-full"
                placeholder="Preparation Time (mins)"
              />
              <label className="label">Categories</label>
              <div className="flex flex-wrap gap-2">
                {allCategories.map((cat) => (
                  <label key={cat} className="label cursor-pointer">
                    <input
                      type="checkbox"
                      value={cat}
                      checked={recipeCategories.categories.includes(cat)}
                      onChange={handleCheckboxChange}
                      className="checkbox checkbox-sm mr-1"
                    />
                    <span className="label-text">{cat}</span>
                  </label>
                ))}
              </div>

              <div className="modal-action">
                <button className="btn btn-primary mt-4" type="submit">
                  Update Recipe
                </button>
              </div>
            </fieldset>
          </form>
        </div>
      </dialog>
    </div>
  );
}

export default UpdateRecipeModal;
