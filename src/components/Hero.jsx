import hero from "../assets/hero.jpg";

const heroMovie = {
  title: "INCEPTION",
  tagline: "TOP MOVIE",
  description:
    "A skilled thief who steals secrets through dream-sharing technology is offered a chance to erase his criminal past by planting an idea into the mind of a powerful CEO.",

  genre: "Sci-Fi • Action • Thriller",
  duration: "2h 28m",
  director: "Christopher Nolan",
  rating: "8.8",
  reviews: "1.8M Reviews",

  poster: hero,
};

function Hero() {
  return (
    <section className="hero">

      <div className="container">

        <div className="row align-items-center min-vh-100">

          {/* LEFT SIDE */}

          <div className="col-lg-6 hero-content">

            <h5 className="top-title">
              {heroMovie.tagline}
            </h5>

            <h1>
              {heroMovie.title}
            </h1>

            <div className="rating">
              ⭐⭐⭐⭐⭐
              <span>{heroMovie.rating}/10</span>
            </div>

            <div className="movie-meta">

              <span>🎬 {heroMovie.genre}</span>

              <span>⏱ {heroMovie.duration}</span>

              <span>🎥 {heroMovie.director}</span>

            </div>

            <p className="hero-description">
              {heroMovie.description}
            </p>

            <div className="hero-buttons">

              <button className="btn btn-danger">
                ▶ Watch Now
              </button>

              <button className="btn btn-outline-light">
                ⓘ Learn More
              </button>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="col-lg-6 hero-right">


          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;