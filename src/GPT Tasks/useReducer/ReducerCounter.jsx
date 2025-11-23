// import React, { useReducer } from "react";

// // function counterReducer(state, action) {
// //   switch (action.type) {
// //     case "increment":
// //       return { count: state.count + 1 };
// //     case "decrement":
// //       return state.count === 0 ? {count: 0} : { count: state.count - 1 };
// //     case "reset":
// //       return { count: 0 };
// //     default:
// //       return state;
// //   }
// // }

// function counterReducer(state, action) {
//   switch (action.type) {
//     case "increment":
//       return state + 1;
//     case "decrement":
//       return state - 1;
//     case "reset":
//       return 0;
//     default:
//       return state;
//   }
// }


// function ReducerCounter() {
//   // const initialState = { count: 0 };
//   // const [state, dispatch] = useReducer(counterReducer, { count: 0 });
//   const [state, dispatch] = useReducer(counterReducer,0);

//   return (
//     <div
//       style={{
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         flexDirection: "column",
//         height: "100vh",
//         backdropFilter: "blur(5px)",
//         color: "white",
//       }}
//     >
//       {/* <h2>{state.count}</h2> */}
//       <h2>{state}</h2>
//       <div>
//         <button onClick={() => dispatch({ type: "increment" })}>+</button>
//         <button onClick={() => dispatch({ type: "decrement" })}>-</button>
//       </div>
//       <br />
//       <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
//     </div>
//   );
// }

// export default ReducerCounter;


import React, { useReducer } from 'react'

function reducer(state, action){
  switch(action.type){
    case "increment":
      return {...state, count: state.count + 1}
    case "decrement":
      return {...state, count: state.count -1}
    case "reset":
      return {...state, count: 0}
    case "theme":
      return {...state, darkMode: !state.darkMode}
    default:
      return state;
  }
}

function ReducerCounter() {

  const initialState = {count: 0, darkMode: false};
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <div  style={{
        backgroundColor: state.darkMode ? "#111" : "#eee",
        color: state.darkMode ? "#fff" : "#000",
        textAlign: "center",
        height: "100vh",
      }}>
      <h2>{state.count}</h2>
      <button onClick={() => dispatch({type: "increment"})}>+</button>
      <button onClick={() => dispatch({type: "decrement"})}>-</button>
      <button onClick={() => dispatch({type: "reset"})}>Reset</button>
      <br /><br />
      <button onClick={() => dispatch({type: "theme"})}>Toggle Theme</button>
    </div>
  )
}

export default ReducerCounter