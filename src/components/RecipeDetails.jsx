import React from "react";
import { useLoaderData } from "react-router";

function RecipeDetails() {
  const {
    authorName,
    title,
    ingredients,
    image,
    instructions,
    cuisine,
    prepTime,
    categories,
    likes,
  } = useLoaderData();

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      {/* Image Section */}
      <div>
        <img
          src={image}
          alt={title}
          className="rounded-xl shadow-lg size-125 object-cover object-center"
        />
      </div>

      {/* Content Section */}

      <div className="flex flex-col gap-4 text-left">
        {/* Author */}
        <div className="flex items-start gap-3 border-b pb-4 text-white">
          <div>
            <p className="font-semibold">{authorName}</p>
            <p className="text-xs text-left">Recipe Author</p>
          </div>
        </div>

        <div className="flex gap-3">
          {categories.map((item, i) => (
            <p key={i} className="text-green-400 font-medium">
              {item}
            </p>
          ))}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-6 text-white text-sm">
          <div>⏱ Prepared in: {prepTime} Minutes</div>
          <div>🌍Cuisine Type: {cuisine}</div>
          {/* Buttons */}
          <div className="">
            <button className="flex gap-2">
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
              </svg>{" "}
              <span>{likes}</span>
            </button>
          </div>
        </div>

        {/* Ingredient Selector */}
        <div className="mt-3 text-left">
          <p className="font-semibold text-2xl mb-2 ">Ingredients</p>
          <p>{ingredients}</p>
        </div>

        {/* Ingredient Selector */}
        <div className="mt-2 text-left">
          <p className="font-semibold text-2xl mb-2 ">
            How to prepare (Instructions)
          </p>
          <p>{instructions}</p>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;
