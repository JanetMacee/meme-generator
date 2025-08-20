import React, { useState } from "react";
const url = "https://icanhazdadjoke.com";

function App() {
  const [meme, setMeme] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchMeme = async () => {
    setLoading(true);
    setCopied(false);
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        throw new Error(`Response status:${response.status}`);
      }
      const result = await response.json();
      setMeme(result);
      setHistory((prev) =>
        result.joke && !prev.includes(result.joke)
          ? [result.joke, ...prev]
          : prev
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (meme && meme.joke) {
      navigator.clipboard.writeText(meme.joke);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const addToFavorites = () => {
    if (meme && meme.joke && !favorites.includes(meme.joke)) {
      setFavorites([meme.joke, ...favorites]);
    }
  };

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <div
      className={`d-flex justify-content-center align-items-center min-vh-100 ${
        darkMode ? "bg-dark text-light" : "bg-light"
      }`}
    >
      <div className="text-center p-4 rounded shadow" style={{ minWidth: 350 }}>
        <div className="mb-3">
          <button
            className="btn btn-secondary btn-sm me-2"
            onClick={toggleDarkMode}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
        <div className="mb-4">
          {loading ? (
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          ) : (
            <div>
              <div className="mb-3" style={{ minHeight: 60 }}>
                {meme ? meme.joke : "Click the button to get a joke!"}
              </div>
              <button
                className="btn btn-primary me-2"
                type="button"
                onClick={fetchMeme}
              >
                Get a new joke
              </button>
              <button
                className="btn btn-outline-success me-2"
                type="button"
                onClick={copyToClipboard}
                disabled={!meme}
              >
                {copied ? "Copied!" : "Copy"}
              </button>
              <button
                className="btn btn-outline-warning"
                type="button"
                onClick={addToFavorites}
                disabled={!meme || favorites.includes(meme?.joke)}
              >
                {favorites.includes(meme?.joke) ? "Favorited" : "Favorite"}
              </button>
            </div>
          )}
        </div>
        {history.length > 0 && (
          <div className="mb-3">
            <h6>Joke History</h6>
            <ul className="list-group small">
              {history.slice(0, 5).map((j, i) => (
                <li className="list-group-item" key={i}>
                  {j}
                </li>
              ))}
            </ul>
          </div>
        )}
        {favorites.length > 0 && (
          <div>
            <h6>Favorites</h6>
            <ul className="list-group small">
              {favorites.map((j, i) => (
                <li className="list-group-item list-group-item-warning" key={i}>
                  {j}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
