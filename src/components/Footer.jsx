import React from "react";
import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="container">
            <p>
              &gt; &copy; {year} Kushal Duwadi | Full-Stack Developer
            </p>
            <p>&gt; Hello World!@!!!!!! </p>

          
</div>
    </footer>

)};


export default Footer;