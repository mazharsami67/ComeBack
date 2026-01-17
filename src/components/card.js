
import React, { useState, useEffect } from "react";
import "../styles/card.css";

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";


const Card = ({ title, description, onStreakUpdate }) => {
  const [streak, setStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [lastMarked, setLastMarked] = useState(null);
  const [isDisabled, setIsDisabled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [badge, setBadge] = useState("✨ New Dawn");
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Check streak validity every second (for testing)
  useEffect(() => {
    const interval = setInterval(() => {
      if (lastMarked) {
        checkIfDisabled(lastMarked);
        checkIfStreakBroken(lastMarked);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lastMarked]);

  // Disable button for 30s (testing mode)
  const checkIfDisabled = (lastDate) => {
    const now = new Date();
    const diff = now - lastDate;
    const seconds = diff / 1000;

    setIsDisabled(seconds < 86400); // button locked for 30s
  };

  // Reset streak if 50s passed without marking (testing mode)
  const checkIfStreakBroken = (lastDate) => {
    const now = new Date();
    const diff = now - lastDate;
    const seconds = diff / 1000;

    if (seconds > 172800 && streak > 0) {
      setStreak(0);
      setBadge("✨ New Dawn");
      if (onStreakUpdate) onStreakUpdate(0, title);
    }
  };




  const handleMarkToday = () => {
    if (!user) {
      // If not logged in, redirect to signup/login
      navigate("/login");
      return;
    }

    // If logged in → normal behavior
    const now = new Date();
    const newStreak = streak + 1;

    setStreak(newStreak);
    setLastMarked(now);
    setIsDisabled(true);

    const updatedLongest = Math.max(newStreak, longestStreak);
    setLongestStreak(updatedLongest);

    // Badge logic
    if (newStreak >= 40) setBadge("💎 Diamond");
    else if (newStreak >= 30) setBadge("🥇 Gold");
    else if (newStreak >= 20) setBadge("🥈 Silver");
    else if (newStreak >= 10) setBadge("🥉 Bronze");

    // Notify Dashboard (send streak + title)
    if (onStreakUpdate) {
      onStreakUpdate(newStreak, title);
    }
  };

  return (
    <>
      <div className="card" onClick={() => setIsOpen(true)}>
        <h3>{title}</h3>
        <p>🔥 Current Streak: {streak}</p>
        <p>🏆 Longest Streak: {longestStreak}</p>
        <p>🎖 Badge: {badge}</p>
      </div>

      {isOpen && (
        <div className="card-popup">
          <div className="card-popup-content">
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              ✖
            </button>
            <h2>{title}</h2>
            <p>🔥 Current Streak: {streak}</p>
            <p>🏆 Longest Streak: {longestStreak}</p>
            <p>🎖 Badge: {badge}</p>
            <button onClick={handleMarkToday} disabled={isDisabled}>
              {isDisabled ? "Already Marked (wait) ⏳" : "Mark Today"}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Card;


