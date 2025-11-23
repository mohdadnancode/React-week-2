import React, { memo, useEffect } from 'react'

function StatsCard({ count, onAdd }) {

    useEffect(() => {
        console.log("Child component rendered");
        
    })

  return (
    <div>
        <h4>Stats Card</h4>
        <p>Child Count: {count}</p>
        <button onClick={onAdd}>Add from chlid</button>
    </div>
  )
}

export default memo(StatsCard);