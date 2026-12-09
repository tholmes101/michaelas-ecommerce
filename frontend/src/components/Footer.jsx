import React from "react";
import { assets } from "../assets/assets";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <img
            src={assets.logo}
            className="footer-logo"
            alt="Logo"
          />

          <p className="footer-description">
            Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's
            standard dummy text ever since 1966, when designers at
            Letraset and James Mosley, the librarian at St Bride
            Printing Library in London, took a 1914 Cicero translation
            and scrambled it to make dummy text for Letraset's Body
            Type sheets. It has survived not only many decades, but
            also the leap into electronic typesetting.
          </p>
        </div>

        <div className="footer-company">
          <p className="footer-heading">COMPANY</p>

          <ul className="footer-list">
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-contact">
          <p className="footer-heading">GET IN TOUCH</p>

          <ul className="footer-list">
            <li>+1-212-456-7890</li>
            <li>contact@quant.com</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <hr />
        <p className="copyright">
          Copyright 2026@quant.com - All Rights Reserved.
        </p>
      </div>

    </div>
  );
};

export default Footer;