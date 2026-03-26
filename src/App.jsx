import React, { useState } from 'react'
import { Button } from 'react-bootstrap';
import NavBar from './components/NavBar';
import { Route, Routes } from 'react-router-dom';
import Movies from './pages/Movies';
import { moviesData } from './Data';
import Trailer from './pages/Trailer';

const App = () => {
  const [movies, setMovies] = useState(moviesData);
  return (
    <div>
      <NavBar />
      <Routes>
        <Route path='/' element={ <Movies movies={movies} /> } />
        <Route path='/trailer/:id' element={ <Trailer /> } />
      </Routes>
    </div>
  );
}

export default App