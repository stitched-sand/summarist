import Link from "next/link";
import { HiOutlineStar, HiOutlineClock } from "react-icons/hi";
import BookDuration from "./BookDuration";

export default function BookCard({ book }) {
  return (
    <Link href={`/book/${book.id}`} className="book-card">
      <div className="book-card__cover">
        <img src={book.imageLink} alt={book.title} />

        {book.subscriptionRequired && (
          <span className="book-card__premium">Premium</span>
        )}
      </div>

      <h3>{book.title}</h3>
      <p className="book-card__author">{book.author}</p>
      <p className="book-card__subtitle">{book.subTitle}</p>

      <div className="book-card__meta">
        <HiOutlineClock />
        <BookDuration audioLink={book.audioLink} />

        <HiOutlineStar />
        <span>{book.averageRating}</span>
      </div>
    </Link>
  );
}
