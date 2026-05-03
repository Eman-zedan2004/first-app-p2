import { Link, NavLink } from "react-router-dom";
import "./Header.css";
import { FaRegSun, FaRegMoon } from "react-icons/fa6";
import '../theme.css'; 
import { useContext } from "react";
import Data from '../context/Data';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/Config';

export default function Header() {
  const {theme, changeTheme} = useContext(Data);
  const [user, loading, error] = useAuthState(auth);
  return (
    <header className="header comp">
      <h1><Link to="/">Web Dev Roadmap</Link></h1>
      <button className="theme" onClick={() => {
        changeTheme(theme === "light" ? "dark" : "light")
      }}>{theme === "light" ? <FaRegMoon /> : <FaRegSun />}</button>
      <ul className="flex">
        {!user && <li className="main-list">
          <NavLink className="main-link" to="/Signin">
            Sign In
          </NavLink>
        </li>}
        {!user && <li className="main-list">
          <NavLink className="main-link" to="/Signup">
            Sign Up
          </NavLink>
        </li>}
        <li className="main-list">
          <NavLink className="main-link" to="/Basic">
            Basics
          </NavLink>
        </li>
        <li className="main-list">
          <NavLink className="main-link" to="/Framework">
            Frameworks
          </NavLink>
        </li>
        <li className="main-list">
          <NavLink className="main-link" to="/Tips">
            Tips
          </NavLink>
        </li>
      </ul>
    </header>
  );
}