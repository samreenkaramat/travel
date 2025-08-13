import React from 'react';
import './Footer.css';
import send from '../../Assets/send.png';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="footer">
      
      <div className="footer-top">
        <div className="footer-column">
          <h3>Quick Links</h3>
          <a href="/">About Us</a>
          <a href="/">Terms & Conditions</a>
          <a href="/">Privacy Policy</a>
          <a href="/">Help</a>
          <a href="/">Rooms</a>
        </div>

        <div className="footer-column">
          <h3>Support</h3>
          <a href="/">Our Location</a>
          <a href="/">The Hosts</a>
          <a href="/">About</a>
          <a href="/">Contact</a>
          <a href="/">Restaurant</a>
        </div>

       
        <div className="footer-column">
          <h3>Contact Info</h3>
          <h4>Address</h4>
          <p>98 West 21st Street, Suite 721 New York NY 10016</p>
          <h4>Phone</h4>
          <p>(+1) 435 3555</p>
          <h4>Email</h4>
          <p>info@yourdomain.com</p>
        </div>

        <div className="footer-column">
          <h3>Subscribe</h3>
          <p>Sign up for our newsletter</p>
          <form className="subscribe-form">
            <input type="email" placeholder="Your email" required />
              <img src={send} alt="send" className="send-icon"/>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Copyright © 2025 All rights reserved | This template is made with  by Colorlib</p>
      </div>

      <div className="social_media">
      <a href="#"><FaFacebookF /></a>
      <a href="#"><FaTwitter /></a>
      <a href="#"><FaInstagram /></a>
      <a href="#"><FaLinkedinIn /></a>
      <a href="#"><FaYoutube /></a>
      </div>

    </div>
  );
};

export default Footer;
