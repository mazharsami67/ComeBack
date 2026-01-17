// import React, { useState, useCallback } from "react";
// import Card from "../components/card";
// import "../styles/dashboard.css";

// function Dashboard() {
//   const [streaks, setStreaks] = useState({
//     "Quit Smoking": 0,
//     "Gym Streak": 0,
//     "Study Streak": 0,
//   });

//   const [rewards, setRewards] = useState(0);

//   // Handler that updates streaks when a Card reports change
//   const handleStreakUpdate = useCallback((streak, title) => {
//     setStreaks((prev) => {
//       const updated = { ...prev, [title]: streak };

//       // Calculate rewards dynamically
//       let rewardCount = 0;
//       Object.values(updated).forEach((val) => {
//         rewardCount += Math.floor(val / 10); // 1 reward per 10 streaks
//       });
//       setRewards(rewardCount);

//       return updated;
//     });
//   }, []);

//   // Calculate totals dynamically
//   const totalStreaks = Object.values(streaks).reduce((a, b) => a + b, 0);
//   const longestStreak = Math.max(...Object.values(streaks));

//   return (
//     <section className="dashboard">
//       <h1>📊 Dashboard</h1>

//       {/* Stats Section */}
//       <div className="dashboard-stats">
//         <div className="stat">
//           <h3>Total Streaks</h3>
//           <p>{totalStreaks}</p>
//         </div>
//         <div className="stat">
//           <h3>Longest Streak</h3>
//           <p>{longestStreak}</p>
//         </div>
//         <div className="stat">
//           <h3>Rewards Earned</h3>
//           <p>{rewards}</p>
//         </div>
//       </div>

//       {/* Streak Cards */}
//       <div className="card-grid">
//         <Card title="Quit Smoking" onStreakUpdate={handleStreakUpdate} />
//         <Card title="Gym Streak" onStreakUpdate={handleStreakUpdate} />
//         <Card title="Study Streak" onStreakUpdate={handleStreakUpdate} />
//       </div>
//     </section>
//   );
// }

// export default Dashboard;


import React, { useState, useCallback } from "react";
import Card from "../components/card";
import "../styles/dashboard.css";

function Dashboard() {
  const [streaks, setStreaks] = useState([
    { title: "Quit Smoking", streak: 0 },
    { title: "Gym Streak", streak: 0 },
    { title: "Study Streak", streak: 0 },
  ]);

  const [rewards, setRewards] = useState(0);
  const [newTitle, setNewTitle] = useState("");

  // Handle streak updates
  const handleStreakUpdate = useCallback((streak, title) => {
    setStreaks((prev) => {
      const updated = prev.map((item) =>
        item.title === title ? { ...item, streak } : item
      );

      // Recalculate rewards
      let rewardCount = 0;
      updated.forEach((val) => {
        rewardCount += Math.floor(val.streak / 10);
      });
      setRewards(rewardCount);

      return updated;
    });
  }, []);

  // Totals
  const totalStreaks = streaks.reduce((a, b) => a + b.streak, 0);
  const longestStreak = Math.max(...streaks.map((s) => s.streak), 0);

  // Add new card
  const handleAddCard = () => {
    if (!newTitle.trim()) return;
    if (streaks.some((s) => s.title === newTitle.trim())) {
      alert("A streak with this title already exists!");
      return;
    }
    setStreaks([...streaks, { title: newTitle.trim(), streak: 0 }]);
    setNewTitle("");
  };

  return (
    <section className="dashboard">
      <h1>📊 Dashboard</h1>

      {/* Stats Section */}
      <div className="dashboard-stats">
        <div className="stat">
          <h3>Total Streaks</h3>
          <p>{totalStreaks}</p>
        </div>
        <div className="stat">
          <h3>Longest Streak</h3>
          <p>{longestStreak}</p>
        </div>
        <div className="stat">
          <h3>Rewards Earned</h3>
          <p>{rewards}</p>
        </div>
      </div>

      {/* Add New Card */}
      <div className="add-card">
        <p className="add-card-text">✨ Want a customized streak? Add a title below</p>
        <div className="add-card-inputs">
          <input
            type="text"
            placeholder="e.g. Reading Habit 📚"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <button onClick={handleAddCard}>➕ Add Streak</button>
        </div>
     </div>



      {/* Streak Cards */}
      <div className="card-grid">
        {streaks.map((s, index) => (
          <Card
            key={index}
            title={s.title}
            onStreakUpdate={handleStreakUpdate}
          />
        ))}
      </div>
    </section>
  );
}

export default Dashboard;
