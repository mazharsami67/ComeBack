// import React, { useState } from "react";
// import { auth, googleProvider } from "../firebase";
// import {
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
//   signInWithPopup,
//   sendPasswordResetEmail,         
// } from "firebase/auth";
// import "../styles/login.css"; 
// import google from "../assets/google.png";




// function Auth() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isLogin, setIsLogin] = useState(true);
//   const [showPassword, setShowPassword] = useState(false); // 👈 new state

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (isLogin) {
//         const userCredential = await signInWithEmailAndPassword(
//           auth,
//           email,
//           password
//         );
//         console.log("Logged in:", userCredential.user);
//       } else {
//         const userCredential = await createUserWithEmailAndPassword(
//           auth,
//           email,
//           password
//         );
//         console.log("Signed up:", userCredential.user);
//       }
//     } catch (error) {
//       console.error(error.message);
//     }
//   };

//   const handleGoogleSignIn = async () => {
//     try {
//       const result = await signInWithPopup(auth, googleProvider);
//       console.log("Google login successful:", result.user);
//     } catch (error) {
//       console.error("Google login error:", error.message);
//     }
//   };

//   const handleForgotPassword = async () => {
//   if (!email) {
//     alert("Please enter your email first.");
//     return;
//   }

//   try {
//     await sendPasswordResetEmail(auth, email);
//     alert("Password reset email sent! Check your inbox.");
//   } catch (error) {
//     console.error(error.message);
//     alert(error.message);
//   }
// };


//   return (
//     <div className="auth-container">
//       <h2>{isLogin ? "Login" : "Sign Up"}</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           placeholder="Enter your email"
//           onChange={(e) => setEmail(e.target.value)}
//           value={email}
//           required
//         />

//         <div className="password-field">
//           <input
//             type={showPassword ? "text" : "password"} // 👈 toggle type
//             placeholder="Enter your password"
//             onChange={(e) => setPassword(e.target.value)}
//             value={password}
//             required
//           />
//           <button
//             type="button"
//             className="toggle-password"
//             onClick={() => setShowPassword(!showPassword)}
//           >
//             {showPassword ? "👁" : "🙈"}
//           </button>
//         </div>

//         <input
//             type={showPassword ? "text" : "password"}
//             placeholder="Enter your password"
//             onChange={(e) => setPassword(e.target.value)}
//             value={password}
//             required
//          />

//           <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>

//           {/* Forgot Password */}
//           {isLogin && (
//             <p className = "forgot-pass" style={{ cursor: "pointer", color: "blue" }} onClick={handleForgotPassword}>
//               Forgot Password?
//             </p>
//           )}


//         {/* <button type="submit">{isLogin ? "Login" : "Sign Up"}</button> */}
//       </form>

//       <div className="auth-divider">OR</div>

//       <button className="google-btn" onClick={handleGoogleSignIn}>
//         <img src={google} alt="Google" />
//         Sign in with Google
//       </button>

//       <p>
//         {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
//         <button type="button" onClick={() => setIsLogin(!isLogin)}>
//           {isLogin ? "Sign Up" : "Login"}
//         </button>
//       </p>
//     </div>
//   );
// }

// export default Auth;


import React, { useState } from "react";
import { auth, googleProvider } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
} from "firebase/auth";
import "../styles/login.css";
import google from "../assets/google.png";

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  // Handle login/signup
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const userCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );
        console.log("Logged in:", userCredential.user);
      } else {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        console.log("Signed up:", userCredential.user);
      }
    } catch (error) {
      console.error(error.message);
      alert(error.message);
    }
  };

  // Google Sign In
  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("Google login successful:", result.user);
    } catch (error) {
      console.error("Google login error:", error.message);
      alert(error.message);
    }
  };

  // Forgot password
  const handleForgotPassword = async () => {
    if (!email) {
      alert("Please enter your email first.");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset email sent! Check your inbox.");
    } catch (error) {
      console.error(error.message);
      alert(error.message);
    }
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? "Login" : "Sign Up"}</h2>
      <form onSubmit={handleSubmit}>
        {/* Email */}
        <input
          type="email"
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          required
        />

        {/* Password with show/hide toggle */}
        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁"}
          </button>
        </div>

        {/* Submit */}
        <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>

        {/* Forgot Password */}
        {isLogin && (
          <p
            
            style={{ cursor: "pointer", color: "blue" }}
            onClick={handleForgotPassword}
          >
            Forgot Password?
          </p>
        )}
      </form>

      <div className="auth-divider">OR</div>

      {/* Google Login */}
      <button className="google-btn" onClick={handleGoogleSignIn}>
        <img src={google} alt="Google" />
        Sign in with Google
      </button>

      {/* Toggle Login/Signup */}
      <p>
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <button type="button" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Sign Up" : "Login"}
        </button>
      </p>
    </div>
  );
}

export default Auth;
