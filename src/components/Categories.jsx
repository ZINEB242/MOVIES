// import MovieCard from "./MovieCard";
// import movies from "../data/movies";

// function Categories(){

//     return(

//         <section className="container py-5">

//             <h5 className="category-subtitle">
//             MOVIE COLLECTION
//         </h5>

//             <div className="row">

//                 {movies.map((movie)=>(
//                     <MovieCard
//     key={movie.id}
//     title={movie.title}
//     image={movie.poster}
//     description={movie.genre}
// />
//                 ))}

//             </div>

//         </section>

//     )

// }

// export default Categories;

import MovieCard from "./MovieCard";
import movies from "../data/movies";

function Categories() {
  return (
    <section className="container py-5">

      <div className="text-center mb-5">

        <h5 className="category-subtitle">
          MOVIE COLLECTION
        </h5>

        <h2 className="category-title">
          Explore Our Best Movies
        </h2>

        <p className="category-text">
          Discover the most popular Action, Drama, Sci-Fi and Thriller movies.
        </p>

      </div>

      <div className="row">

        {movies.map((movie) => (

          <MovieCard
            key={movie.id}
            title={movie.title}
            image={movie.poster}
            year={movie.year}
            genre={movie.genre}
            director={movie.director}
            rating={movie.rating}
            duration={movie.duration}
          />

        ))}

      </div>

    </section>
  );
}

export default Categories;