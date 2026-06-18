import React from "react";

const Navbar = () => {
  return (
    <>
      <section className="navbar">
        <div className="logo">
          <img src="/public/REACT JS IMAGES-1/logo.webp" alt="logo" />
        </div>
        <ul>
          <li >MENU</li>
          <li>LOCATION</li>
          <li >ABOUT</li>
          <li >CONTACT</li>
        </ul>
        <div className="login-btn">
        <button >Login</button>
        </div>
      </section>
    </>
  );
};

export default Navbar;
