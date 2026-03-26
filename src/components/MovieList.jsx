import React from 'react'
import MovieCard from './MovieCard'

const MovieList = ({movies}) => {
  return (
    <div className='container d-flex flex-wrap py-5 justify-content-center gap-5'>
        {
            movies.map((movie) => (
                <MovieCard movie={movie} key={movie.id} />
            ))
        }
    </div>
  )
}

export default MovieList