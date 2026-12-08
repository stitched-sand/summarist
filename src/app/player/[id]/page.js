import AudioPlayer from "../../../components/AudioPlayer";

export default async function PlayerPage({ params }) {
  const { id } = await params;
  const response = await fetch(
    `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`,
  );

  const book = await response.json();

  return (
    <main className="player">
      <section className="player__content">
        <h1>{book.title}</h1>
        <hr className="player__divider"/>
        <p className="player__summary">{book.summary}</p>
      </section>
      <AudioPlayer book={book} audioLink={book.audioLink}/>
    </main>
  );
}

