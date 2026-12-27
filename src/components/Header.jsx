import { NavLink } from "react-router-dom";
import logo from "../assets/logo-red.svg";

function Header() {
  return (
    <header>
      <NavLink to="/">
        <img src={logo} alt="Kasa - Home" />
      </NavLink>

      <nav aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}

export default Header;
