import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./Navigation.jsx";
import Hero from "./Hero.jsx";
import "./App.css";
import Home from "./pages/Home.jsx";
import University from "./pages/University.jsx";
import About from "./pages/About.jsx";
import Program from "./pages/Program.jsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navigation />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/universities" element={<University />} />
          <Route path="/about" element={<About />} />
          <Route path="/program" element={<Program />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
