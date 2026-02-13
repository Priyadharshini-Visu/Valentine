import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Welcome from "./components/Welcome";
import Valentine from "./components/Valentine";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/valentine" element={<Valentine />} />
      </Routes>
    </Router>
  );
}

export default App;
