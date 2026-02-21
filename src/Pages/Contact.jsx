import React from 'react';
import './Contact.css';
import Footer from './Footer';

const Contact = () => {
  return (
    <div className="contact-wrapper" id='contact'>
      <ul className="bubbles">
        {Array.from({ length: 30 }).map((_, i) => (
          <li key={i}></li>
        ))}
      </ul>

      <section className="contact" id="contact">
        <h2>Contact Us</h2>

        <div className="contactmain">
          {/* Card 1 */}
          <div className="contact-card">
            <i className="fas fa-phone"></i>
            <h3>Call Us</h3>
            <p><a href="tel:+919876543210">+91 98765 43210</a></p>
          </div>

          {/* Card 2 */}
          <div className="contact-card">
            <i className="fas fa-envelope"></i>
            <h3>Email</h3>
            <p><a href="mailto:info@tulas.edu.in">info@tulas.edu.in</a></p>
          </div>

          {/* Card 3 */}
          <div className="contact-card">
            <i className="fas fa-users"></i>
            <h3>TULA'S ACM Members</h3>
            <p><a href="#">Join our WhatsApp group</a></p>
          </div>
        </div>

        <div className="contact-extra">
          <h3>Membership Contact</h3>
          <div className="contact-person">
            <p><strong>Avleen Singh</strong></p>
            <p>Membership Chair</p>
            <p><a href="tel:+917024915151">+91 70249 15151</a></p>
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
};

export default Contact;

