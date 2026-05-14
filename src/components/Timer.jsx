import { useState, useEffect, useRef } from 'react';
import { formatTimeSeconds } from '../utils/timeFormatter';
import './Timer.css';

export default function Timer() {
  const [initialSeconds, setInitialSeconds] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [inputMinutes, setInputMinutes] = useState('');
  const [inputSeconds, setInputSeconds] = useState('');
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    if (isRunning && remainingSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            playNotification();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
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
  }, [isRunning, remainingSeconds]);

  const playNotification = () => {
    // Play a simple beep using Web Audio API
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = 800;
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
      console.log('Audio notification not available');
    }
  };

  const handleSetTime = () => {
    const mins = parseInt(inputMinutes) || 0;
    const secs = parseInt(inputSeconds) || 0;

    if (mins === 0 && secs === 0) {
      alert('Please enter a valid time');
      return;
    }

    if (secs >= 60) {
      alert('Seconds must be less than 60');
      return;
    }

    const totalSeconds = mins * 60 + secs;
    setInitialSeconds(totalSeconds);
    setRemainingSeconds(totalSeconds);
    setInputMinutes('');
    setInputSeconds('');
    setIsRunning(false);
  };

  const handleStart = () => {
    if (remainingSeconds > 0) {
      setIsRunning(true);
    }
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setRemainingSeconds(initialSeconds);
  };

  const handleClear = () => {
    setIsRunning(false);
    setInitialSeconds(0);
    setRemainingSeconds(0);
    setInputMinutes('');
    setInputSeconds('');
  };

  const isTimeSet = remainingSeconds > 0 || initialSeconds > 0;

  return (
    <div className="timer-container">
      <h1 className="title">Timer</h1>

      {!isTimeSet ? (
        <div className="input-section">
          <div className="input-group">
            <label htmlFor="minutes">Minutes</label>
            <input
              id="minutes"
              type="number"
              min="0"
              max="99"
              value={inputMinutes}
              onChange={(e) => setInputMinutes(e.target.value)}
              placeholder="0"
              disabled={isRunning}
            />
          </div>

          <div className="separator">:</div>

          <div className="input-group">
            <label htmlFor="seconds">Seconds</label>
            <input
              id="seconds"
              type="number"
              min="0"
              max="59"
              value={inputSeconds}
              onChange={(e) => setInputSeconds(e.target.value)}
              placeholder="0"
              disabled={isRunning}
            />
          </div>

          <button 
            className="btn btn-primary"
            onClick={handleSetTime}
            disabled={isRunning}
          >
            Set Time
          </button>
        </div>
      ) : (
        <>
          <div className={`time-display ${remainingSeconds === 0 ? 'time-complete' : ''}`}>
            <span className="time">{formatTimeSeconds(remainingSeconds)}</span>
          </div>

          <div className="controls">
            <button 
              className={`btn btn-primary ${isRunning ? 'btn-active' : ''}`}
              onClick={handleStart}
              disabled={isRunning || remainingSeconds === 0}
            >
              Start
            </button>
            <button 
              className={`btn btn-warning ${!isRunning && remainingSeconds > 0 ? 'btn-active' : ''}`}
              onClick={handlePause}
              disabled={!isRunning}
            >
              Pause
            </button>
            <button 
              className="btn btn-secondary"
              onClick={handleReset}
            >
              Reset
            </button>
            <button 
              className="btn btn-danger"
              onClick={handleClear}
            >
              Clear
            </button>
          </div>

          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{
                width: `${initialSeconds > 0 ? (remainingSeconds / initialSeconds) * 100 : 0}%`
              }}
            ></div>
          </div>
        </>
      )}

      <p className="info-text">Set a time and get notified when it's done</p>
    </div>
  );
}
