import { useState, useContext } from 'react';
import './login.css';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import Footer from '../../components/Footer/Footer';
import Header from '../../components/Header/Header';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userData, setUserData] = useState("");
  const { loginUser } = useContext(CartContext);
  const navigate = useNavigate();

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const userLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/api/user/login", {
        method: 'POST',
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          pass: password
        })
      });

      const data = await response.json();
      setUserData(data);
      if (data.status) {
        alert(data.message);
        loginUser(data.user);
        // Redirect admin users to the admin panel
        if (data.user.password === 'admin123') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      <div className="login-container d-flex justify-content-center align-items-center flex-grow-1 py-5">
        <div className="card login-card p-4 shadow-lg border-0 rounded-4">
          <h2 className="text-center mb-4 fw-bold text-success">Sign In</h2>

          <form onSubmit={userLogin}>
            {/* Email */}
            <div className="mb-3">
              <input
                type="email"
                required
                className="form-control rounded-pill py-2.5 px-3"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password */}
            <div className="mb-3 position-relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                className="form-control rounded-pill py-2.5 px-3"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
              />

              <span className="eye-icon" onClick={togglePassword} style={{ cursor: 'pointer', position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }}>
                {showPassword ? <i className="bi bi-eye-slash"></i> : <i className="bi bi-eye"></i>}
              </span>
            </div>

            {/* Note: Removed Remember me and Forget Password link */}

            {/* Button */}
            <button type='submit' className="btn btn-success w-100 rounded-pill py-2.5 fw-semibold text-white shadow-sm mb-3">
              Login
            </button>

            {/* Register */}
            <p className="text-center mb-0 small text-muted">
              Don’t have an account?{" "}
              <a href="#" className="fw-semibold text-success text-decoration-none" onClick={() => navigate("/register")}>
                Register
              </a>
            </p>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
