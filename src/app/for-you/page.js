export default async function ForYou() {

  const response = await fetch(
    "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=selected"
  );

  const selectedBooks = await response.json();
  const selectedBook = selectedBooks[0];
  return (
    <main>
      <section className="selected">
        <h1>Selected just for you</h1>

        <div className="selected__book">
            <div className="selected__subtitle">
            <p>{selectedBook.subTitle}</p>
            </div>

            <div className="selected__cover">
            <img 
            src={selectedBook.imageLink}
            alt={selectedBook.title}
            />
            </div>
            <div className="selected__details">
            <h2>{selectedBook.title}</h2>
            <p>{selectedBook.author}</p>
            </div>
        </div>
      </section>
    </main>
  );
}