import React from "react";

function Header() {
  return(
    <>
      <div className="gradient-bg"></div>
      <div className="particles" id="particles"></div>

      <nav>
        <div class="nav-container">
            <div class="logo">Summit Sites</div>
            <ul class="nav-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </div>
    </nav>
    </>
  )
}

export default Header;