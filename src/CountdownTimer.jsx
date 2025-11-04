import React, { useState, useEffect, useRef } from "react";
import "./App.css";

export default function CountdownTimer() {
  // Default target date: Nigerian Independence Day
  const [targetDate, setTargetDate] = useState(new Date("2025-10-01T00:00:00"));
  const [timeLeft, setTimeLeft] = useState({});
  const [isEventStarted, setIsEventStarted] = useState(false);
  const timerRef = useRef(null);

  // Function to calculate remaining time
  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const difference = targetDate.getTime() - now;

    if (difference <= 0) {
      setIsEventStarted(true);
      clearInterval(timerRef.current);
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    return { days, hours, minutes, seconds };
  };

  // Update every second
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [targetDate]);

  // Handle custom date input
  const handleDateChange = (e) => {
    setIsEventStarted(false);
    setTargetDate(new Date(e.target.value));
  };

  return (
    <div className="countdown-container">
      <h1>Countdown to Independence Day</h1>

      {isEventStarted ? (
        <h2 className="started-text">Event Started!</h2>
      ) : (
        <div className="time-display">
          <span>{timeLeft.days || 0} Days</span> :
          <span>{timeLeft.hours || 0} Hours</span> :
          <span>{timeLeft.minutes || 0} Minutes</span> :
          <span>{timeLeft.seconds || 0} Seconds</span>
        </div>
      )}

      <p className="target-date">
        {targetDate.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>

      <div className="date-input">
        <label htmlFor="date">Set Custom Target Date: </label>
        <input
          type="datetime-local"
          id="date"
          onChange={handleDateChange}
          className="date-field"
        />
      </div>
    </div>
  );
}
