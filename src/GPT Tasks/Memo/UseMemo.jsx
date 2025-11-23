import React, { useMemo, useState } from 'react'

function UseMemo() {

    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    // function expCalculate(num) {
    //     console.log("Calculating");
    //     for(let i = 0; i< 1000000000; i++){}

    //     return num * 2
    // }
    // const double = expCalculate(count);

    const double = useMemo(() => {
        console.log("Calculating");
        for(let i = 0; i < 1000000000; i++){""}  
        return count * 2;
    }, [count])

  return (
    <div>
        <h2>Count: {count}</h2>
        <h2>Double: {double}</h2>
        <button onClick={() => setCount((c) => c + 1)}>Increase Count</button>
         <input
            placeholder='Type anything'
            value={text}
            onChange={(e) => setText(e.target.value)}
         />
    </div>
  )
}

export default UseMemo