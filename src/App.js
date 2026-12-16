import React from "react";
import './App.css';
import Intro from "./components/Intro";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Education from "./components/Education";
import Publications from "./components/Publications";
import Credits from "./components/Credits";
import "./styles/global.css";
import NavBar from "./components/NavBar";

function App() {
  return (
    <div className="App">
      <div id="content">
        <Intro></Intro>
        <About></About>
        <Experience></Experience>
        <Education></Education>
        <Publications></Publications>
        <Projects></Projects>
        <Credits></Credits>
      </div>
      <NavBar />
      </div>
  );
}

export default App;
