import React, { useMemo, useCallback, useEffect, useState } from "react";
import ChildComp from "./ChildComp";

function ParentComp() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState("");

  useEffect(() => {
    console.log(`Parent component rendered`);
  })

  // function handleClick(){
  //   setCount((c) => c + 1);
  //   console.log("Function rendered");
    
  // }

  const handleClick = useCallback(() => {
    setCount((c) => c + 1);
    console.log(`function rendered`);
    
  },[])


  function expCalculation(num) {
    console.log("Running epxensive calculation");
    let result = 0;
    for(let i=0;i<1000000000; i++){
      result += num;
    }
    return result;
  }
  const expCalculate = useMemo(() => expCalculation(count), [count])



  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: "0",
        flexDirection: "column",
      }}
    >
      <h2>Count: {count}</h2>
      <p>Expensive Value: {expCalculate}</p>

      <button onClick={handleClick}>Count ++</button>
      <br />
      <br />
      <input
        type="text"
        placeholder="Enter anything"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <ChildComp count={count} onclick={handleClick}/>
    </div>
  );
}

export default ParentComp;
