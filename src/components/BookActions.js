"use client";
import { useState, useEffect } from "react";
import {
  HiOutlineBookOpen,
  HiOutlineMicrophone,
  HiOutlineBookmark,
} from "react-icons/hi";
import LoginModal from "./LoginModal";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function BookActions({ bookId, subscriptionRequired }) {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const router = useRouter();

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    console.log("BookActions Firebase user:", currentUser);

    setUser(currentUser);
    setAuthChecked(true);
  });

  return () => unsubscribe();
}, []);

  function handleBookAction() {
    if (!authChecked) return;
    console.log("BookActions state:", { authChecked, user });
    if (user) {
      router.push(`/player/${bookId}`)
    } else {
      setShowLoginModal(true);
    }
  }

  return (
    <div className="book__actions">
      <div className="book__action--buttons">
        <button
          className="book__action--btn"
          onClick={handleBookAction}
        >
          <HiOutlineBookOpen />
          <span>Read</span>
        </button>
        <button
          className="book__action--btn"
          onClick={handleBookAction}
        >
          <HiOutlineMicrophone />
          <span>Listen</span>
        </button>
      </div>
      <button
        className="book__library--button"
        onClick={() => setShowLoginModal(true)}
      >
        <HiOutlineBookmark />
        <span>Add title to My Library</span>
      </button>

      {showLoginModal && (
        <LoginModal onClose={() => setShowLoginModal(false)} />
      )}
    </div>
  );
}
