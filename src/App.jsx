// import React, { lazy, Suspense } from "react";
import React from "react";
// import Reducer from './Reducer'
// import PaginationExample from './Pagination'
// import ComponentA from './useContext/ComponentA'
// import ColorPicker from './ColorPicker'
// import Object from './Object'
// import Array from './Array'
// import ArrayOfObject from './ArrayOfObject'
// import TodoList from './TodoList'
// import SideEffect from './SideEffect'
// import DigitalClock from './DigitalClock'
// import ReducerCounter from './GPT Tasks/useReducer/ReducerCounter'
// import LoginForm from './GPT Tasks/useReducer/LoginForm'
// import CompA from './GPT Tasks/useContext/CompA'
// import FetchPosts from './GPT Tasks/FetchPosts'
// import ParentComp from './GPT Tasks/Memo/ParentComp'
// import UseMemo from "./GPT Tasks/Memo/UseMemo";
// import ParentDashboard from "./GPT Tasks/Memo/Dashboard/ParentDashboard";

// import { Link, NavLink, Route, Routes } from "react-router-dom";
// // import Home from "./GPT Tasks/pages/Home";
// // import About from "./GPT Tasks/pages/About";
// // import Contact from "./GPT Tasks/pages/Contact";
// const Home = lazy(() => import("./GPT Tasks/pages/Home"));
// const About = lazy(() => import("./GPT Tasks/pages/About"));
// const Contact = lazy(() => import("./GPT Tasks/pages/Contact"));

// import HocExample from "./GPT Tasks/HOC/HocExample";
import ContextExample from "./useContext/ContextRoute/ContextExample";

function App() {
  return (
    <>
      {/* < Reducer /> */}
      {/* < PaginationExample /> */}

      {/* < ComponentA /> */}

      {/* <ColorPicker /> */}
      {/* <Object />
    <Array />
    <ArrayOfObject /> */}
      {/* <TodoList /> */}

      {/* <SideEffect /> */}
      {/* <DigitalClock /> */}
      {/* <ReducerCounter /> */}
      {/* <LoginForm /> */}
      {/* <CompA /> */}

      {/* <FetchPosts /> */}

      {/* <ParentComp /> */}
      {/* <UseMemo /> */}
      {/* <ParentDashboard /> */}

      {/* <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Lazy loading Example</h2>
        //  <nav>
        //   <NavLink to="/">Home</NavLink>
        //   <NavLink to="/about">About</NavLink>
        //   <NavLink to="/contact">Contact</NavLink>
        // </nav> 

        <Suspense>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
          </Routes>
        </Suspense> 
      </div>*/}

      {/* <HocExample /> */}
      <ContextExample />
    </>
  );
}

export default App;
