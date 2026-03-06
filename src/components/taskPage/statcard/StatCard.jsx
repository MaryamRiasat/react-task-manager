import React from 'react';

const StatCard = ({ label, value, colorClass }) => {
  return (
 
    <div className={`stat-card ${colorClass}`}>
      <h2 className="stat-value">{value}</h2>
      <p className="stat-label">{label}</p>
    </div>
  );
};

export default StatCard;