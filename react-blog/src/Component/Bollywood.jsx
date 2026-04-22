import React from 'react'
import Data from '../Data';

const Bollywood = () => {

  const BollywoodData = Data.filter((item) => item.category === "Bollywood");

  return (
    <div>
      {BollywoodData.map((bolly_data) => (
        <>
          <h1>{bolly_data.title}</h1>
          <img src={bolly_data.img_url} />
          <p><b><u><i>Rating</i></u></b>: {bolly_data.rating}</p>
        </>
      ))}
    </div>
  )
}

export default Bollywood
