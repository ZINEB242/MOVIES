function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">

      <div className="container">

        <a className="navbar-brand logo" href="#">
          MOVIES
        </a>
{/* logo.png */}
        <ul className="navbar-nav ms-auto">

          <li className="nav-item">
            <a className="nav-link active-nav" href="#">
              Home
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link" href="#">
              Movies
            </a>
          </li>

        </ul>

      </div>

    </nav>
  );
}

export default Navbar;
