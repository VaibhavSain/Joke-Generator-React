import React, { useState } from 'react'

function Joke() {
  const [joke, setJoke] = useState('');

  let fetchApi = () => {
    fetch("https://sv443.net/jokeapi/v2/joke/Programming?type=single")
      .then((res) => res.json()).then((data) => {
        setJoke(data.joke);
      })

  }
  return (
    <div>
      <button onClick={fetchApi} >Click to Generate a Joke</button>
      <p>{joke}</p>
    </div>
  )
}

export default Joke