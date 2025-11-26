import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Myrecipe from "./Myrecipe";

function MyRecipes() {
  const { loggedinUser } = use(AuthContext);
  const [userBasedRecipes, setuserBasedRecipes] = useState([]);

  useEffect(() => {
    fetch("https://recipe-book-server-sigma.vercel.app/myrecipes/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: loggedinUser.email }),
    })
      .then((res) => res.json())
      .then((data) => {
        setuserBasedRecipes(data);
      });
  }, [loggedinUser.email]);

  return (
    <>
      <div className="flex flex-col items-center py-15">
        <h1 className="text-4xl font-bold pb-2">My Recipes</h1>
        <p className="pb-15 w-2/3 mx-auto text-center">
          Discover the rich diversity of global cuisines with our collection of
          authentic recipes. From comforting classics to exotic flavors, find
          inspiration for every meal and occasion!
        </p>

        <div className="grid grid-cols-3 gap-6 w-11/12 ">
          {userBasedRecipes.map((recipe) => (
            <Myrecipe
              key={recipe._id}
              recipe={recipe}
              userBasedRecipes={userBasedRecipes}
              setuserBasedRecipes={setuserBasedRecipes}
            ></Myrecipe>
          ))}
        </div>
      </div>
    </>
  );
}

export default MyRecipes;
