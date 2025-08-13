import React from "react";
import { BrowserRouter } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Overview from "./pages/Overview";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Ai from "./pages/Ai";

const sectionStyle = {
  maxWidth: 1000,        // fixed max width so all sections have same content width
  width: "100%",         // allow full width on smaller screens
  margin: "auto",        // center horizontally
  padding: "4rem 2rem",  // vertical and horizontal padding (adjust to your design)
  boxSizing: "border-box",
  minHeight: "auto",     // remove forced height, allow content height to grow naturally
  display: "flex",
  flexDirection: "column",
  alignItems: "center",  // center children horizontally
};

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main
        style={{
          minHeight: "70vh",
          padding: 0,
          overflow: "auto",
          maxWidth: 1200,
          margin: "auto",
          boxSizing: "border-box",
        }}
        aria-label="Main content"
      >
        <section id="home" style={sectionStyle}>
          <Home />
        </section>

        <section id="overview" style={sectionStyle}>
          <Overview />
        </section>

        <section id="about" style={sectionStyle}>
          <About />
        </section>

        <section id="contact" style={sectionStyle}>
          <Contact />
        </section>

        <section id="ai" style={sectionStyle}>
          <Ai />
        </section>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
