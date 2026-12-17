import styles from "./Login.module.css";
import {Link} from "react-router-dom";
function Login() {
  return (
    <div className="auth-container">
      <h1>Login</h1>

      <form>
        <div>
          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />
        </div>

        <div>
          <label>Password</label>
          <input type="password" placeholder="Enter your password" required />
        </div>

        <button type="submit">Login</button>

        <link to =""></link>
        <p>Don't have an account? <a href="#">Sign Up</a></p>
      </form>
    </div>
  );
}

export default Login;