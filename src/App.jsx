import { useState, useEffect } from "react";
import "./App.css";
import About from "./pages/About";
import Contact from "./pages/Product/Contact";
import { Routes, Route } from "react-router-dom";
import RootLayout from "./pages/RootLayout";
import Example from "./pages/example";
import Project from "./pages/project";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route path="/about" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/example" element={<Example />} />
          <Route path="/project" element={<Project />} />
          {/* <Route path="/About/:id" element={<About />} /> */}
        </Route>
      </Routes>
    </>
  );
}

export default App;
