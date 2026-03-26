import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { moviesData } from '../Data'
import { Button } from 'react-bootstrap'
import { IoIosArrowBack } from 'react-icons/io'

const Trailer = () => {
    const navigate = useNavigate()
    const {id} = useParams()
    const [movie, setMovie] = useState({})
    useEffect(() => {
      const foundMovie = moviesData.find(movie=> movie.id === Number(id))
      setMovie(foundMovie)
    }, [id])

  return (
    <div className="container">
      <Button onClick={()=> navigate(-1)} variant='outline-dark' className="my-3">
        <IoIosArrowBack />
      </Button>
      <iframe
        className="mx-auto d-block my-3 border p-3 rounded"
        width="800"
        height="500"
        src={movie.trailer}
        title={movie.title}
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
    </div>
  );
}

export default Trailer