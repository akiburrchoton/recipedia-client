import React, { use, useState } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../context/AuthContext";

const AddRecipe = () => {
  const { loggedinUser } = use(AuthContext);

  const [recipe, setRecipe] = useState({ categories: [] });
  const categories = ["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"];

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    const newCategories = checked
      ? [...recipe.categories, value]
      : recipe.categories.filter((c) => c !== value);
    setRecipe({ ...recipe, categories: newCategories });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const newRecipe = Object.fromEntries(formData.entries()); // Convert to an object
    newRecipe.categories = recipe.categories;

    console.log(newRecipe);

    // Send recipe form data to Server and Database
    fetch("https://recipe-book-server-sigma.vercel.app/addrecipe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newRecipe),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          // console.log("After adding into DB", data);

          Swal.fire({
            title: "Congrats! Your recipe has been added successfully!",
            showClass: {
              popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
              `,
            },
            hideClass: {
              popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
              `,
            },
          });

          form.reset();
        }
      });
  };

  return (
    <div className="w-2/3 mx-auto py-15">
      <form onSubmit={handleSubmit} className="form-control space-y-4 w-full">
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
          <h2 className="text-2xl font-bold mb-4 text-center">
            Add New Recipe
          </h2>
          <label className="label">Recipe Author</label>
          <input
            type="text"
            name="authorName"
            className="input w-full"
            defaultValue={loggedinUser.displayName}
            readOnly
          />
          <label className="label">Author Email</label>
          <input
            type="text"
            name="email"
            className="input w-full"
            placeholder="Paste image url"
            defaultValue={loggedinUser.email}
            readOnly
          />

          <label className="label">Image</label>
          <input
            type="text"
            name="image"
            className="input w-full"
            placeholder="Paste image url"
          />

          <label className="label">Title</label>
          <input
            type="text"
            name="title"
            className="input w-full"
            placeholder="Title"
          />

          <label className="label">Ingredients</label>
          <input
            type="text"
            name="ingredients"
            className="input w-full"
            placeholder="List ingredients separated by commas"
          />

          <label className="label">Instructions</label>
          <input
            type="text"
            name="instructions"
            className="input w-full"
            placeholder="Describe how to cook the recipe"
          />

          <label className="label">Cuisine Type</label>
          <select name="cuisine" className="select select-bordered w-full">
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
            className="input w-full"
            placeholder="Preparation Time (mins)"
          />

          <label className="label">Categories</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <label key={cat} className="label cursor-pointer">
                <input
                  type="checkbox"
                  value={cat}
                  checked={recipe.categories.includes(cat)}
                  onChange={handleCheckboxChange}
                  className="checkbox checkbox-sm mr-1"
                />
                <span className="label-text">{cat}</span>
              </label>
            ))}
          </div>

          <button className="btn btn-primary mt-4" type="submit">
            Add Recipe
          </button>
        </fieldset>
      </form>
    </div>
  );
};

export default AddRecipe;
