import hero from "../assets/hero.png";

function Hero() {
  return (
    <section className="hero">

      <div className="container">

        <div className="row align-items-center min-vh-100">

          <div className="col-lg-6">

            <h5 className="top-title">
              TOP MOVIE
            </h5>

            <h1>
              Avengers Endgame
            </h1>

            <p>
              The Avengers assemble one final time to defeat Thanos and save the universe.
            </p>

            <button className="btn btn-danger me-3">
              Watch Now
            </button>

            <button className="btn btn-outline-light">
              Learn More
            </button>

          </div>

          <div className="col-lg-6 text-center">

            <img
              src={hero}
              className="img-fluid hero-img"
              alt="Hero"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;