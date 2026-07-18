// function MovieCard(props){

//     return(

//         <div className="col-lg-4 mb-4">

//             <div className="card h-100">

//                 <img
//                 src={props.image}
//                 className="card-img-top"
//                 />

//                 <div className="card-body">

//                     <h4>{props.title}</h4>

//                     <p>{props.description}</p>

//                     <button className="btn btn-danger">
//                         Watch Now !
//                     </button>

//                 </div>

//             </div>

//         </div>

//     )

// }

// export default MovieCard;

function MovieCard(props) {
  return (
    <div className="col-lg-4 mb-4">

      <div className="card movie-card h-100">

        <img
          src={props.image}
          className="card-img-top"
          alt={props.title}
        />

        <div className="card-body">

          <h3 className="movie-title">
            {props.title}
          </h3>

          <div className="movie-info">

            <span>
              <i className="bi bi-star-fill text-warning me-2"></i>
              {props.rating}
            </span>

            <span>
              <i className="bi bi-film me-2 text-danger"></i>
              {props.genre}
            </span>

          </div>

          <p className="movie-detail">

            <i className="bi bi-camera-reels-fill text-danger me-2"></i>

            <strong>Director:</strong> {props.director}

          </p>

          <p className="movie-detail">

            <i className="bi bi-calendar-event-fill text-danger me-2"></i>

            <strong>Year:</strong> {props.year}

          </p>

          <p className="movie-detail">

            <i className="bi bi-clock-fill text-danger me-2"></i>

            <strong>Duration:</strong> {props.duration}

          </p>

          <button className="btn btn-danger w-100 mt-3">

            <i className="bi bi-play-circle-fill me-2"></i>

            Watch Now

          </button>

        </div>

      </div>

    </div>
  );
}

export default MovieCard;