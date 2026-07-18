import { useState } from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

function Navbar() {

  const [searchOpen, setSearchOpen] = useState(false);

  return (

    <nav className="navbar navbar-expand-lg custom-navbar">

      <div className="container">

        <Link to="/" className="navbar-brand">
          <img src={logo} className="logo-img" alt="Logo" />
        </Link>

        <ul className="navbar-nav mx-auto">

          <li className="nav-item">
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/movies" className="nav-link">
              Movies
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/series" className="nav-link">
              Series
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/trending" className="nav-link">
              Trending
            </Link>
          </li>

        </ul>

        <div className="search-box">

          <input
            type="text"
            placeholder="Search movie..."
            className={searchOpen ? "search-input active" : "search-input"}
          />

          <i
            className="bi bi-search nav-icon"
            onClick={() => setSearchOpen(!searchOpen)}
          ></i>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;