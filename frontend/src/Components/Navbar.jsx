import React from "react";
import "../App.css";
const Navbar = () => {
  return (
    <div className="restricted_area">
      <div className="container">
        {/* LOGO */}
        <div className="logo">
          <img src="../../public/nike_logo.png" alt="" />
        </div>
        {/* LINKS */}
        <div className="list">
            <ul>
                <li>Menu</li>
                <li>Location</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </div> 
        {/* LOGIN BUTTON */}
        <div className="login_button">Login</div>
      </div>
    </div>
  );
};

export default Navbar;
