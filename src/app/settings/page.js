"use client";

import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../lib/firebase";
import LoginModal from "../../components/LoginModal";
import Link from "next/link";
import SettingsSkeleton from "../../components/SettingsSkeleton";

export default function SettingsPage() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const isLoggedIn = user && !user.isAnonymous;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthChecked(true);
    });
    return () => unsubscribe();
  }, []);

  if (!authChecked) {
    return <SettingsSkeleton />;
  }

  if (!isLoggedIn) {
    return (
      <main className="settings">
        <div className="settings__content">
          <h1>Settings</h1>
          <hr />

          <div className="settings__logged-out">
            <img src="/assets/login.png" alt="Login illustration" />
            <h2>Log in to your account to see your details.</h2>

            <button onClick={() => setShowLoginModal(true)}>Login</button>

            {showLoginModal && (
              <LoginModal onClose={() => setShowLoginModal(false)} />
            )}
          </div>
        </div>
      </main>
    );
  }
  return (
    <main className="settings">
      <div className="settings__content">
        <h1>Settings</h1>
        <hr />

        <section className="settings__subscription">
          <h2>Your Subscription plan</h2>
          <p>Basic</p>
          <Link href="/choose-plan">Upgrade to Premium</Link>
        </section>

        <hr />

        <section className="settings__email">
          <h2>Email</h2>
          <p>{user.email}</p>
        </section>
      </div>
    </main>
  );
}
