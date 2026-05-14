import { useState, useEffect, useRef } from 'react';
import { formatTime } from '../utils/timeFormatter';
import './Stopwatch.css';

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  return (
    <div className="stopwatch-container">
      <h1 className="title">Stopwatch</h1>
      
      <div className="time-display">
        <span className="time">{formatTime(time)}</span>
      </div>

      <div className="controls">
        <button 
          className={`btn btn-primary ${isRunning ? 'btn-active' : ''}`}
          onClick={handleStart}
          disabled={isRunning}
        >
          Start
        </button>
        <button 
          className={`btn btn-warning ${!isRunning && time > 0 ? 'btn-active' : ''}`}
          onClick={handlePause}
          disabled={!isRunning}
        >
          Pause
        </button>
        <button 
          className="btn btn-danger"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>

      <p className="info-text">Measure elapsed time with precision</p>
    </div>
  );
}
