import React, { useState } from 'react';
import useTimer from './useTimer';

const WorkoutTracker = () => {
  const { time, isRunning, start, stop, reset } = useTimer(0);
  const [sets, setSets] = useState(0);

  const handleCompleteSet = () => {
    setSets(prev => prev + 1);
    reset(); // Reset rest timer automatically
    start(); // Automatically start rest timer
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="section">
      <h3>Workout Tracker</h3>
      <p>Completed Sets: <strong>{sets}</strong></p>
      
      <div className="tracker-display">
        Rest Timer: {formatTime(time)}
      </div>
      
      <div style={{ marginTop: '10px' }}>
        <button className="btn" onClick={handleCompleteSet}>Complete Set</button>
        {!isRunning ? (
          <button className="btn" onClick={start}>Start Rest</button>
        ) : (
          <button className="btn" onClick={stop}>Pause Rest</button>
        )}
        <button className="btn" onClick={reset}>Reset Timer</button>
      </div>
    </div>
  );
};

export default WorkoutTracker;
