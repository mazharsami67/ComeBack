import React from "react";
import "../styles/about.css";
import { Link } from "react-router-dom";

function About() {
  return (
    <section className="about">
      <h1 className="about-title">ℹ️ About ComeBack</h1>
      <p className="about-intro">
        ComeBack is a simple yet powerful tool designed to help you stay
        consistent with your habits, goals, and lifestyle changes.
      </p>

      {/* Mission Section */}
      <div className="about-section">
        <h2>🎯 Our Mission</h2>
        <p>
          We believe that small, consistent actions lead to big results. Whether
          you’re trying to quit smoking, exercise daily, or build a study habit,
          ComeBack helps you stay motivated with streaks and rewards.
        </p>
      </div>

      {/* How it Works */}
      <div className="about-section">
        <h2>⚡ How It Works</h2>
        <ul>
          <li>Choose or create a streak (e.g., Gym, Study, Quit Smoking).</li>
          <li>Mark each day you stay consistent with one click.</li>
          <li>Track your progress visually through streak counters.</li>
          <li>Celebrate milestones with badges and rewards!</li>
        </ul>
      </div>

      {/* Why StreakTracker */}
      <div className="about-section">
        <h2>💡 ComeBack?</h2>
        <p>
          Unlike generic habit trackers, ComeBack focuses on **simplicity**
          and **motivation**. With a clean design and reward system, it keeps you
          excited to maintain your streaks every single day.
        </p>
      </div>

      {/* Call to Action */}
      <div className="about-cta">
        <h2>🚀 Ready to Start?</h2>
        <p>
          Join hundreds of people building stronger habits with ComeBack.
        </p>
        <Link to="/dashboard">
          <button className="cta-btn">Get Started</button>
        </Link>
      </div>
    </section>
  );
}

export default About;

