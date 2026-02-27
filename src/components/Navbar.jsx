import React from "react";
import { Link } from "react-router-dom";

function Navbar() {

  return (

    <div className="navbar">

      <div className="logo">LOGO</div>

      <div className="nav-links">

        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>

      </div>

      <div>

        <Link to="/login">
          <button className="btn">Login</button>
        </Link>

        <Link to="/signup">
          <button className="btn signup">Signup</button>
        </Link>

        <a href="/profile">Profile</a>

      </div>

    </div>

  );

}

export default Navbar;