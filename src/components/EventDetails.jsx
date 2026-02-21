 

 
import React from 'react';
import './EventDetails.css';

const EventDetails = ({ title, description, Icon, iconColor, onRegisterClick }) => {
  return (
    <div className="event-box">
      <div
        className="event-icon"
        style={{ backgroundColor: iconColor + '33', color: iconColor }}
      >
        <Icon />
      </div>
      <h2>{title}</h2>
      <p>{description}</p>

      <button className="register-button" onClick={onRegisterClick}>
        Register Now
      </button>
    </div>
  );
};

export default EventDetails;
