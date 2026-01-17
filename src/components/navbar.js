

// import React from "react";
// import { Link } from "react-router-dom";
// import "./navbar.css";
// import logo from "../assets/motivation.png";
// import signInImg from "../assets/user-profile.png";
// import signOutImg from "../assets/logout.png"; 
// import defaultPic from "../assets/profile-picture.png";

// function Navbar({ user, handleSignOut }) {
//   const photoURL = user?.photoURL || defaultPic;
//   return (
//     <nav className="navbar">
//       <div className="navbar-left">
//         <img src={logo} alt="StreakTracker Logo" className="logo" />
//         <h1 className="brand">ComeBack</h1>
//       </div>

//       <div className="nav-links">
//         <Link to="/" className="nav-item">Home</Link>
//         {user && <Link to="/dashboard" className="nav-item">Dashboard</Link>}
//         <Link to="/about" className="nav-item">About</Link>

//         {!user ? (
//           <Link to="/login" className="nav-item auth-link">
//             <span>Sign Up</span>
            
//           </Link>
//         ) : (
//           <div className="nav-auth">
//             <img
//               src={photoURL}
//               alt="Profile"
//               className="profile-pic"
//               referrerPolicy="no-referrer"
//             />
//             <button className="logout-button" onClick={handleSignOut}>
//               <img src={signOutImg} alt="Sign Out" className="auth-icon" />
//               <span className="logout-text">Logout</span>
//             </button>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";
import logo from "../assets/motivation.png";
import signOutImg from "../assets/logout.png";
import defaultPic from "../assets/profile-picture.png";

function Navbar({ user, handleSignOut }) {
  const [isOpen, setIsOpen] = useState(false);
  const photoURL = user?.photoURL || defaultPic;

  const dropdownRef = useRef(null);

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="StreakTracker Logo" className="logo" />
        <h1 className="brand">ComeBack</h1>
      </div>

      <div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>
        {user && <Link to="/dashboard" className="nav-item">Dashboard</Link>}
        <Link to="/about" className="nav-item">About</Link>

        {!user ? (
          <Link to="/login" className="nav-item auth-link">
            <span>Sign Up</span>
          </Link>
        ) : (
          <div className="nav-auth" ref={dropdownRef}>
            <img
              src={photoURL}
              alt="Profile"
              className="profile-pic"
              referrerPolicy="no-referrer"
              onClick={() => setIsOpen(!isOpen)}
              style={{ cursor: "pointer" }}
            />

            {isOpen && (
              <div className="profile-dropdown">
                <div className="dropdown-header">
                  <img
                    src={photoURL}
                    alt="Profile"
                    className="dropdown-pic"
                    referrerPolicy="no-referrer"
                  />
                  <p className="dropdown-name">{user?.displayName || "User"}</p>
                </div>
                <button className="logout-button" onClick={handleSignOut}>
                  <img src={signOutImg} alt="Sign Out" className="auth-icon" />
                  <span className="logout-text">Logout</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
