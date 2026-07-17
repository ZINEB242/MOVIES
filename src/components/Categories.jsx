import MovieCard from "./MovieCard";
import movies from "../data/movies";

function Categories(){

    return(

        <section className="container py-5">

            <h5 className="category-subtitle">
            MOVIE COLLECTION
        </h5>

            <div className="row">

                {movies.map((movie)=>(
                    <MovieCard
    key={movie.id}
    title={movie.title}
    image={movie.poster}
    description={movie.genre}
/>
                ))}

            </div>

        </section>

    )

}

export default Categories;