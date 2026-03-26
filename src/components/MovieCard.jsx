import React from "react";
import { Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";


const MovieCard = ({ movie }) => {
    const navigate = useNavigate()
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img
        className="p-2"
        style={{ height: "20rem", objectFit: "cover" }}
        variant="top"
        src={movie.posterUrl}
      />
      <Card.Body>
        <Card.Title>{movie.title}</Card.Title>
        <Card.Text
          className="border rounded p-3"
          style={{ height: "6rem", overflow: "scroll" }}
        >
          {movie.description}
        </Card.Text>
        <div>
          <span>Rate: {movie.rate} / 5</span>
        </div>
        <div className="d-flex justify-content-between my-2 align-items-center">
          <Button onClick={()=> navigate(`/trailer/${movie.id}`)} variant="dark">Watch trailer</Button>
          <Button variant="outline-dark">Description</Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
