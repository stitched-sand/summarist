"use client";
import { useState, useEffect } from "react";
import { HiOutlineSearch, HiOutlineClock, HiOutlineMenu } from "react-icons/hi";
import BookDuration from "./BookDuration";
import Link from "next/link";

export default function SearchBar({ onMenuClick }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      console.log("Debounced search", searchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    if (!debouncedSearch) {
      setSearchResults([]);
      return;
    }
    async function fetchBooks() {
      setIsLoading(true);

      try {
        const response = await fetch(
          `https://us-central1-summaristt.cloudfunctions.net/getBooksByAuthorOrTitle?search=${encodeURIComponent(debouncedSearch)}`,
        );
        const books = await response.json();
        console.log("Search results:", books);
        setSearchResults(books);
      } catch (error) {
        console.error("Failed t fetch book", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchBooks();
  }, [debouncedSearch]);

  return (
    <header className="search__header">
      <div className="search__wrapper">
        <input
          type="text"
          placeholder="Search for books"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <button type="button" aria-label="Search">
          <HiOutlineSearch />
        </button>
        {searchTerm.trim() !== "" && (
          <div className="search__dropdown">
            {searchResults.map((book) => (
              <Link
                key={book.id}
                href={`/book/${book.id}`}
                className="search__result"
              >
                <div className="search__result--cover">
                  <img src={book.imageLink} alt={book.title} />
                </div>
                <div className="search__result--info">
                  <div className="search__result--title">{book.title}</div>
                  <div className="search__result--author">{book.author}</div>
                  <div className="search__result--duration">
                    <HiOutlineClock />
                    <BookDuration audioLink={book.audioLink} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
            </div>

      <button
        className="search__menu"
        type="button"
        aria-label="Open navigation menu"
        onClick={onMenuClick}
      >
        <HiOutlineMenu />
      </button>
    </header>
  );
}
