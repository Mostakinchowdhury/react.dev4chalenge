/*Challenge 1 of 4: Complete the gallery
When you press “Next” on the last sculpture, the code crashes. Fix the logic to prevent the crash. You may do this by adding extra logic to event handler or by disabling the button when the action is not possible.

After fixing the crash, add a “Previous” button that shows the previous sculpture. It shouldn’t crash on the first sculpture.*/

import { useState } from 'react'
import { sculptureList } from '../assets/data1'

export default function Gallery() {
  const [index, setIndex] = useState(0)
  const [showMore, setShowMore] = useState(false)

  function handleNextClick() {
    setIndex(index + 1)
  }
  function handlepreviousClick() {
    setIndex((pre) => pre - 1)
  }

  function handleMoreClick() {
    setShowMore(!showMore)
  }

  let sculpture = sculptureList[index]
  return (
    <>
      {index > 0 && <button onClick={handlepreviousClick}>Previous</button>}
      {index < sculptureList.length - 1 && <button onClick={handleNextClick}>Next</button>}
      <h2>
        <i>{sculpture.name} </i>
        by {sculpture.artist}
      </h2>
      <h3>
        ({index + 1} of {sculptureList.length})
      </h3>
      <button
        onClick={handleMoreClick}
        className="p-2 rounded-md bg-gray-400 border-2 my-2 text-black"
      >
        {showMore ? 'Hide' : 'Show'} details
      </button>
      <br />
      {showMore && <p>{sculpture.description}</p>}
      <img src={sculpture.url} alt={sculpture.alt} />
    </>
  )
}
