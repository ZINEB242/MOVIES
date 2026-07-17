import hero from "../assets/hero.jpg";

// function Hero() {
//   return (
//     <section className="hero">

//       <div className="container">

//         <div className="row align-items-center min-vh-100">

//           <div className="col-lg-6">

//             <h5 className="top-title">
//               TOP MOVIE
//             </h5>

//             <h1>
//               Avengers Endgame
//             </h1>

//             <p>
//               The Avengers assemble one final time to defeat Thanos and save the universe.
//             </p>

//             <button className="btn btn-danger me-3">
//               Watch Now
//             </button>

//             <button className="btn btn-outline-light">
//               Learn More
//             </button>

//           </div>

//           <div className="col-lg-6 text-center">

//             <img
//               src={hero}
//               className="img-fluid hero-img"
//               alt="Hero"
//             />

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }
const heroMovie = {
  id: 1,
  title: "Inception",
  tagline: "Your mind is the scene of the crime.",
  year: 2010,
  genre: "Sci-Fi, Action",
  duration: "2h 28m",
  rating: 8.8,
  director: "Christopher Nolan",
  description:
    "A skilled thief who steals secrets through dream-sharing technology is offered a chance to erase his criminal past by planting an idea into the mind of a powerful CEO.",
  backgroundImage:
    "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
  poster:
    "https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg",
};
export default Hero;