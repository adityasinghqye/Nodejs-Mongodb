import React, { useEffect, useState } from 'react'

function App() {
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(()=>{
    fetch("http://localhost:3000/movies")
    .then(res => res.json())
    .then(data => setMovie(data))
    .then(()=>setLoading(false))
    .catch(err => console.log(err))
  }, [])
  console.log(movie)
  return (
    <>
      { loading ? (
        <h2>Loading...</h2>
      ):(
        <>
          <h2>Movie Data</h2>
          <h3>Title: {movie.Title}</h3>
          <h3>Year: {movie.Year}</h3>
          <h3>Rated: {movie.Rated}</h3>
          <h3>Released: {movie.Released}</h3>
          <img src={movie.Poster} alt="" />
        </>
      )}
    </>
  )
}

export default App