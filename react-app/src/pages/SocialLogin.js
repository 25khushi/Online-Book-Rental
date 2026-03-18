import React, { useState } from "react";
import { useLocation, useNavigate, useParams, Link } from "react-router-dom";
import { Validator } from "../utils/validator";
import { loginWithProvider } from "../utils/auth";

const providerMeta = {
  google: { title: "Sign in with Google", icon: "fab fa-google", btnClass: "btn-google" },
  facebook: { title: "Sign in with Facebook", icon: "fab fa-facebook-f", btnClass: "btn-facebook" },
  github: { title: "Sign in with GitHub", icon: "fab fa-github", btnClass: "btn-github" },
};

const SocialLogin = () => {
  const { provider } = useParams();
  const meta = providerMeta[provider] || providerMeta.google;
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!Validator.isNotEmpty(formData.email)) return setError("Email is required");
    if (!Validator.isValidEmail(formData.email)) return setError("Please enter a valid email");
    if (!Validator.isNotEmpty(formData.password)) return setError("Password is required");
    if (!Validator.isValidPassword(formData.password)) return setError("Password must be at least 6 characters");

    loginWithProvider(provider, { email: formData.email });
    alert("Login successful!");
    navigate(location.state?.from || "/");
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <h2>
          <i className={`${meta.icon} me-2`}></i>
          {meta.title}
        </h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
            />
            <label htmlFor="email">
              <i className="fas fa-envelope me-2"></i>Email address
            </label>
          </div>

          <div className="form-floating mb-2">
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
            />
            <label htmlFor="password">
              <i className="fas fa-lock me-2"></i>Password
            </label>
          </div>

          {error && (
            <div id="error-message" className="text-danger mb-3">
              {error}
            </div>
          )}

          <div className="d-grid mb-2">
            <button type="submit" className={`btn social-btn ${meta.btnClass}`}>
              <i className={`${meta.icon} me-2`}></i>Continue
            </button>
          </div>

          <div className="text-center small mt-2">
            <Link to="/login">Back to login</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SocialLogin;

