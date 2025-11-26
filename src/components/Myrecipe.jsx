import React from "react";
import { Link, useNavigate } from "react-router";
import UpdateRecipeModal from "./UpdateRecipeModal";
import Swal from "sweetalert2";

function Myrecipe({ recipe, userBasedRecipes, setuserBasedRecipes }) {
  const {
    _id,
    image,
    title,
    ingredients,
    instructions,
    cuisine,
    prepTime,
    categories,
    likes,
  } = recipe;

  const handleDelete = (_id) => {
    console.log(_id);

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      console.log(result.isConfirmed);

      if (result.isConfirmed) {
        // Delete Recipe from Database
        fetch(`https://recipe-book-server-sigma.vercel.app/myrecipes/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              // Deleted Successfully
              Swal.fire({
                title: "Deleted!",
                text: "Your recipe has been deleted.",
                icon: "success",
              });

              // Remove recipe from state (for frontend)
              const remainingRecipes = userBasedRecipes.filter(
                (recipe) => recipe._id !== _id
              );

              setuserBasedRecipes(remainingRecipes);
            }
          });
      }
    });
  };

  return (
    <div className="card bg-base-100 w-full shadow-sm">
      <figure>
        <img
          src={image}
          alt={title}
          className="h-60 w-full object-cover object-center"
        />
      </figure>
      <div className="card-body text-left">
        <h2 className="card-title">{title}</h2>
        <p>Ingredients: {ingredients}</p>
        <p>Instructions: {instructions}</p>
        <p>Cusinie Type: {cuisine}</p>
        <p>Preparation Time: {prepTime} Minutes</p>
        <div className="flex  ">
          <span className="mr-1">Categories:</span>
          {categories.map((cat) => (
            <span className="mr-2">{cat}</span>
          ))}
        </div>
        <div className="flex gap-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>
          <div className="ml-1">{likes}</div>
        </div>
      </div>
      <div className="card-actions justify-start ml-5">
        <button
          className="btn btn-accent mr-3"
          onClick={() => document.getElementById("my_modal_1").showModal()}
        >
          Update Details
        </button>

        <button onClick={() => handleDelete(_id)} className="btn btn-error">
          Delete Recipe
        </button>
      </div>
      <UpdateRecipeModal
        recipe={recipe}
        userBasedRecipes={userBasedRecipes}
        setuserBasedRecipes={setuserBasedRecipes}
      ></UpdateRecipeModal>
    </div>
  );
}

export default Myrecipe;
