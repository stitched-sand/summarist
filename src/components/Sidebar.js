"use client";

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

export default function Sidebar({ onLoginClick }) {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar__logo">
        <img src="/assets/logo.png" alt="Summarist" />
      </div>

      <nav className="sidebar__nav">
        <div className="sidebar__nav--top">
          <Link
            href="/for-you"
            className={`sidebar__link ${
              pathname === "/for-you" ? "sidebar__link--active" : ""
            }`}
          >
            <HiOutlineHome />
            <span>For you</span>
          </Link>

          <Link
            href="/library"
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

        <div className="sidebar__nav--bottom">
          <Link
            href="/settings"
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
            onClick={onLoginClick}
          >
            <HiOutlineLogout />
            <span>Login</span>
          </button>
        </div>
      </nav>
    </aside>
  );
}