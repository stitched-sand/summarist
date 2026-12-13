import BookCard from "../../components/BookCard";
import Link from "next/link";
import BookDuration from "../../components/BookDuration";

export default async function ForYou() {
  const [selectedResponse, recommendedResponse, suggestedResponse] =
    await Promise.all([
      fetch(
        "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=selected",
      ),
      fetch(
        "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended",
      ),
      fetch(
        "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=suggested",
      ),
    ]);

  const [selectedBooks, recommendedBooks, suggestedBooks] = await Promise.all([
    selectedResponse.json(),
    recommendedResponse.json(),
    suggestedResponse.json(),
  ]);

  const selectedBook = selectedBooks[0];

  console.log("Selected book:", selectedBook);
  console.log("Recommended books:", recommendedBooks);
  console.log("Suggested books:", suggestedBooks);

  return (
    <main>
      <section className="selected">
        <h1>Selected just for you</h1>

        <div className="selected__book">
          <div className="selected__subtitle">
            <p>{selectedBook.subTitle}</p>
          </div>

          <div className="selected__cover">
            <img src={selectedBook.imageLink} alt={selectedBook.title} />
          </div>
          <div className="selected__details">
            <h2>{selectedBook.title}</h2>
            <p>{selectedBook.author}</p>
            <Link
              href={`/book/${selectedBook.id}`}
              className="selected__listen"
            >
              <span className="selected__play">
                <span className="selected__play-triangle"></span>
              </span>

              <BookDuration audioLink={selectedBook.audioLink} />
            </Link>
          </div>
        </div>
      </section>
      <section className="recommended">
        <h2>Recommended For You</h2>
        <p className="recommended__description">We think you'll like these</p>

        <div className="recommended__books">
          {recommendedBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      <section className="suggested">
        <h2>Suggested Books</h2>
        <p className="suggested__description">Browse those books</p>

        <div className="suggested__books">
          {suggestedBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </main>
  );
}
