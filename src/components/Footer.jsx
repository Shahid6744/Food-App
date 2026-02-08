import React from 'react';
import { Link } from 'react-router-dom';
import mask from '../assets/food-logo.png';
function Footer() {
  return (
    <footer className="foodland-footer">
      <div className="footer-container">
        <div className="footer-section">
         <img src={mask} alt="img" className='logo-img' style={{marginLeft:'35px'}}/>
          <h2 className="footer-logo">Food Alert</h2>
          <p className="footer-desc">
            Delicious food delivered to your door. Fast, fresh, and reliable.
          </p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/customerdashboard">Home</Link></li>
            <li><Link to="/myorder">My Orders</Link></li>
            <li><Link to="/profile">Profile</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Pakistan</p>
          <p>support@foodalert.com</p>
          <p>+92 300 0000000</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Food Alert. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
