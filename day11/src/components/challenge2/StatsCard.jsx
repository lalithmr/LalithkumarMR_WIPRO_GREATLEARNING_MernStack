import React from 'react';

const StatsCard = React.memo(({ title, value, lastUpdated }) => {
  console.log(`Rendering StatsCard: ${title}`);
  
  return (
    <div className="stat-card">
      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-date">Last Updated: {lastUpdated}</div>
    </div>
  );
});

export default StatsCard;
