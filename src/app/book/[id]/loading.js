export default function BookLoading() {
  return (
    <main className="book">
      <section className="book__main">
        <div className="book__header--skeleton">
          <div className="book__skeleton--title"></div>
          <div className="book__skeleton--author"></div>
          <div className="book__skeleton--subtitle"></div>
        </div>
        <div className="book__stats-skeleton"></div>
        <div className="book__actions--skeleton"></div>
        <section className="book__description">
          <h2>What's it about?</h2>
          <div className="book__tags-skeleton"></div>
          <div className="book__description-skeleton"></div>
        </section>
        <section className="book__author-info">
          <h2>About the author</h2>
          <div className="book__author-skeleton"></div>
        </section>
      </section>

      <section className="book__side">
        <div className="book__cover-skeleton"></div>
      </section>
    </main>
  );
}
