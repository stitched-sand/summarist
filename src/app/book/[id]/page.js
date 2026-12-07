import BookDuration from "../../../components/BookDuration";
import {
  HiOutlineStar,
  HiOutlineClock,
  HiOutlineMicrophone,
  HiOutlineLightBulb,
} from "react-icons/hi";
import BookActions from "../../../components/BookActions";

export default async function BookPage({ params }) {
  const { id } = await params;
  const response = await fetch(
    `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`,
  );
  const book = await response.json();
  console.log(book);
  console.log("Book image URL:", book.imageLink);

  return (
    <main className="book">
      <section className="book__main">
        <div className="book__header">
          <h1>{book.title}</h1>
          <p className="book__author">{book.author}</p>
          <p className="book__subtitle">{book.subTitle}</p>
        </div>
        <div className="book__stats">
          <div className="book__stats--row">
            <div className="book__stat">
              <HiOutlineStar />
              <span>
                {book.averageRating} ({book.totalRating} ratings)
              </span>
            </div>
            <div className="book__stat">
              <HiOutlineClock />
              <BookDuration audioLink={book.audioLink} />
            </div>
          </div>
          <div className="book__stats--row">
            <div className="book__stat">
              <HiOutlineMicrophone />
              <span>{book.type}</span>
            </div>
            <div className="book__stat">
              <HiOutlineLightBulb />
              <span>{book.keyIdeas} Key ideas</span>
            </div>
          </div>
        </div>
        <BookActions
          bookId={book.id}
          subscriptionRequired={book.subscriptionRequired}
        />
        <section className="book__description">
          <h2>What's it about?</h2>

          <div className="book__tags">
            {book.tags.map((tag) => (
              <span className="book__tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <p>{book.bookDescription}</p>
          </section>
          <section className="book__author-info">
            <h2>
                About the author
            </h2>
            <p>{book.authorDescription}</p>
          </section>

    
        </section>
      <section className="book__side">
        <div className="book__cover">
          <img src={book.imageLink} alt={book.title} />
        </div>
      </section>
    </main>
  );
}
