// components/Opportunity.jsx

import React from 'react';
import './Opportunity.css';

const Opportunity = ({ title, subtitle, description }) => {
  return (
    <div className="opportunity-box">
      <h2>{title}</h2>
      {subtitle && <h4>{subtitle}</h4>}
      <p>{description}</p>
    </div>
  );
};

export default Opportunity;
