import hero from "../assets/hero.jpg";

const heroMovie = {
  poster: hero,
  title: "Inception",
  description:
    "A skilled thief who steals secrets through dream-sharing technology...",
  
};

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="row align-items-center min-vh-100">

          <div className="col-lg-6">
            <h5 className="top-title">TOP MOVIE</h5>

            <h1>{heroMovie.title}</h1>

            <p>{heroMovie.description}</p>

            <button className="btn btn-danger me-3">
              Watch Now
            </button>

            <button className="btn btn-outline-light">
              Learn More
            </button>
          </div>

          <div className="col-lg-6 text-center">
            <img
              src={heroMovie.poster}
              className="img-fluid hero-img"
              alt={heroMovie.title}
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;