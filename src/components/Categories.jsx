import MovieCard from "./MovieCard";
import movies from "../data/movies";

function Categories(){

    return(

        <section className="container py-5">

            <h2 className="mb-5">
                Drama
            </h2>

            <div className="row">

                {movies.map((movie)=>(
                    <MovieCard
                        key={movie.id}
                        title={movie.title}
                        image={movie.image}
                        description={movie.description}
                    />
                ))}

            </div>

        </section>

    )

}

export default Categories;