import React, { useCallback, useMemo, useState } from 'react'
import StatsCard from './StatsCard'

function ParentDashboard() {

    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    console.log("Parent Rendered");

    // const handleAdd = () => {
    //     setCount((c) => c + 1);
    // }

    const handleAdd = useCallback(() => {
        setCount((c) => c + 1)
    },[])

//     const total = () => {
//     console.log("Running heavy Calculation...");
//     let result = 0;
//     for(let i = 0; i < 1000000000; i++){
//         result += count;
//     }
//     return result;
// }

   const total = useMemo(() => {
        console.log("Running heavy Calculation...");
        let result = 0;
        for(let i = 0; i < 1000000000; i++){
            result += count;
        }
        return result;
    }, [count])
    

  return (
   <div
      style={{
        fontFamily: "Arial",
        textAlign: "center",
        marginTop: "50px",
      }}
    >
      <h2>Optimized Dashboard</h2>
      <h3>Count: {count}</h3>
      <p>Heavy computation Result: {total}</p>

      <button onClick={handleAdd}>Increment</button>
      <br /> <br />
      <input type="text"
        placeholder='Enter anything'
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <StatsCard count={count} onAdd={handleAdd} />
    </div>
  )
}

export default ParentDashboard