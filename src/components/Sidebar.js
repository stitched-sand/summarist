"use client";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HiOutlineHome,
  HiOutlineBookmark,
  HiOutlinePencilAlt,
  HiOutlineSearch,
  HiOutlineCog,
  HiOutlineQuestionMarkCircle,
  HiOutlineLogout,
} from "react-icons/hi";

export default function Sidebar({
  user,
  isOpen,
  onClose,
  onLoginClick,
  fontSize,
  setFontSize,
}) {
  const pathname = usePathname();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <aside className={`sidebar ${isOpen ? "sidebar--open" : ""}`}>
      <div className="sidebar__logo">
        <img src="/assets/logo.png" alt="Summarist" />
      </div>

      <nav className="sidebar__nav">
        <div className="sidebar__nav--top">
          <Link
            href="/for-you"
            onClick={onClose}
            className={`sidebar__link ${
              pathname === "/for-you" ? "sidebar__link--active" : ""
            }`}
          >
            <HiOutlineHome />
            <span>For you</span>
          </Link>

          <Link
            href="/library"
            onClick={onClose}
            className={`sidebar__link ${
              pathname === "/library" ? "sidebar__link--active" : ""
            }`}
          >
            <HiOutlineBookmark />
            <span>My Library</span>
          </Link>

          <button className="sidebar__link sidebar__link--disabled" disabled>
            <HiOutlinePencilAlt />
            <span>Highlights</span>
          </button>

          <button className="sidebar__link sidebar__link--disabled" disabled>
            <HiOutlineSearch />
            <span>Search</span>
          </button>
        </div>

        {pathname.startsWith("/player/") && (
          <div className="sidebar__font-size">
            <button
              className={`sidebar__font-size-button ${
                fontSize === 16 ? "sidebar__font-size--active" : ""
              }`}
              onClick={() => setFontSize(16)}
              aria-label="Small text"
            >
              Aa
            </button>

            <button
              className={`sidebar__font-size-button ${
                fontSize === 18 ? "sidebar__font-size--active" : ""
              }`}
              onClick={() => setFontSize(18)}
              aria-label="Medium text"
            >
              Aa
            </button>

            <button
              className={`sidebar__font-size-button ${
                fontSize === 20 ? "sidebar__font-size--active" : ""
              }`}
              onClick={() => setFontSize(20)}
              aria-label="Large text"
            >
              Aa
            </button>

            <button
              className={`sidebar__font-size-button ${
                fontSize === 22 ? "sidebar__font-size--active" : ""
              }`}
              onClick={() => setFontSize(22)}
              aria-label="Extra large text"
            >
              Aa
            </button>
          </div>
        )}

        <div className="sidebar__nav--bottom">
          <Link
            href="/settings"
            onClick={onClose}
            className={`sidebar__link ${
              pathname === "/settings" ? "sidebar__link--active" : ""
            }`}
          >
            <HiOutlineCog />
            <span>Settings</span>
          </Link>

          <button className="sidebar__link sidebar__link--disabled" disabled>
            <HiOutlineQuestionMarkCircle />
            <span>Help &amp; Support</span>
          </button>

          <button
            className="sidebar__link"
            onClick={() => {
              onClose();
              user ? handleLogout() : onLoginClick();
            }}
          >
            <HiOutlineLogout />
            <span>{user ? "Logout" : "Login"}</span>
          </button>
        </div>
      </nav>
    </aside>
  );
}
