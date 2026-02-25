import React, { useState } from "react";

export default function Explain() {
  // form state → stores user input values
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  // errors state → stores validation error messages
  const [errors, setErrors] = useState({});

  // success state → shows success message after valid submission
  const [success, setSuccess] = useState(false);

  // ---------------- VALIDATION FUNCTION ----------------
  // This function checks each field and returns error message (if any)
  const validate = (name, value) => {
    let message = ""; // default no error

    // Email validation
    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // checks proper email format

      if (!value)
        message = "Email is required"; // empty check
      else if (!emailRegex.test(value)) message = "Invalid email format"; // format check
    }

    // Strong password validation
    if (name === "password") {
      // Must contain:
      // 1 uppercase letter
      // 1 number
      // 1 special character
      // Minimum 6 characters
      const strongPassword = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

      if (!value) message = "Password is required";
      else if (!strongPassword.test(value))
        message = "Password must contain uppercase, number & special character";
    }

    // Confirm password validation
    if (name === "confirmPassword") {
      if (!value) message = "Please confirm password";
      else if (value !== form.password) message = "Passwords do not match"; // match check
    }

    return message; // return error message (or empty string if valid)
  };

  // ---------------- HANDLE INPUT CHANGE ----------------
  // Runs every time user types
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Update form values
    setForm({ ...form, [name]: value });

    // Real-time validation → validates the field while typing
    setErrors({
      ...errors,
      [name]: validate(name, value),
    });

    // Hide success message if user starts typing again
    setSuccess(false);
  };

  // ---------------- CHECK IF FORM IS VALID ----------------
  // Form is valid only if:
  // 1. All fields are filled
  // 2. No error messages exist
  const isFormValid =
    form.email &&
    form.password &&
    form.confirmPassword &&
    !errors.email &&
    !errors.password &&
    !errors.confirmPassword;

  // ---------------- HANDLE SUBMIT ----------------
  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload

    if (!isFormValid) return; // stop if form is invalid

    setSuccess(true); // show success message

    // Reset form fields
    setForm({ email: "", password: "", confirmPassword: "" });

    // Clear errors
    setErrors({});
  };

  // ---------------- UI ----------------
  return (
    <form onSubmit={handleSubmit}>
      {/* Email Input */}
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange} // triggers real-time validation
      />
      {errors.email && <p>{errors.email}</p>}

      {/* Password Input */}
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />
      {errors.password && <p>{errors.password}</p>}

      {/* Confirm Password Input */}
      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={form.confirmPassword}
        onChange={handleChange}
      />
      {errors.confirmPassword && <p>{errors.confirmPassword}</p>}

      {/* Submit button disabled until form is valid */}
      <button type="submit" disabled={!isFormValid}>
        Submit
      </button>

      {/* Success Message */}
      {success && <p>Form validated and submitted successfully ✅</p>}
    </form>
  );
}
