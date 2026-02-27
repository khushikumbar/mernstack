import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./home/Home";
import About from "./about/About";
import Services from "./services/Services";
import Contact from "./contact/contact";

import Login from "./login/Login";
import Signup from "./signup/Signup";

import Profile from "./profile/Profile";



function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/profile" element={<Profile/>} />

      </Routes>

    </BrowserRouter>

  );
}

export default App;