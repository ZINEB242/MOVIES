import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar">

      <div className="container">

        {/* Logo */}

        <a className="navbar-brand" href="#">
          <img
            src={logo}
            alt="Movies Logo"
            className="logo-img"
          />
        </a>

        {/* Mobile Button */}

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}

        <div
          className="collapse navbar-collapse"
          id="navbarMenu"
        >

          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <a className="nav-link" href="#">
                Home
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                Movies
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                Series
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                Trending
              </a>
            </li>

          </ul>

          {/* Right Icons */}

          <div className="d-flex align-items-center navbar-icons">

            <i className="bi bi-search nav-icon"></i>

            <i className="bi bi-person-circle nav-icon ms-4"></i>

          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;