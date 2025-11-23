import React, { memo, useEffect } from 'react'

const ChildComp = ({count, onclick}) => {

    useEffect(() => {
        console.log(`Child component rendered`);
        
    })

  return (
    <div>
        <p>{count}</p>
        <button onClick={onclick}>Child++</button>
    </div>
  )
}

export default memo(ChildComp)