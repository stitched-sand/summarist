import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../lib/firebase";
import { useState } from "react";

export default function LoginModal({ onClose, onLoginSuccess }) {
  const [modalView, setModalView] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const handleGuestLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        "guest@summarist.com",
        "guest1234",
      );

      onLoginSuccess?.(userCredential.user);
      onClose();
    } catch (error) {
      console.error("Guest login failed", error);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();

      const userCredential = await signInWithPopup(auth, provider);
      onLoginSuccess?.(userCredential.user);
      onClose();
    } catch (error) {
      console.error("Google login failed", error);
    }
  };

  const handleEmailLogin = async (event) => {
    event.preventDefault();
    setAuthError("");

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      onLoginSuccess?.(userCredential.user);

      onClose();
    } catch (error) {
      console.error("Email login failed:", error);
      setAuthError("Invalid email or password. Please try again.");
    }
  };

  const handleEmailSignup = async (event) => {
    event.preventDefault();
    setAuthError("");

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      onLoginSuccess?.(userCredential.user);
      onClose();
    } catch (error) {
      console.error("Email signup failed:", error);
      setAuthError(
        "Unable to create your account. Please check your details and try again.",
      );
    }
  };

  return (
    <div className="login__overlay" onClick={onClose}>
      <div
        className="login__modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="login__close" onClick={onClose}>
          X
        </button>

        {modalView === "login" && (
          <>
            <h2>Log in to Summarist</h2>
            <button className="login__guest" onClick={handleGuestLogin}>
              Login as a Guest
            </button>
            <div className="login__divider">
              <span>or</span>
            </div>
            <button className="login__google" onClick={handleGoogleLogin}>
              Login with Google
            </button>
            <div className="login__divider">
              <span>or</span>
            </div>
            <form onSubmit={handleEmailLogin}>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <input
                type="password"
                placeholder="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button type="submit" className="login__submit">
                Login
              </button>
            </form>
            {authError && <p className="login__error">{authError}</p>}
            <button
              type="button"
              className="login__forgot"
              onClick={() => setModalView("reset")}
            >
              Forgot your password?
            </button>
            <div className="login__signup--wrapper">
              <button
                type="button"
                className="login__signup"
                onClick={() => setModalView("signup")}
              >
                Don't have an account?
              </button>
            </div>
          </>
        )}

        {modalView === "signup" && (
          <>
            <h2>Sign up to Summarist</h2>
            <button className="login__google" onClick={handleGoogleLogin}>
              Sign up with Google
            </button>
            <div className="login__divider">
              <span>or</span>
            </div>
            <form onSubmit={handleEmailSignup}>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <input
                type="password"
                placeholder="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button type="submit" className="login__submit">
                Sign up
              </button>
            </form>
            {authError && <p className="login__error">{authError}</p>}

            <div className="login__signup--wrapper">
              <button
                type="button"
                className="login__signup"
                onClick={() => setModalView("login")}
              >
                Already have an account?
              </button>
            </div>
          </>
        )}

        {modalView === "reset" && (
          <>
            <h2>Reset your password</h2>
            <form>
              <input type="email" placeholder="Email address" />
              <button type="submit" className="login__submit">
                Send reset password link
              </button>
            </form>

            <div className="login__signup--wrapper">
              <button
                type="button"
                className="login__signup"
                onClick={() => setModalView("login")}
              >
                Go to login
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
