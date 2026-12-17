import { Link } from "react-router-dom";
import { useState } from "react";

function SignUp() {
  return (
    <div className="auth-container">
      <h1>Create Account</h1>

      <form>
        <div>
          <label>Full Name</label>
          <input type="text" placeholder="Enter your full name" required />
        </div>

        <div>
          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />
        </div>

        <div>
          <label>Password</label>
          <input type="password" placeholder="Create a password" required />
        </div>

        <div>
          <label>Confirm Password</label>
          <input type="password" placeholder="Confirm your password" required />
        </div>

        <button type="submit">Sign Up</button>

        <p>Already have an account? <a href="#">Login</a></p>
      </form>
    </div>
  );
}

export default SignUp;