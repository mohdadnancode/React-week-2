import React, { useReducer } from "react";

const initialState = {
  email: "",
  password: "",
  rememberMe: false,
  submitted: false,
};

function reducerFnc(state, action) {
  switch (action.type) {
    case "setEmail":
      return { ...state, email: action.payload };
    case "setPassword":
      return { ...state, password: action.payload };
    case "toggleRemember":
      return { ...state, rememberMe: !state.rememberMe };
    case "submit":
      return { ...state, submitted: true };
    case "reset":
      return initialState;
    default:
      return state;
  }
}

export default function LoginForm() {
  const [state, dispatch] = useReducer(reducerFnc, initialState);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", state);
    dispatch({ type: "submit" });
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        alignItems: "center",
        justifyContent: "center",
        background: "#f3f4f6",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "8px",
          width: "300px",
          textAlign: "center",
        }}
      >
        <h3>Login Form</h3>
        <input
          type="email"
          placeholder="Email"
          value={state.email}
          onChange={(e) =>
            dispatch({ type: "setEmail", payload: e.target.value })
          }
        />
        <br />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={state.password}
          onChange={(e) =>
            dispatch({ type: "setPassword", payload: e.target.value })
          }
        />
        <br />
        <br />
        <label>
          <input
            type="checkbox"
            checked={state.rememberMe}
            onChange={() => dispatch({ type: "toggleRemember" })}
          />
          Remember me
        </label>
        <br />
        <br />
        <button type="submit">Login</button>

        {state.submitted && (
          <p style={{ color: "green", marginTop: "10px" }}>
            Login form submitted!
          </p>
        )}
      </form>
    </div>
  );
}
