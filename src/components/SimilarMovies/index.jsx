
import './index.css'

const SimilarMovies = props => {
  const {movieDetails} = props
  const {title, posterPath} = movieDetails

  return (
    <li className="similar-movie-item">
      <img
        src={`https://image.tmdb.org/t/p/w500${posterPath}`}
        alt={title}
        className="similar-movie-image"
      />

      <p className="similar-movie-title">{title}</p>
    </li>
  )
}

export default SimilarMovies