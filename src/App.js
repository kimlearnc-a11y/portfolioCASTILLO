import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';  // Updated import
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';  // Corrected import for Skills.js
import Projects from './components/Projects';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>  {/* Replaced Switch with Routes */}
          <Route exact path="/" element={<Home />} />  {/* Use 'element' instead of 'component' */}
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
