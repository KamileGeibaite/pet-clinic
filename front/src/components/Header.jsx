import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserContext } from "../contexts/UserContext";

const API_URL = import.meta.env.VITE_API_URL;

function Header() {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await axios.post(`${API_URL}/auth/logout`, {}, { withCredentials: true });
    } catch (err) {
    } finally {
      setUser(null);
      navigate("/");
    }
  };

  return (
    <div className="header">
      <div className="header__inner">
        <Link className="header__title" to="/">
         Pets Clinic
        </Link>

        <div className="header__right">
          {!user ? (
            <Link className="header__link" to="/login">
              Login
            </Link>
          ) : (
            <>
              <span className="header__user">
                {user.username} ({user.role})
              </span>
              <button className="btn btn--light" onClick={logout}>
                Logout
              </button>
              <Link className="header__link" to="/dashboard">
                Appointments
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;