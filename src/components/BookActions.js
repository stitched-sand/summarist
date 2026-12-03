"use client";
import { useState } from "react";
import {
  HiOutlineBookOpen,
  HiOutlineMicrophone,
  HiOutlineBookmark,
} from "react-icons/hi";
import LoginModal from "./LoginModal";

export default function BookActions({ bookId, subscriptionRequired }) {
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <div className="book__actions">
      <div className="book__action--buttons">
        <button
          className="book__action--btn"
          onClick={() => setShowLoginModal(true)}
        >
          <HiOutlineBookOpen />
          <span>Read</span>
        </button>
        <button
          className="book__action--btn"
          onClick={() => setShowLoginModal(true)}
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
