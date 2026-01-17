import React, {useEffect, useState} from "react";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Home from "./pages/home";
import AboutPage from "./pages/AboutPage";
import Dashboard from "./pages/dashboard";
import LoginPage from "./pages/LoginPage";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";


import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";



import { BrowserRouter as Router, Routes, Route,  Navigate } from "react-router-dom";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
  try {
    await signOut(auth);
    console.log("User signed out");
  } catch (error) {
    console.error("Error signing out:", error.message);
  }
};

  return (
    <Router>
      <Navbar user={user} handleSignOut={handleSignOut} />
      <Routes>
        {/* Public routes */}
        {!user && (
          <>
            <Route path="navbar" element = {<Navbar/>}/>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            {/* Redirect logged-out users trying to access dashboard */}
            <Route path="/dashboard" element={<Navigate to="/login" />} />
          </>
        )}

        {/* Private routes */}
        {user && (
          <>
            <Route path="/" element={<Home />} />
            <Route path="about" element={<AboutPage/>}/>
            <Route path="/dashboard" element={<Dashboard />} />
            {/* Redirect logged-in users if they go to login/home */}
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/login" element={<Navigate to="/dashboard" />} />
          </>
        )}
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
