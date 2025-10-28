import React, { use, useRef, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { useLocation, useNavigate } from "react-router";

const Login = () => {
  const { signIn, forgetPassword } = use(AuthContext);
  const emailRef = useRef();

  const location = useLocation();
  const navigate = useNavigate();
  const handelSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;

    const password = form.password.value;
    signIn(email, password).then((res) => {
      navigate(`${location.state ? location.state : "/"}`);
      474;
    });
  };
  //forgetP Password
  const handelForgetPassword = () => {
    forgetPassword(emailRef.current.value)
      .then(() => {
        // Password reset email sent!
        console.log("Password reset email sent!");

        // ..
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage);

        // ..
      });
  };
  return (
    <>
      <form onSubmit={handelSubmit}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend">Login</legend>

          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            placeholder="Email"
            name="email"
            ref={emailRef}
          />

          <label className="label">Password</label>
          <input
            type="password"
            className="input"
            placeholder="Password"
            name="password"
          />
          <p
            onClick={handelForgetPassword}
            className="text-primary cursor-alias"
          >
            Forget Pasword?
          </p>

          <button className="btn btn-neutral mt-4">Login</button>
        </fieldset>
      </form>
    </>
  );
};

export default Login;
