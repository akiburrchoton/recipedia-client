import React from "react";
import { Link } from "react-router";

function Recipe({ recipe }) {
  const { _id, image, title, cuisine, prepTime, categories, likes } = recipe;

  return (
    <div className="text-stone-900 shadow-sm bg-white pb-8 rounded-xl">
      <figure>
        <img
          src={image}
          alt={title}
          className="h-60 w-full object-cover object-center rounded-t-xl"
        />
      </figure>
      <div className="card-body text-left">
        <div>
          {categories.map((cat) => (
            <span className="mr-2 text-red-500">{cat}</span>
          ))}
        </div>
        <h2 className="card-title">{title}</h2>

        <div className="flex justify-between">
          <div className="flex items-center">
            {" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="size-6"
            >
              <path
                fill-rule="evenodd"
                d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM6.262 6.072a8.25 8.25 0 1 0 10.562-.766 4.5 4.5 0 0 1-1.318 1.357L14.25 7.5l.165.33a.809.809 0 0 1-1.086 1.085l-.604-.302a1.125 1.125 0 0 0-1.298.21l-.132.131c-.439.44-.439 1.152 0 1.591l.296.296c.256.257.622.374.98.314l1.17-.195c.323-.054.654.036.905.245l1.33 1.108c.32.267.46.694.358 1.1a8.7 8.7 0 0 1-2.288 4.04l-.723.724a1.125 1.125 0 0 1-1.298.21l-.153-.076a1.125 1.125 0 0 1-.622-1.006v-1.089c0-.298-.119-.585-.33-.796l-1.347-1.347a1.125 1.125 0 0 1-.21-1.298L9.75 12l-1.64-1.64a6 6 0 0 1-1.676-3.257l-.172-1.03Z"
                clip-rule="evenodd"
              />
            </svg>
            <div className="ml-1">{cuisine}</div>
          </div>

          <div className="flex items-center">
            {" "}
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

          <div className="flex items-center">
            {" "}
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
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            <div className="ml-1">
              {prepTime} <span> Mins</span>
            </div>
          </div>
        </div>
      </div>
      <div className="card-actions justify-start mx-5 ">
        <button className="btn btn-success w-full text-white">
          <Link to={`/recipeDetails/${_id}`}>View Details</Link>
        </button>
      </div>
    </div>
  );
}

export default Recipe;
