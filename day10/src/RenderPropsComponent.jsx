import React, { useState, useEffect } from 'react';

const UserGreetingTracker = ({ render }) => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const greeting = "Welcome back, Reader!";

  return render({ greeting, time });
};

export default UserGreetingTracker;
