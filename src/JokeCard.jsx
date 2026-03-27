import React from "react";

export default function JokeCard({
  imageUrl,
  joke,
  loading,
  error,
  onNewJoke
}) {
  const showLoading = loading;
  const showError = !loading && Boolean(error);
  const showJoke = !loading && !error && Boolean(joke);

  return (
    <main className="card" aria-live="polite">
      <div className="imageWrap">
        {imageUrl ? (
          <img
            className="image"
            src={imageUrl}
            alt="A random cartoon-style funny image"
            loading="lazy"
          />
        ) : (
          <div className="imageSkeleton" />
        )}
      </div>

      <h1 className="title">Random Joke Generator</h1>

      {showLoading ? <p className="status">Loading a fresh joke…</p> : null}
      {showError ? <p className="status error">{error}</p> : null}

      {showJoke ? (
        <section className="joke">
          <p className="setup">{joke.setup}</p>
          <p className="punchline">{joke.punchline}</p>
        </section>
      ) : null}

      <button className="button" onClick={onNewJoke} disabled={loading}>
        {loading ? "Fetching…" : "Get New Joke"}
      </button>
    </main>
  );
}

