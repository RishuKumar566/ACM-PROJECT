// src/Pages/Events.jsx
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaLaptopCode, FaBrain, FaRocket, FaShieldAlt } from 'react-icons/fa';

import EventDetails from '../components/EventDetails';
import Resource from './Resource';
import { EventContext } from '../context/Context';

const Events = () => {
  const navigate = useNavigate();
  const { token } = useContext(EventContext); // Access token
  

  const handleRegisterClick = () => {
    if (token) {
      // navigate('/register'); 
      alert("Dont have event link"); 
    } else {
      navigate('/login');  
    }
  };

  const eventData = [
    {
      title: 'ACM WEB-A-THON',
      description:
        'A dynamic website building challenge empowering students to innovate, code, collaborate, and showcase real-world web solutions.',
      icon: FaLaptopCode,
      iconColor: '#ff6f61',
    },
    {
      title: 'ALGOVERSE',
      description:
        'ACM Coding Contest challenges brilliant minds to solve algorithmic problems, showcasing coding skills, logical thinking, and competitive programming excellence nationwide.',
      icon: FaBrain,
      iconColor: '#6a5acd',
    },
    {
      title: 'HACK THE FUTURE 2.0',
      description:
        'A premier national hackathon igniting innovation, fostering collaboration, and empowering young minds to create impactful, tech-driven solutions for real-world challenges.',
      icon: FaRocket,
      iconColor: '#20c997',
    },
    {
      title: 'CTF COMPETITION',
      description:
        'A thrilling cybersecurity challenge where participants solve real-world vulnerabilities, showcasing ethical hacking skills, teamwork, and strategic problem-solving under pressure.',
      icon: FaShieldAlt,
      iconColor: '#f39c12',
    },
  ];

  return (
    <div>
      <div id="events">
        <h1>Unfolding the Journey: From Ideas to Impact</h1>
        <div className="event-grid">
          {eventData.map(({ title, description, icon: Icon, iconColor }, index) => (
            <EventDetails
              key={index}
              title={title}
              description={description}
              Icon={Icon}
              iconColor={iconColor}
              onRegisterClick={handleRegisterClick} //  pass handler
            />
          ))}
        </div>
      </div>

      <br />

      <div id="resource">
        <Resource />
      </div>
    </div>
  );
};

export default Events;
