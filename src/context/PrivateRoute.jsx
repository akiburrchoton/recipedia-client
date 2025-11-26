import React, { use } from "react";
import { AuthContext } from "./AuthContext";
import { Navigate } from "react-router";
import Loading from "../components/Loading";

function PrivateRoute({ children }) {
  const { loggedinUser, loading } = use(AuthContext);

  if (loading) {
    return <Loading></Loading>;
  }

  if (loggedinUser && loggedinUser?.email) {
    return children;
  }

  return <Navigate to="/login"></Navigate>;
}

export default PrivateRoute;
