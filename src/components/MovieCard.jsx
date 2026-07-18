function MovieCard(props){

    return(

        <div className="col-lg-4 mb-4">

            <div className="card h-100">

                <img
                src={props.image}
                className="card-img-top"
                />

                <div className="card-body">

                    <h4>{props.title}</h4>

                    <p>{props.description}</p>

                    <button className="btn btn-danger">
                        Watch Now !
                    </button>

                </div>

            </div>

        </div>

    )

}

export default MovieCard;