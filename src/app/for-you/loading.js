
function BookCardSkeleton() {
  return (
    <div className="book-card skeleton">
      <div className="skeleton__cover"></div>
      <div className="skeleton__line skeleton__title"></div>
      <div className="skeleton__line skeleton__author"></div>
      <div className="skeleton__line skeleton__subtitle"></div>
      <div className="skeleton__line skeleton__meta"></div>
    </div>
  );
}

export default function Loading() {
  return (
    <main>
      <section className="selected">
        <h1>Selected just for you</h1>
        <div className="selected__skeleton"></div>
      </section>

      <section className="recommended">
        <h2>Recommended For You</h2>
        <p className="recommended__description">
          We think you'll like these
        </p>
        <div className="recommended__books">
          {Array.from({ length: 5 }).map((_, index) => (
            <BookCardSkeleton key={index} />
          ))}
        </div>
      </section>

      <section className="suggested">
        <h2>Suggested Books</h2>
        <p className="suggested__description">Browse those books</p>
        <div className="suggested__books">
          {Array.from({ length: 5 }).map((_, index) => (
            <BookCardSkeleton key={index} />
          ))}
        </div>
      </section>
    </main>
  );
}