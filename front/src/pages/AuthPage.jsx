import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";
import Header from "../components/Header";

const API_URL = import.meta.env.VITE_API_URL;

function AuthPage() {
  const [showSignup, setShowSignup] = useState(false);
  const [error, setError] = useState("");

  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

 
  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
  } = useForm();

  
  const {
    register: registerSignup,
    handleSubmit: handleSignupSubmit,
    reset: resetSignup,
    formState: { errors: signupErrors },
  } = useForm();

  const login = async (data) => {
    try {
      setError("");
      const res = await axios.post(`${API_URL}/auth/login`, data, {
        withCredentials: true,
      });
      setUser(res.data.data);
      navigate("/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
    }
  };

  const signup = async (data) => {
    try {
      setError("");
      await axios.post(`${API_URL}/auth/signup`, data, {
        withCredentials: true,
      });
      resetSignup();
      setShowSignup(false);
    } catch (err) {
      setError(err?.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="page">
      <Header />

      <div className="container">
        <div className="card">
          <h2 className="card__title">Login</h2>

          {error && <div className="alert alert--error">{error}</div>}

          <form className="form" onSubmit={handleLoginSubmit(login)}>
            <div className="form__row">
              <label className="label">Email</label>
              <input
                className="input"
                type="email"
                {...registerLogin("email", { required: "Email is required" })}
              />
              {loginErrors.email && (
                <p className="fieldError">{loginErrors.email.message}</p>
              )}
            </div>

            <div className="form__row">
              <label className="label">Password</label>
              <input
                className="input"
                type="password"
                {...registerLogin("password", {
                  required: "Password is required",
                })}
              />
              {loginErrors.password && (
                <p className="fieldError">{loginErrors.password.message}</p>
              )}
            </div>

            <button className="btn btn--primary" type="submit">
              Login
            </button>
          </form>

          <p className="switchText">
            Don't have an account?{" "}
            <button
              type="button"
              className="linkBtn"
              onClick={() => setShowSignup((v) => !v)}
            >
              Sign up
            </button>
          </p>

          {showSignup && (
            <div className="signupBox">
              <h3 className="signupTitle">Sign up</h3>

              <form className="form" onSubmit={handleSignupSubmit(signup)}>
                <div className="form__row">
                  <label className="label">Username</label>
                  <input
                    className="input"
                    type="text"
                    {...registerSignup("username", {
                      required: "Username is required",
                    })}
                  />
                  {signupErrors.username && (
                    <p className="fieldError">{signupErrors.username.message}</p>
                  )}
                </div>

                <div className="form__row">
                  <label className="label">Email</label>
                  <input
                    className="input"
                    type="email"
                    {...registerSignup("email", {
                      required: "Email is required",
                    })}
                  />
                  {signupErrors.email && (
                    <p className="fieldError">{signupErrors.email.message}</p>
                  )}
                </div>

                <div className="form__row">
                  <label className="label">Password</label>
                  <input
                    className="input"
                    type="password"
                    {...registerSignup("password", {
                      required: "Password is required",
                    })}
                  />
                  {signupErrors.password && (
                    <p className="fieldError">{signupErrors.password.message}</p>
                  )}
                </div>

                <button className="btn btn--primary" type="submit">
                  Create account
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthPage;