import React, { use, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import { updateProfile } from "firebase/auth";

function Register() {
  const { createUser, setLoggedinUser, logoutUser } = use(AuthContext);
  const navigate = useNavigate();
  const [errors, setErrors] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const { email, password, fullname, photo, ...rest } = Object.fromEntries(
      formData.entries()
    );

    // Password Validation
    if (password.length < 6) {
      setErrors("Password must be at least 6 characters");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setErrors("Password must contain at least one uppercase letter");
      return;
    }
    if (!/[a-z]/.test(password)) {
      setErrors("Password must contain at least one lowercase letter");
      return;
    } else {
      setErrors(""); // no errors
    }

    const userProfileInfo = {
      email,
      fullname,
      photo,
      ...rest,
    };

    createUser(email, password)
      .then((result) => {
        updateProfile(result.user, {
          displayName: fullname,
          photoURL: photo,
        });

        setLoggedinUser(result.user);

        // Logout User
        logoutUser()
          .then(() => {
            // Logout Successfull
            console.log("LOGOUT from Register");
          })
          .catch((error) => {
            // Error
            console.log(error);
          });

        // Store user info in Database
        fetch("https://recipe-book-server-sigma.vercel.app/users", {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(userProfileInfo),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.insertedId) {
              console.log(data);
              Swal.fire({
                title: "Your account is created successfully!",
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

              navigate("/login");
            }
          });
      })
      .catch((error) => {
        console.log(error);
        Swal.fire({
          title: "Register unsuccessful, please enter correct information.",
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
      <div className="card bg-base-100 w-1/3 mx-auto  px-5 py-10  shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-3xl font-bold mb-5 text-center">Sign Up</h1>

          <form onSubmit={handleRegister} className="fieldset">
            <label className="label">Fullname</label>
            <input
              type="text"
              name="fullname"
              className="input w-full"
              placeholder="Fullname"
              required
            />
            <label className="label">Phone</label>
            <input
              type="text"
              name="phone"
              className="input w-full"
              placeholder="Phone"
              required
            />
            <label className="label">Phone</label>
            <input
              type="text"
              name="photo"
              className="input w-full"
              placeholder="Photo URL"
              required
            />
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input w-full"
              placeholder="Email"
              required
            />
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input w-full"
              placeholder="Password"
              required
            />
            {errors && (
              <p className="text-red-500 text-sm text-left">{errors}</p>
            )}

            <button className="btn btn-primary mt-4">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
