import React, { useState } from "react";
import TopRecipes from "./TopRecipes";
import Banner from "./Banner";
import { useLoaderData } from "react-router";

function Home() {
  // const [topRecipes, settopRecipes] = useState();

  const topRecipes = useLoaderData();
  // console.log(topRecipes);

  return (
    <div className="">
      <Banner></Banner>
      <TopRecipes topRecipes={topRecipes}></TopRecipes>
    </div>
  );
}

export default Home;
