import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./components/Home.jsx";
import AddRecipe from "./components/AddRecipe.jsx";
import UpdateRecipe from "./components/UpdateRecipeModal.jsx";
import AllRecipes from "./components/AllRecipes.jsx";
import MyRecipes from "./components/MyRecipes.jsx";
import RecipeDetails from "./components/RecipeDetails.jsx";
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import PrivateRoute from "./context/PrivateRoute.jsx";

let router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        loader: () =>
          fetch("https://recipe-book-server-sigma.vercel.app/toprecipes"),
        Component: Home,
      },
      {
        path: "allrecipes",
        loader: () =>
          fetch("https://recipe-book-server-sigma.vercel.app/allrecipes"),
        Component: AllRecipes,
      },
      {
        path: "recipeDetails/:id",
        loader: ({ params }) =>
          fetch(
            `https://recipe-book-server-sigma.vercel.app/allrecipes/${params.id}`
          ),
        element: (
          <PrivateRoute>
            <RecipeDetails></RecipeDetails>
          </PrivateRoute>
        ),
      },
      {
        path: "addrecipe",
        element: (
          <PrivateRoute>
            <AddRecipe></AddRecipe>
          </PrivateRoute>
        ),
      },
      {
        path: "myrecipes/",
        element: (
          <PrivateRoute>
            <MyRecipes></MyRecipes>
          </PrivateRoute>
        ),
      },
      {
        path: "updaterecipe/:id",
        loader: ({ params }) =>
          fetch(
            `https://recipe-book-server-sigma.vercel.app/allrecipes/${params.id}`
          ),
        Component: UpdateRecipe,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "/login",
        Component: Login,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
