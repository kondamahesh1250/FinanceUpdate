import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const { token, role, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <div className="navbar-logo">Finance Dashboard</div>

      <div className="navbar-links">
        {token && (
          <>
            <Link to="/dashboard">Dashboard</Link>

            {(role === "analyst" || role === "admin") && (
              <Link to="/records">Records</Link>
            )}
          </>
        )}
      </div>

      <div className="navbar-auth">
        {token ? (
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        ) : (
          <>
            <Link to="/">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
