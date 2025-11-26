import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Catalogue from "./components/Catalogue";

function App() {
  return (
    <Router>
      <div>
        <h1 style={{ textAlign: "center" }}>Online Book Store</h1>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/catalogue" element={<Catalogue />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
