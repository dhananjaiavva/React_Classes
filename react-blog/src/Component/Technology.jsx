import React from 'react'
import Data from '../Data';

const Technology = () => {

  const TechnologyData = Data.filter((item) => item.category === "Technology");

  return (
    <div>
      {TechnologyData.map((tech) => (
        <>
          <h1>{tech.title}</h1>
          <img src={tech.img_url} />
          <p>{tech.rating}</p>
        </>
      ))}
    </div>
  )
}

export default Technology
