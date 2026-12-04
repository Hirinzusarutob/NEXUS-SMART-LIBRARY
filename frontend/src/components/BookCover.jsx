
import { useEffect, useState } from "react";
import { BookOpen, LoaderCircle } from "lucide-react";

const coverCache = new Map();
let requestQueue = Promise.resolve();
let lastRequest = 0;

function getCachedCover(key) {
  try {
    return localStorage.getItem(`nexus_cover_${key}`);
  } catch {
    return null;
  }
}

function saveCover(key, url) {
  try {
    localStorage.setItem(`nexus_cover_${key}`, url);
  } catch {
    // Continue without persistent cover caching.
  }
}

function searchBookCover(book) {
  const cacheKey = String(book.id);

  if (coverCache.has(cacheKey)) {
    return Promise.resolve(coverCache.get(cacheKey));
  }

  const saved = getCachedCover(cacheKey);

  if (saved) {
    coverCache.set(cacheKey, saved);
    return Promise.resolve(saved);
  }

  const task = async () => {
    const wait = Math.max(0, 1100 - (Date.now() - lastRequest));
    if (wait) {
      await new Promise((resolve) => setTimeout(resolve, wait));
    }

    lastRequest = Date.now();

    const params = new URLSearchParams({
      title: book.title || "",
      author: book.author || "",
      limit: "1",
      fields: "title,author_name,cover_i"
    });

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?${params}`
      );

      if (!response.ok) return null;

      const data = await response.json();
      const result = data.docs?.[0];

      if (!result?.cover_i) return null;

      const url =
        `https://covers.openlibrary.org/b/id/${result.cover_i}-L.jpg`;

      coverCache.set(cacheKey, url);
      saveCover(cacheKey, url);

      return url;
    } catch {
      return null;
    }
  };

  const request = requestQueue.then(task, task);
  requestQueue = request.then(() => undefined, () => undefined);

  return request;
}

export default function BookCover({
  book,
  className = "",
  showFallback = true
}) {
  const [cover, setCover] = useState(
    book?.coverUrl || book?.cover || null
  );
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;

    if (book?.coverUrl || book?.cover) {
      setCover(book.coverUrl || book.cover);
      setFailed(false);
      return () => {
        active = false;
      };
    }

    setLoading(true);

    searchBookCover(book).then((url) => {
      if (!active) return;

      setCover(url);
      setFailed(!url);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [book?.id, book?.title, book?.author, book?.coverUrl, book?.cover]);

  if (cover && !failed) {
    return (
      <img
        className={`nexus-real-cover ${className}`}
        src={cover}
        alt={`Cover of ${book.title}`}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    );
  }

  if (!showFallback) return null;

  return (
    <div className={`nexus-cover-fallback ${className}`}>
      {loading ? (
        <LoaderCircle className="nexus-cover-loading" size={35} />
      ) : (
        <BookOpen size={48} />
      )}

      <span>{book?.title || "NEXUS BOOK"}</span>
      <small>{book?.author || "Library Collection"}</small>
    </div>
  );
}
