import React, { useReducer } from "react";

function valReducer(state, action) {
  switch (action.type) {
    case "increment":
      return { ...state, value: state.value + 1 };
    case "decrement":
      return { ...state, value: state.value - 1 };
    case "reset":
        return {...state, value: state.value = 0}
    case "green":
      return { ...state, color: "green" };
    case "blue":
      return { ...state, color: "blue" };
    default:
      return state;
  }
}

const initialState = {
  value: 0,
  color: "white",
};

function Reducer() {
  const [state, dispatch] = useReducer(valReducer, initialState);

  return (
    <div>
      <div style={{ backgroundColor: state.color }}>
        <button onClick={() => dispatch({ type: "increment" })}>
          Increment
        </button>
        <p>{state.value}</p>
        <button onClick={() => dispatch({ type: "decrement" })}>
          Decrement
        </button>
        <button onClick={() => dispatch({type: "reset"})}>Reset</button>
      </div>
      <button onClick={() => dispatch({ type: "green" })}>Green</button>
      <button onClick={() => dispatch({ type: "blue" })}>Blue</button>
    </div>
  );
}

export default Reducer;
