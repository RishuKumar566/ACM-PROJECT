// components/Benefit.jsx

import React from 'react';
import './Benifits.css';

const Benefit = ({ title, description }) => {
  return (
    <div className="benefit-box">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
};

export default Benefit;
