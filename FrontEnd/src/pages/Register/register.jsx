import { useState } from 'react';
import './register.css';
import { useNavigate } from 'react-router-dom';
import Footer from '../../components/Footer/Footer';

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [address, setAddress] = useState("");
  const [postalcode, setPostalcode] = useState("");
  const [phonenumber, setPhonenumber] = useState("");
  const [registerData, setRegisterData] = useState();

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const userRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3000/api/user/register', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstname: firstname,
          lastname: lastname,
          address: address,
          postalcode: postalcode,
          phonenumber: phonenumber,
          email: email,
          password: password
        })
      });

      const data = await response.json();
      setRegisterData(data);
      if (data.status === "true" || data.status === true) {
        alert(data.message);
        navigate('/login');
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error("Error occurred during registration:", err);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <div className="register-container d-flex justify-content-center align-items-center flex-grow-1 py-5">
        <div className="card register-card p-4 shadow-lg border-0 rounded-4">
          <h2 className="text-center mb-4 fw-bold text-success">Create Account</h2>

          <form onSubmit={userRegister}>
            {/* First Name */}
            <div className="mb-3">
              <input
                type="text"
                required
                className="form-control rounded-pill py-2.5 px-3"
                placeholder="First Name"
                onChange={(e) => setFirstname(e.target.value)}
              />
            </div>
            {/* Last Name */}
            <div className="mb-3">
              <input
                type="text"
                required
                className="form-control rounded-pill py-2.5 px-3"
                placeholder="Last Name"
                onChange={(e) => setLastname(e.target.value)}
              />
            </div>

            {/* Address */}
            <div className="mb-3">
              <input
                type="text"
                required
                className="form-control rounded-pill py-2.5 px-3"
                placeholder="Address"
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            {/* Postal Code */}
            <div className="mb-3">
              <input
                type="text"
                required
                className="form-control rounded-pill py-2.5 px-3"
                placeholder="Postal Code"
                onChange={(e) => setPostalcode(e.target.value)}
              />
            </div>

            {/* Phone Number */}
            <div className="mb-3">
              <input
                type="text"
                required
                className="form-control rounded-pill py-2.5 px-3"
                placeholder="Phone Number"
                onChange={(e) => setPhonenumber(e.target.value)}
              />
            </div>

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

            {/* Button */}
            <button type='submit' className="btn btn-success w-100 rounded-pill py-2.5 fw-semibold text-white shadow-sm mb-3">
              Create
            </button>

            {/* Sign In link */}
            <p className="text-center mb-0 small text-muted">
              Already have an account?{" "}
              <a href="#" className="fw-semibold text-success text-decoration-none" onClick={() => navigate("/login")}>
                Sign In
              </a>
            </p>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
