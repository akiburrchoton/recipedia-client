import React, { use } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router";
import Swal from "sweetalert2";

function Login() {
  const { loginUser } = use(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const email = formData.get("email");
    const password = formData.get("password");

    loginUser(email, password)
      .then((result) => {
        if (result.user) {
          Swal.fire({
            title: "Login Successful!",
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
          navigate("/myrecipes");
        }
      })
      .catch((error) => {
        Swal.fire({
          title: "Please enter correct email or password.",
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
      });
  };

  return (
    <div className="h-auto flex items-center py-20">
      <div className="card bg-base-100 w-1/3 mx-auto my-15 px-10 py-15 shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-3xl font-bold mb-5 text-center">Login </h1>

          <form onSubmit={handleLogin} className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input w-full"
              placeholder="Email"
            />
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input w-full"
              placeholder="Password"
            />
            <div className="flex justify-between">
              <Link to="/" className="link link-hover ">
                Forgot Password?
              </Link>
              <Link to="/register" className="link link-hover text-green-400 ">
                Register
              </Link>
            </div>
            <button className="btn btn-primary mt-4">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
