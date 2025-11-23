import React, { useContext } from 'react'
import { InputContext } from './ContextExample'

function Home() {
    const {input} = useContext(InputContext);
  return (
    <div>
        <p>
        Text:{input}
        </p>
    </div>
  )
}

export default Home