"use client";

import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import SearchBar from "./SearchBar";

export default function AppLayout({ children }) {
  const pathname = usePathname();

  const hideAppLayout =
    pathname === "/" || pathname === "/choose-plan";

  if (hideAppLayout) {
    return children;
  }

  return (
    <div className="app__layout">
      <Sidebar />

      <div className="app__main">
        <SearchBar />
        {children}
      </div>
    </div>
  );
}