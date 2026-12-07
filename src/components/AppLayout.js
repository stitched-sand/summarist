"use client";

import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import SearchBar from "./SearchBar";
import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../lib/firebase";
import LoginModal from "./LoginModal";

export default function AppLayout({ children }) {
  const pathname = usePathname();
  const [user, setUser] = useState(null);

  const hideAppLayout =
    pathname === "/" || pathname === "/choose-plan";
    const[showLoginModal, setShowLoginModal] = useState(false);

   useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    setUser(user);

    if (user) {
      setShowLoginModal(false);
    }
  });

  return () => unsubscribe();
}, []);

  if (hideAppLayout) {
    return children;
  }

  return (
  <div className="app__layout">
    <Sidebar
      user={user}
      onLoginClick={() => setShowLoginModal(true)}
    />

    <div className="app__main">
      <SearchBar />
      {children}
    </div>

    {showLoginModal && (
      <LoginModal
        onClose={() => setShowLoginModal(false)}
      />
    )}
  </div>
);
}