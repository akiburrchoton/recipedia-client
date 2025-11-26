import React from "react";
import { useLoaderData } from "react-router";
import Recipe from "./recipe";

function AllRecipes() {
  const allrecipes = useLoaderData();

  return (
    <>
      <div className="flex flex-col w-11/12 mx-auto py-15">
        <h1 className="text-4xl font-bold pb-2 text-center">All Recipes</h1>
        <p className="pb-15 w-5/7 mx-auto text-center">
          Discover the rich diversity of global cuisines with our collection of
          authentic recipes. From comforting classics to exotic flavors, find
          inspiration for every meal and occasion!
        </p>

        <div className="grid lg:grid-cols-4  gap-6">
          {allrecipes.map((recipe) => (
            <Recipe key={recipe._id} recipe={recipe}></Recipe>
          ))}
        </div>
      </div>
    </>
  );
}

export default AllRecipes;
