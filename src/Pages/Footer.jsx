import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="team-info">
          <h3>Our Team</h3>
          <ul>
            <li><strong>Priyanshu Kumar</strong> — Team Leader</li>
            <li>Amit Kumar</li>
            <li>Rishu Kumar</li>
            <li>Rishi Raj</li>
          </ul>
        </div>

        <div className="contact-info">
          <h3>Contact Us</h3>
          <p><a href="#">priyanshuk7788@gmail.com</a></p>
          <p><a href="#">amitkumaramit7909@gmail.com</a></p>
          <p><a href="#">rishukumar983547@gmail.com</a></p>
          <p><a href="#">rishi.2023012059@tulas.edu.in</a></p>

           
        </div>
        <div className="phone">
            <h3>Phone</h3>
            <p> <a href="tel:+919876543210">+91 9546944968</a></p>
            <p><a href="tel:+919508470901">+91 9508470901</a></p>
            <p><a href="tel:+919835832803">+91 9835832803</a></p>
            <p><a href="tel:+919507321391">+91 9507321391</a></p>
        </div>

        <div className="social-links">
          <h3>Connect</h3>
          <a
            href="https://www.linkedin.com/in/priyanshu-kumar"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <br />
          <a
            href="https://www.linkedin.com/in/amit-kumar-87b4b1286/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <br />
          <a
            href="https://www.linkedin.com/in/rishu-kumar-ab461a330/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <br />
           <a
            href="https://www.linkedin.com/in/priyanshu-kumar"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} ACM Team. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
