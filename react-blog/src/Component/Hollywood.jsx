import React from 'react'
import Data from '../Data';

const Hollywood = () => {

  const HollywoodData = Data.filter((item) => item.category === "Hollywood");

  return (
    <div>
      {HollywoodData.map((holly_data) => (
        <>
          <h1>{holly_data.title}</h1>
          <img src={holly_data.img_url} />
          <p><b><u><i>Rating</i></u></b>: {holly_data.rating}</p>
        </>
      ))}
    </div>
  )
}

export default Hollywood
