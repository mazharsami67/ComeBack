

import React from "react";
import Card from "../components/card";
import { Link } from "react-router-dom";

// Placeholder illustrations (replace with your own later)
import habitsImg from "../assets/feature01.png";       
import motivationImg from "../assets/feature02.png"; 
import rewardsImg from "../assets/feature03.png";     
function Home() {
  return (
    <section className="home">
      {/* Hero Section */}
      <div className="hero">
        <h1 className="hero-title">🔥 Transform Your Life, One Streak at a Time</h1>
        <p className="hero-subtitle">
          Build powerful habits, stay consistent, and unlock rewards along the way.
          Whether it’s fitness, learning, or mindfulness — your journey starts here.
        </p>
        <Link to="/dashboard">
          <button className="cta-btn">🚀 Start My Streak</button>
        </Link>
      </div>

      {/* Features Section */}
      <div className="features">
        <h2 className="section-title">✨ Why Choose ComeBack?</h2>

        <div className="feature-row">
          <div className="feature-image left">
            <img src={habitsImg} alt="Build Habits" />
          </div>
          <div className="feature-text">
            <h3>📅 Build Habits With Ease</h3>
            <p>
              No more complicated apps. ComeBack makes habit-building as simple
              as one click a day.
            </p>
          </div>
        </div>

        <div className="feature-row reverse">
          <div className="feature-image right">
            <img src={motivationImg} alt="Stay Motivated" />
          </div>
          <div className="feature-text">
            <h3>🎯 Stay Motivated Every Day</h3>
            <p>
              Watch your streak grow, celebrate progress, and never lose sight of your goals.
            </p>
          </div>
        </div>

        <div className="feature-row">
          <div className="feature-image left">
            <img src={rewardsImg} alt="Unlock Rewards" />
          </div>
          <div className="feature-text">
            <h3>🏆 Unlock Rewards</h3>
            <p>
              Earn badges, level up, and get rewarded for consistency. Your small wins
              deserve to shine.
            </p>
          </div>
        </div>
      </div>

      {/* Preview Streak Cards */}
      <div className="preview">
        <h2 className="section-title">🔥 Popular Streaks</h2>
        <div className="card-grid">
          <Card
            title="Quit Smoking 🚭"

          />
          <Card
            title="Gym Streak 💪"
          
          />
          <Card
            title="Study Streak 📖"
            
          />
          
        </div>
      </div>
    </section>
  );
}

export default Home;
