import { useState } from "react";
import "./App.css";

function App() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = () => {
    setError("");

    if (step === 1) {
      if (!formData.name || !formData.email) {
        setError("Please fill all fields!");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        setError("Please enter a valid email!");
        return;
      }
    }

    if (step === 2) {
      if (!formData.password || !formData.confirmPassword) {
        setError("Please fill all fields!");
        return;
      }

      if (formData.password.length < 6) {
        setError("Password must be at least 6 characters!");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match!");
        return;
      }
    }

    setStep(step + 1);
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  // Success Page
  if (submitted) {
    return (
      <div className="container">
        <div className="form-box success-box">
          <div className="success-icon">✓</div>
          <h1>Thank You for Registration!</h1>
          <p>You have registered successfully.</p>
          <p>Welcome, {formData.name}!</p>
        </div>

        <footer>Made by Atul Sharma</footer>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="form-box">
        <h1>Registration Form</h1>
        <p>Complete all 3 steps to register</p>

        {/* Progress Indicator */}
        <div className="progress">
          {[1, 2, 3].map((number) => (
            <div
              key={number}
              className={`circle ${step >= number ? "active" : ""}`}
            >
              {number}
            </div>
          ))}
        </div>

        <div className="progress-line">
          <div
            className="progress-fill"
            style={{ width: `${((step - 1) / 2) * 100}%` }}
          ></div>
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div>
            <h2>Personal Details</h2>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
        )}

        {step === 2 && (
          <div>
            <h2>Account Details</h2>

            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
              />
              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "🙈" : "👁"}
              </span>
            </div>

            <div className="password-field">
              <input
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              <span onClick={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? "🙈" : "👁"}
              </span>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="review">
            <h2>Review Details</h2>

            <p>
              <strong>Name:</strong> {formData.name}
            </p>
            <p>
              <strong>Email:</strong> {formData.email}
            </p>
            <p>
              <strong>Password:</strong> ••••••••
            </p>
          </div>
        )}

        {error && <p className="error">{error}</p>}

        {/* Buttons */}
        <div className="buttons">
          {step > 1 && (
            <button
              className="previous"
              onClick={() => {
                setError("");
                setStep(step - 1);
              }}
            >
              Previous
            </button>
          )}

          {step < 3 ? (
            <button className="next" onClick={handleNext}>
              Next
            </button>
          ) : (
            <button className="next" onClick={handleSubmit}>
              Submit
            </button>
          )}
        </div>

        <footer>Made by Atul Sharma</footer>
      </div>
    </div>
  );
}

export default App;
