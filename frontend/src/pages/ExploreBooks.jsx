
import React, {
  useState,
  useMemo,
  useEffect,
  useCallback,
  useRef,
} from "react";

import {
  Search,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Library,
  Filter,
  ArrowUpDown,
  Languages,
  User,
  Hash,
  Calendar,
  BookMarked,
  Sparkles,
  RotateCcw,
  SearchX,
  Info,
  CheckCircle2,
  BookCopy,
  GraduationCap,
  Heart,
  Download,
  Clock,
  TrendingUp,
  Star,
  BookPlus,
  CircleCheck,
  CircleX,
  History,
  PanelTop,
  Grid3X3,
  ListFilter,
  BookText,
  FileText,
  Building2,
  BookmarkPlus,
  BookmarkX,
  ExternalLink,
  ChevronUp,
  CircleHelp,
  LibraryBig,
  ChartNoAxesCombined,
  RefreshCw,
} from "lucide-react";

import allBooks from "../data/nexusBooks.js";
import "./ExploreBooks.css";

/* =========================================================
   NEXUS SMART LIBRARY
   ADVANCED EXPLORE BOOKS
   VERSION 3.0
========================================================= */

/* =========================================================
   APPLICATION CONSTANTS
========================================================= */

const STORAGE_KEYS = {
  saved: "nexus_saved_books",
  recent: "nexus_recent_books",
  progress: "nexus_reading_progress",
  preferences: "nexus_explore_preferences",
};

const DEFAULT_PAGE_SIZE = 12;

const PAGE_SIZE_OPTIONS = [8, 12, 16, 20, 24, 36];

const CATEGORY_OPTIONS = [
  "All Books",
  "Fiction",
  "Non-Fiction",
  "Kannada Fiction",
  "Kannada Non-Fiction",
  "Competitive Exams",
];

const LANGUAGE_OPTIONS = [
  "All Languages",
  "English",
  "Kannada",
];

const AVAILABILITY_OPTIONS = [
  "All Availability",
  "Available",
  "Issued",
];

const SORT_OPTIONS = [
  { label: "Recently Added", value: "recent" },
  { label: "Title: A to Z", value: "title-asc" },
  { label: "Title: Z to A", value: "title-desc" },
  { label: "Author: A to Z", value: "author-asc" },
  { label: "Author: Z to A", value: "author-desc" },
  { label: "Category", value: "category" },
  { label: "Recently Published", value: "year-desc" },
  { label: "Oldest Published", value: "year-asc" },
];

const CATEGORY_ICONS = {
  "All Books": Library,
  Fiction: BookOpen,
  "Non-Fiction": BookMarked,
  "Kannada Fiction": Languages,
  "Kannada Non-Fiction": BookCopy,
  "Competitive Exams": GraduationCap,
};

/* =========================================================
   SAFE STORAGE HELPERS
========================================================= */

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);

    if (!value) {
      return fallback;
    }

    return JSON.parse(value);
  } catch (error) {
    console.warn(`NEXUS storage read failed: ${key}`, error);
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`NEXUS storage write failed: ${key}`, error);
    return false;
  }
}

/* =========================================================
   BOOK DATA HELPERS
========================================================= */

function safeText(value, fallback = "") {
  if (value === null || value === undefined) {
    return fallback;
  }

  if (Array.isArray(value)) {
    return value.join(", ");
  }

  return String(value).trim() || fallback;
}

function getBookTitle(book) {
  return safeText(
    book?.title ||
    book?.name ||
    book?.bookName ||
    book?.bookTitle,
    "Untitled Book"
  );
}

function getBookAuthor(book) {
  return safeText(
    book?.author ||
    book?.authors ||
    book?.writer,
    "Unknown Author"
  );
}

function getBookCategory(book) {
  return safeText(
    book?.category ||
    book?.genre ||
    book?.type ||
    book?.subject,
    "General"
  );
}

function getBookLanguage(book) {
  const language = safeText(
    book?.language || book?.lang,
    ""
  );

  if (language) {
    return language;
  }

  const title = getBookTitle(book);

  if (/[\u0C80-\u0CFF]/.test(title)) {
    return "Kannada";
  }

  return "English";
}

function getBookDescription(book) {
  return safeText(
    book?.description ||
    book?.summary ||
    book?.details ||
    book?.about,
    "Explore this book in the NEXUS Smart Library collection."
  );
}

function getBookImage(book) {
  return (
    book?.coverImage ||
    book?.image ||
    book?.imageUrl ||
    book?.thumbnail ||
    book?.cover ||
    ""
  );
}

function getBookPublisher(book) {
  return safeText(book?.publisher, "Not specified");
}

function getBookYear(book) {
  return safeText(
    book?.year ||
    book?.publishedYear ||
    book?.publicationYear,
    "Not specified"
  );
}

function getBookISBN(book) {
  return safeText(book?.isbn, "Not assigned");
}

function getBookEdition(book) {
  return safeText(book?.edition, "Not specified");
}

function getBookPages(book) {
  return safeText(
    book?.pages ||
    book?.pageCount,
    "Not specified"
  );
}

function getBookId(book, index = 0) {
  return safeText(
    book?.id ||
    book?.bookId ||
    book?.isbn,
    `NEXUS-${index + 1}`
  );
}

function getBookAvailability(book) {
  if (book?.available === false) {
    return false;
  }

  if (book?.status) {
    const status = String(book.status).toLowerCase();

    if (
      status.includes("issued") ||
      status.includes("unavailable") ||
      status.includes("borrowed")
    ) {
      return false;
    }
  }

  if (
    Number(book?.availableCopies) === 0 &&
    book?.availableCopies !== undefined
  ) {
    return false;
  }

  return true;
}

function getCategoryGroup(book) {
  const category = getBookCategory(book).toLowerCase();
  const language = getBookLanguage(book).toLowerCase();

  if (
    category.includes("competitive") ||
    category.includes("exam") ||
    category.includes("upsc") ||
    category.includes("kas")
  ) {
    return "Competitive Exams";
  }

  if (language === "kannada") {
    if (
      category.includes("non-fiction") ||
      category.includes("nonfiction") ||
      category.includes("non fiction") ||
      category.includes("autobiography") ||
      category.includes("biography") ||
      category.includes("history") ||
      category.includes("science")
    ) {
      return "Kannada Non-Fiction";
    }

    return "Kannada Fiction";
  }

  if (
    category.includes("non-fiction") ||
    category.includes("nonfiction") ||
    category.includes("non fiction") ||
    category.includes("self-help") ||
    category.includes("autobiography") ||
    category.includes("biography") ||
    category.includes("history") ||
    category.includes("science") ||
    category.includes("personal development")
  ) {
    return "Non-Fiction";
  }

  return "Fiction";
}

function getBookSearchText(book) {
  return [
    getBookTitle(book),
    getBookAuthor(book),
    getBookCategory(book),
    getBookLanguage(book),
    getBookDescription(book),
    getBookPublisher(book),
    getBookISBN(book),
    getBookYear(book),
    getBookId(book),
    getCategoryGroup(book),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function normalizeBook(book, index) {
  return {
    ...book,
    id: getBookId(book, index),
    title: getBookTitle(book),
    author: getBookAuthor(book),
    category: getBookCategory(book),
    language: getBookLanguage(book),
    description: getBookDescription(book),
    publisher: getBookPublisher(book),
    year: getBookYear(book),
    isbn: getBookISBN(book),
    edition: getBookEdition(book),
    pages: getBookPages(book),
    libraryCategory: getCategoryGroup(book),
    available: getBookAvailability(book),
    image: getBookImage(book),
    originalIndex: index,
    searchText: getBookSearchText(book),
  };
}

/* =========================================================
   CSV EXPORT HELPER
========================================================= */

function exportBooksToCSV(books) {
  const headings = [
    "Book ID",
    "Title",
    "Author",
    "Category",
    "Language",
    "Publisher",
    "Year",
    "Availability",
    "ISBN",
  ];

  const rows = books.map((book) => [
    book.id,
    book.title,
    book.author,
    book.category,
    book.language,
    book.publisher,
    book.year,
    book.available ? "Available" : "Issued",
    book.isbn,
  ]);

  const escapeCSV = (value) => {
    const text = String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
  };

  const csv = [
    headings,
    ...rows,
  ]
    .map((row) => row.map(escapeCSV).join(","))
    .join("\n");

  const blob = new Blob(
    ["\uFEFF" + csv],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = "nexus-library-books.csv";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  URL.revokeObjectURL(url);
}

/* =========================================================
   BOOK COVER COMPONENT
========================================================= */

function BookCover({ book, compact = false }) {
  const [imageError, setImageError] = useState(false);

  const title = getBookTitle(book);
  const author = getBookAuthor(book);
  const image = getBookImage(book);

  const initials = title
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  useEffect(() => {
    setImageError(false);
  }, [image]);

  if (image && !imageError) {
    return (
      <div
        className={`nexus-book-cover ${
          compact ? "compact" : ""
        }`}
      >
        <img
          src={image}
          alt={`${title} book cover`}
          loading="lazy"
          onError={() => setImageError(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`nexus-book-cover nexus-cover-placeholder ${
        compact ? "compact" : ""
      }`}
    >
      <div className="nexus-cover-decoration">
        <BookOpen size={compact ? 25 : 38} />

        <span className="nexus-cover-initials">
          {initials || "NB"}
        </span>

        <span className="nexus-cover-title">
          {title}
        </span>

        <span className="nexus-cover-author">
          {author}
        </span>

        <span className="nexus-cover-brand">
          NEXUS LIBRARY
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   BOOK CARD COMPONENT
========================================================= */

function BookCard({
  book,
  index,
  viewMode,
  isSaved,
  progress,
  onToggleSave,
  onViewDetails,
}) {
  const title = book.title;
  const author = book.author;
  const category = book.category;
  const language = book.language;
  const available = book.available;

  return (
    <article
      className={`nexus-book-card ${
        viewMode === "list" ? "nexus-list-card" : ""
      }`}
      style={{
        animationDelay: `${index * 35}ms`,
      }}
    >
      <div className="nexus-book-card-cover">
        <BookCover book={book} />

        <span
          className={`nexus-availability-badge ${
            available ? "available" : "issued"
          }`}
        >
          {available ? "Available" : "Issued"}
        </span>

        <button
          type="button"
          className={`nexus-save-button ${
            isSaved ? "saved" : ""
          }`}
          onClick={() => onToggleSave(book.id)}
          aria-label={
            isSaved ? "Remove saved book" : "Save book"
          }
          title={
            isSaved ? "Remove bookmark" : "Save book"
          }
        >
          {isSaved ? (
            <BookmarkCheck size={19} />
          ) : (
            <Bookmark size={19} />
          )}
        </button>
      </div>

      <div className="nexus-book-card-content">
        <div className="nexus-book-card-topline">
          <span className="nexus-book-category">
            {category}
          </span>

          <span className="nexus-book-language">
            <Languages size={13} />
            {language}
          </span>
        </div>

        <h3 className="nexus-book-title">
          {title}
        </h3>

        <p className="nexus-book-author">
          <User size={14} />
          {author}
        </p>

        <p className="nexus-book-description">
          {book.description}
        </p>

        {progress > 0 && (
          <div className="nexus-reading-progress">
            <div className="nexus-progress-heading">
              <span>Reading Progress</span>
              <strong>{progress}%</strong>
            </div>

            <div className="nexus-progress-track">
              <span
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>
          </div>
        )}

        <div className="nexus-book-card-footer">
          <span className="nexus-book-id">
            <Hash size={13} />
            {book.id}
          </span>

          <button
            type="button"
            className="nexus-view-book-button"
            onClick={() => onViewDetails(book)}
          >
            View Details
            <Eye size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   BOOK DETAILS MODAL
========================================================= */

function BookDetailsModal({
  book,
  onClose,
  onToggleSave,
  isSaved,
  progress,
  onProgressChange,
}) {
  if (!book) {
    return null;
  }

  const available = book.available;

  return (
    <div
      className="nexus-modal-overlay"
      onClick={onClose}
      role="presentation"
    >
      <section
        className="nexus-book-details-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Details for ${book.title}`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="nexus-modal-close"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={21} />
        </button>

        <div className="nexus-modal-layout">
          <div className="nexus-modal-cover">
            <BookCover book={book} />
          </div>

          <div className="nexus-modal-information">
            <span className="nexus-modal-eyebrow">
              <Sparkles size={15} />
              NEXUS SMART LIBRARY
            </span>

            <h2>{book.title}</h2>

            <p className="nexus-modal-author">
              Written by {book.author}
            </p>

            <div className="nexus-modal-status">
              <span
                className={
                  available
                    ? "nexus-status-available"
                    : "nexus-status-issued"
                }
              >
                {available
                  ? "Available in Library"
                  : "Currently Issued"}
              </span>
            </div>

            <div className="nexus-modal-info-grid">
              <div>
                <span>Category</span>
                <strong>{book.category}</strong>
              </div>

              <div>
                <span>Collection</span>
                <strong>{book.libraryCategory}</strong>
              </div>

              <div>
                <span>Language</span>
                <strong>{book.language}</strong>
              </div>

              <div>
                <span>Book ID</span>
                <strong>{book.id}</strong>
              </div>

              <div>
                <span>Publisher</span>
                <strong>{book.publisher}</strong>
              </div>

              <div>
                <span>Published Year</span>
                <strong>{book.year}</strong>
              </div>

              <div>
                <span>Edition</span>
                <strong>{book.edition}</strong>
              </div>

              <div>
                <span>ISBN</span>
                <strong>{book.isbn}</strong>
              </div>

              <div>
                <span>Pages</span>
                <strong>{book.pages}</strong>
              </div>
            </div>

            <div className="nexus-modal-description">
              <h3>About This Book</h3>
              <p>{book.description}</p>
            </div>

            <div className="nexus-modal-progress">
              <div className="nexus-progress-heading">
                <strong>My Reading Progress</strong>
                <span>{progress}%</span>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={progress}
                onChange={(event) =>
                  onProgressChange(
                    book.id,
                    Number(event.target.value)
                  )
                }
              />

              <p>
                Update your reading progress from 0% to 100%.
              </p>
            </div>

            <div className="nexus-modal-actions">
              <button
                type="button"
                className="nexus-primary-action"
                onClick={() => onToggleSave(book.id)}
              >
                {isSaved ? (
                  <BookmarkCheck size={17} />
                ) : (
                  <Bookmark size={17} />
                )}

                {isSaved
                  ? "Saved to My Books"
                  : "Save This Book"}
              </button>

              <button
                type="button"
                className="nexus-secondary-action"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   EMPTY STATE COMPONENT
========================================================= */

function EmptyBooksState({ onReset }) {
  return (
    <div className="nexus-empty-state">
      <div className="nexus-empty-icon">
        <SearchX size={45} />
      </div>

      <h2>No Books Found</h2>

      <p>
        We couldn't find any books matching your search.
        Try another title, author, language, or category.
      </p>

      <button
        type="button"
        className="nexus-reset-button"
        onClick={onReset}
      >
        <RotateCcw size={16} />
        Reset All Filters
      </button>
    </div>
  );
}

/* =========================================================
   QUICK STATISTIC COMPONENT
========================================================= */

function QuickStatistic({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="nexus-header-stat">
      <Icon size={19} />

      <div>
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN EXPLORE BOOKS PAGE
========================================================= */

export default function ExploreBooks({
  books: booksFromProps,
  onNavigate,
  onOpenBook,
}) {
  /* =======================================================
     REFS
  ======================================================= */

  const searchInputRef = useRef(null);

  /* =======================================================
     SEARCH AND FILTER STATE
  ======================================================= */

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All Books");

  const [selectedLanguage, setSelectedLanguage] =
    useState("All Languages");

  const [selectedAvailability, setSelectedAvailability] =
    useState("All Availability");

  const [sortBy, setSortBy] = useState("recent");

  /* =======================================================
     DISPLAY STATE
  ======================================================= */

  const [viewMode, setViewMode] = useState("grid");

  const [currentPage, setCurrentPage] = useState(1);

  const [pageSize, setPageSize] =
    useState(DEFAULT_PAGE_SIZE);

  const [showFilters, setShowFilters] = useState(false);

  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const [showRecentOnly, setShowRecentOnly] = useState(false);

  /* =======================================================
     LOCAL STORAGE STATE
  ======================================================= */

  const [savedBooks, setSavedBooks] = useState(() => {
    const stored = readStorage(
      STORAGE_KEYS.saved,
      []
    );

    return Array.isArray(stored) ? stored : [];
  });

  const [recentBooks, setRecentBooks] = useState(() => {
    const stored = readStorage(
      STORAGE_KEYS.recent,
      []
    );

    return Array.isArray(stored) ? stored : [];
  });

  const [readingProgress, setReadingProgress] = useState(() => {
    const stored = readStorage(
      STORAGE_KEYS.progress,
      {}
    );

    return stored && typeof stored === "object"
      ? stored
      : {};
  });

  /* =======================================================
     MODAL STATE
  ======================================================= */

  const [selectedBook, setSelectedBook] = useState(null);

  /* =======================================================
     CATALOGUE SOURCE
  ======================================================= */

  const sourceBooks = useMemo(() => {
    if (Array.isArray(booksFromProps)) {
      return booksFromProps;
    }

    if (Array.isArray(allBooks)) {
      return allBooks;
    }

    return [];
  }, [booksFromProps]);

  /* =======================================================
     NORMALIZE CATALOGUE
  ======================================================= */

  const normalizedBooks = useMemo(() => {
    return sourceBooks.map((book, index) =>
      normalizeBook(book, index)
    );
  }, [sourceBooks]);

  /* =======================================================
     SAVE USER DATA
  ======================================================= */

  useEffect(() => {
    writeStorage(
      STORAGE_KEYS.saved,
      savedBooks
    );
  }, [savedBooks]);

  useEffect(() => {
    writeStorage(
      STORAGE_KEYS.recent,
      recentBooks
    );
  }, [recentBooks]);

  useEffect(() => {
    writeStorage(
      STORAGE_KEYS.progress,
      readingProgress
    );
  }, [readingProgress]);

  /* =======================================================
     GLOBAL KEYBOARD SHORTCUTS
  ======================================================= */

  useEffect(() => {
    function handleKeyboard(event) {
      const activeTag =
        document.activeElement?.tagName;

      const typing =
        activeTag === "INPUT" ||
        activeTag === "TEXTAREA" ||
        activeTag === "SELECT";

      if (
        event.key === "/" &&
        !typing &&
        !event.ctrlKey &&
        !event.metaKey
      ) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }

      if (event.key === "Escape") {
        setSelectedBook(null);
        setShowFilters(false);
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyboard
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyboard
      );
    };
  }, []);

  /* =======================================================
     SEARCH AND FILTER LOGIC
  ======================================================= */

  const filteredBooks = useMemo(() => {
    let result = [...normalizedBooks];

    const query = searchTerm
      .trim()
      .toLowerCase();

    if (query) {
      result = result.filter((book) =>
        book.searchText.includes(query)
      );
    }

    if (selectedCategory !== "All Books") {
      result = result.filter(
        (book) =>
          book.libraryCategory === selectedCategory
      );
    }

    if (selectedLanguage !== "All Languages") {
      result = result.filter(
        (book) =>
          book.language.toLowerCase() ===
          selectedLanguage.toLowerCase()
      );
    }

    if (selectedAvailability === "Available") {
      result = result.filter(
        (book) => book.available
      );
    }

    if (selectedAvailability === "Issued") {
      result = result.filter(
        (book) => !book.available
      );
    }

    if (showSavedOnly) {
      result = result.filter(
        (book) => savedBooks.includes(book.id)
      );
    }

    if (showRecentOnly) {
      result = result
        .filter((book) =>
          recentBooks.includes(book.id)
        )
        .sort(
          (a, b) =>
            recentBooks.indexOf(a.id) -
            recentBooks.indexOf(b.id)
        );
    }

    switch (sortBy) {
      case "title-asc":
        result.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        break;

      case "title-desc":
        result.sort((a, b) =>
          b.title.localeCompare(a.title)
        );
        break;

      case "author-asc":
        result.sort((a, b) =>
          a.author.localeCompare(b.author)
        );
        break;

      case "author-desc":
        result.sort((a, b) =>
          b.author.localeCompare(a.author)
        );
        break;

      case "category":
        result.sort((a, b) =>
          a.category.localeCompare(b.category)
        );
        break;

      case "year-desc":
        result.sort((a, b) =>
          Number(b.year) - Number(a.year)
        );
        break;

      case "year-asc":
        result.sort((a, b) =>
          Number(a.year) - Number(b.year)
        );
        break;

      case "recent":
      default:
        result.sort(
          (a, b) =>
            a.originalIndex - b.originalIndex
        );
        break;
    }

    return result;
  }, [
    normalizedBooks,
    searchTerm,
    selectedCategory,
    selectedLanguage,
    selectedAvailability,
    showSavedOnly,
    showRecentOnly,
    savedBooks,
    recentBooks,
    sortBy,
  ]);

  /* =======================================================
     CATEGORY COUNTS
  ======================================================= */

  const categoryCounts = useMemo(() => {
    const counts = {
      "All Books": normalizedBooks.length,
      Fiction: 0,
      "Non-Fiction": 0,
      "Kannada Fiction": 0,
      "Kannada Non-Fiction": 0,
      "Competitive Exams": 0,
    };

    normalizedBooks.forEach((book) => {
      if (
        Object.prototype.hasOwnProperty.call(
          counts,
          book.libraryCategory
        )
      ) {
        counts[book.libraryCategory] += 1;
      }
    });

    return counts;
  }, [normalizedBooks]);

  /* =======================================================
     COLLECTION STATISTICS
  ======================================================= */

  const statistics = useMemo(() => {
    const available = normalizedBooks.filter(
      (book) => book.available
    ).length;

    const issued =
      normalizedBooks.length - available;

    const kannada = normalizedBooks.filter(
      (book) =>
        book.language.toLowerCase() === "kannada"
    ).length;

    return {
      total: normalizedBooks.length,
      available,
      issued,
      kannada,
      saved: savedBooks.length,
      recent: recentBooks.length,
    };
  }, [
    normalizedBooks,
    savedBooks,
    recentBooks,
  ]);

  /* =======================================================
     PAGINATION
  ======================================================= */

  const totalPages = Math.max(
    1,
    Math.ceil(filteredBooks.length / pageSize)
  );

  const safeCurrentPage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex =
    (safeCurrentPage - 1) * pageSize;

  const visibleBooks = filteredBooks.slice(
    startIndex,
    startIndex + pageSize
  );

  const firstVisible =
    filteredBooks.length === 0
      ? 0
      : startIndex + 1;

  const lastVisible = Math.min(
    startIndex + pageSize,
    filteredBooks.length
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchTerm,
    selectedCategory,
    selectedLanguage,
    selectedAvailability,
    showSavedOnly,
    showRecentOnly,
    sortBy,
    pageSize,
  ]);

  /* =======================================================
     BOOKMARK ACTION
  ======================================================= */

  const toggleSavedBook = useCallback((bookId) => {
    setSavedBooks((previous) => {
      if (previous.includes(bookId)) {
        return previous.filter(
          (id) => id !== bookId
        );
      }

      return [...previous, bookId];
    });
  }, []);

  /* =======================================================
     RECENTLY VIEWED BOOKS
  ======================================================= */

  const addToRecentBooks = useCallback((bookId) => {
    setRecentBooks((previous) => {
      const updated = [
        bookId,
        ...previous.filter((id) => id !== bookId),
      ];

      return updated.slice(0, 12);
    });
  }, []);

  /* =======================================================
     READING PROGRESS ACTION
  ======================================================= */

  const updateReadingProgress = useCallback(
    (bookId, value) => {
      const safeValue = Math.max(
        0,
        Math.min(100, Number(value) || 0)
      );

      setReadingProgress((previous) => ({
        ...previous,
        [bookId]: safeValue,
      }));
    },
    []
  );

  /* =======================================================
     OPEN BOOK DETAILS
  ======================================================= */

  const openBookDetails = useCallback(
    (book) => {
      setSelectedBook(book);
      addToRecentBooks(book.id);

      if (typeof onOpenBook === "function") {
        onOpenBook(book);
      }
    },
    [addToRecentBooks, onOpenBook]
  );

  /* =======================================================
     RESET ALL FILTERS
  ======================================================= */

  const resetFilters = useCallback(() => {
    setSearchTerm("");
    setSelectedCategory("All Books");
    setSelectedLanguage("All Languages");
    setSelectedAvailability("All Availability");
    setSortBy("recent");
    setShowSavedOnly(false);
    setShowRecentOnly(false);
    setCurrentPage(1);
  }, []);

  /* =======================================================
     CLEAR RECENT HISTORY
  ======================================================= */

  const clearRecentHistory = useCallback(() => {
    setRecentBooks([]);
    setShowRecentOnly(false);
  }, []);

  /* =======================================================
     EXPORT FILTERED COLLECTION
  ======================================================= */

  const handleExport = useCallback(() => {
    exportBooksToCSV(filteredBooks);
  }, [filteredBooks]);

  /* =======================================================
     CHANGE CATEGORY
  ======================================================= */

  const handleCategoryChange = useCallback(
    (category) => {
      setSelectedCategory(category);
      setShowSavedOnly(false);
      setShowRecentOnly(false);
    },
    []
  );

  /* =======================================================
     PAGINATION BUTTONS
  ======================================================= */

  const pageNumbers = useMemo(() => {
    const pages = [];

    const maximumVisible = 5;

    let start = Math.max(
      1,
      safeCurrentPage - 2
    );

    let end = Math.min(
      totalPages,
      start + maximumVisible - 1
    );

    if (end - start + 1 < maximumVisible) {
      start = Math.max(
        1,
        end - maximumVisible + 1
      );
    }

    for (let page = start; page <= end; page++) {
      pages.push(page);
    }

    return pages;
  }, [safeCurrentPage, totalPages]);

  /* =======================================================
     PAGE RENDER
  ======================================================= */

  return (
    <main className="nexus-explore-page">

      {/* ================================================
          HERO HEADER
      ================================================ */}

      <section className="nexus-explore-header">

        <div className="nexus-explore-heading">

          <div className="nexus-heading-icon">
            <Library size={25} />
          </div>

          <div>
            <span className="nexus-section-eyebrow">
              DISCOVER YOUR NEXT READ
            </span>

            <h1>Explore Books</h1>

            <p>
              Discover stories, knowledge, ideas,
              and learning resources from the
              NEXUS digital collection.
            </p>
          </div>

        </div>

        <div className="nexus-explore-header-stats">

          <QuickStatistic
            icon={BookOpen}
            label="Total Books"
            value={statistics.total}
          />

          <QuickStatistic
            icon={BookmarkCheck}
            label="Saved Books"
            value={statistics.saved}
          />

          <QuickStatistic
            icon={CheckCircle2}
            label="Available"
            value={statistics.available}
          />

        </div>

      </section>

      {/* ================================================
          COLLECTION OVERVIEW
      ================================================ */}

      <section className="nexus-category-section">

        <div className="nexus-section-heading">

          <div>
            <span className="nexus-section-eyebrow">
              BROWSE COLLECTIONS
            </span>

            <h2>Book Categories</h2>

            <p>
              Select a collection to explore its books.
            </p>
          </div>

        </div>

        <div className="nexus-category-grid">

          {CATEGORY_OPTIONS.map((category) => {
            const active =
              selectedCategory === category;

            const Icon =
              CATEGORY_ICONS[category] || BookOpen;

            return (
              <button
                type="button"
                key={category}
                className={`nexus-category-card ${
                  active ? "active" : ""
                }`}
                onClick={() =>
                  handleCategoryChange(category)
                }
              >

                <span className="nexus-category-card-icon">
                  <Icon size={22} />
                </span>

                <span className="nexus-category-card-name">
                  {category}
                </span>

                <strong className="nexus-category-card-count">
                  {categoryCounts[category] || 0}
                </strong>

              </button>
            );
          })}

        </div>

      </section>

      {/* ================================================
          COLLECTION STATISTICS
      ================================================ */}

      <section className="nexus-explore-statistics">

        <div className="nexus-statistic-card">
          <BookOpen size={21} />
          <span>Total Collection</span>
          <strong>{statistics.total}</strong>
        </div>

        <div className="nexus-statistic-card">
          <CheckCircle2 size={21} />
          <span>Available Books</span>
          <strong>{statistics.available}</strong>
        </div>

        <div className="nexus-statistic-card">
          <CircleX size={21} />
          <span>Issued Books</span>
          <strong>{statistics.issued}</strong>
        </div>

        <div className="nexus-statistic-card">
          <Languages size={21} />
          <span>Kannada Books</span>
          <strong>{statistics.kannada}</strong>
        </div>

      </section>

      {/* ================================================
          SEARCH AND TOOLBAR
      ================================================ */}

      <section className="nexus-explore-toolbar">

        <div className="nexus-search-wrapper">

          <Search size={20} />

          <input
            ref={searchInputRef}
            type="search"
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
            placeholder="Search title, author, publisher, ISBN..."
            aria-label="Search books"
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}

        </div>

        <button
          type="button"
          className={`nexus-filter-toggle ${
            showFilters ? "active" : ""
          }`}
          onClick={() =>
            setShowFilters((value) => !value)
          }
        >
          <SlidersHorizontal size={18} />
          Filters

          <ChevronDown size={15} />
        </button>

        <button
          type="button"
          className={`nexus-saved-filter ${
            showSavedOnly ? "active" : ""
          }`}
          onClick={() => {
            setShowSavedOnly((value) => !value);
            setShowRecentOnly(false);
          }}
        >
          <Heart size={17} />
          My Saved Books
        </button>

        <button
          type="button"
          className={`nexus-saved-filter ${
            showRecentOnly ? "active" : ""
          }`}
          onClick={() => {
            setShowRecentOnly((value) => !value);
            setShowSavedOnly(false);
          }}
        >
          <History size={17} />
          Recently Viewed
        </button>

        <button
          type="button"
          className="nexus-export-button"
          onClick={handleExport}
          disabled={filteredBooks.length === 0}
          title="Export filtered books as CSV"
        >
          <Download size={17} />
          Export
        </button>

      </section>

      {/* ================================================
          ADVANCED FILTER PANEL
      ================================================ */}

      {showFilters && (

        <section className="nexus-advanced-filters">

          <div className="nexus-filter-field">

            <label htmlFor="nexus-category-filter">
              <Filter size={14} />
              Category
            </label>

            <select
              id="nexus-category-filter"
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(event.target.value)
              }
            >
              {CATEGORY_OPTIONS.map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              ))}
            </select>

          </div>

          <div className="nexus-filter-field">

            <label htmlFor="nexus-language-filter">
              <Languages size={14} />
              Language
            </label>

            <select
              id="nexus-language-filter"
              value={selectedLanguage}
              onChange={(event) =>
                setSelectedLanguage(event.target.value)
              }
            >
              {LANGUAGE_OPTIONS.map((language) => (
                <option
                  key={language}
                  value={language}
                >
                  {language}
                </option>
              ))}
            </select>

          </div>

          <div className="nexus-filter-field">

            <label htmlFor="nexus-availability-filter">
              <CheckCircle2 size={14} />
              Availability
            </label>

            <select
              id="nexus-availability-filter"
              value={selectedAvailability}
              onChange={(event) =>
                setSelectedAvailability(event.target.value)
              }
            >
              {AVAILABILITY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

          </div>

          <div className="nexus-filter-field">

            <label htmlFor="nexus-sort-filter">
              <ArrowUpDown size={14} />
              Sort Books
            </label>

            <select
              id="nexus-sort-filter"
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value)
              }
            >
              {SORT_OPTIONS.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}
            </select>

          </div>

          <div className="nexus-filter-field">

            <label htmlFor="nexus-page-size">
              <PanelTop size={14} />
              Books Per Page
            </label>

            <select
              id="nexus-page-size"
              value={pageSize}
              onChange={(event) =>
                setPageSize(Number(event.target.value))
              }
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {size} Books
                </option>
              ))}
            </select>

          </div>

          <button
            type="button"
            className="nexus-clear-filters"
            onClick={resetFilters}
          >
            <RotateCcw size={15} />
            Clear Filters
          </button>

        </section>

      )}

      {/* ================================================
          QUICK FILTER CHIPS
      ================================================ */}

      <section className="nexus-quick-filters">

        <span className="nexus-quick-filter-label">
          Quick Filters:
        </span>

        <button
          type="button"
          className={
            selectedAvailability === "Available"
              ? "active"
              : ""
          }
          onClick={() =>
            setSelectedAvailability(
              selectedAvailability === "Available"
                ? "All Availability"
                : "Available"
            )
          }
        >
          <CheckCircle2 size={14} />
          Available
        </button>

        <button
          type="button"
          className={
            selectedLanguage === "Kannada"
              ? "active"
              : ""
          }
          onClick={() =>
            setSelectedLanguage(
              selectedLanguage === "Kannada"
                ? "All Languages"
                : "Kannada"
            )
          }
        >
          <Languages size={14} />
          Kannada
        </button>

        <button
          type="button"
          className={
            selectedLanguage === "English"
              ? "active"
              : ""
          }
          onClick={() =>
            setSelectedLanguage(
              selectedLanguage === "English"
                ? "All Languages"
                : "English"
            )
          }
        >
          <Languages size={14} />
          English
        </button>

        <button
          type="button"
          onClick={resetFilters}
        >
          <RefreshCw size={14} />
          Reset
        </button>

      </section>

      {/* ================================================
          RESULTS HEADER
      ================================================ */}

      <section className="nexus-results-header">

        <div className="nexus-results-title">

          <span className="nexus-section-eyebrow">
            YOUR LIBRARY RESULTS
          </span>

          <h2>
            {showSavedOnly
              ? "My Saved Books"
              : showRecentOnly
                ? "Recently Viewed Books"
                : selectedCategory === "All Books"
                  ? "Library Collection"
                  : selectedCategory}
          </h2>

          <p>
            Showing {firstVisible} - {lastVisible}
            {" "}of {filteredBooks.length} books
          </p>

        </div>

        <div className="nexus-view-controls">

          <button
            type="button"
            className={viewMode === "grid" ? "active" : ""}
            onClick={() => setViewMode("grid")}
            aria-label="Grid view"
            title="Grid view"
          >
            <LayoutGrid size={19} />
          </button>

          <button
            type="button"
            className={viewMode === "list" ? "active" : ""}
            onClick={() => setViewMode("list")}
            aria-label="List view"
            title="List view"
          >
            <List size={19} />
          </button>

        </div>

      </section>

      {/* ================================================
          ACTIVE FILTER INFORMATION
      ================================================ */}

      {(searchTerm ||
        selectedCategory !== "All Books" ||
        selectedLanguage !== "All Languages" ||
        selectedAvailability !== "All Availability" ||
        showSavedOnly ||
        showRecentOnly) && (

        <section className="nexus-active-filters">

          <div>
            <Info size={16} />
            <span>Active filters</span>
          </div>

          {searchTerm && (
            <span className="nexus-filter-chip">
              Search: {searchTerm}
            </span>
          )}

          {selectedCategory !== "All Books" && (
            <span className="nexus-filter-chip">
              {selectedCategory}
            </span>
          )}

          {selectedLanguage !== "All Languages" && (
            <span className="nexus-filter-chip">
              {selectedLanguage}
            </span>
          )}

          {selectedAvailability !== "All Availability" && (
            <span className="nexus-filter-chip">
              {selectedAvailability}
            </span>
          )}

          <button
            type="button"
            onClick={resetFilters}
          >
            Clear All
            <X size={13} />
          </button>

        </section>

      )}

      {/* ================================================
          BOOK COLLECTION
      ================================================ */}

      {visibleBooks.length > 0 ? (

        <section
          className={`nexus-books-grid ${
            viewMode === "list"
              ? "nexus-books-list"
              : ""
          }`}
        >

          {visibleBooks.map((book, index) => (

            <BookCard
              key={book.id}
              book={book}
              index={index}
              viewMode={viewMode}
              isSaved={savedBooks.includes(book.id)}
              progress={readingProgress[book.id] || 0}
              onToggleSave={toggleSavedBook}
              onViewDetails={openBookDetails}
            />

          ))}

        </section>

      ) : (

        <EmptyBooksState
          onReset={resetFilters}
        />

      )}

      {/* ================================================
          PAGINATION
      ================================================ */}

      {filteredBooks.length > pageSize && (

        <section className="nexus-pagination">

          <button
            type="button"
            disabled={safeCurrentPage === 1}
            onClick={() =>
              setCurrentPage((page) =>
                Math.max(1, page - 1)
              )
            }
            aria-label="Previous page"
          >
            <ChevronLeft size={18} />
            Previous
          </button>

          <div className="nexus-pagination-numbers">

            {pageNumbers[0] > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setCurrentPage(1)}
                >
                  1
                </button>

                {pageNumbers[0] > 2 && (
                  <span>...</span>
                )}
              </>
            )}

            {pageNumbers.map((page) => (

              <button
                type="button"
                key={page}
                className={
                  safeCurrentPage === page
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setCurrentPage(page)
                }
              >
                {page}
              </button>

            ))}

            {pageNumbers[pageNumbers.length - 1] < totalPages && (
              <>
                {pageNumbers[pageNumbers.length - 1] <
                  totalPages - 1 && (
                  <span>...</span>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage(totalPages)
                  }
                >
                  {totalPages}
                </button>
              </>
            )}

          </div>

          <button
            type="button"
            disabled={safeCurrentPage === totalPages}
            onClick={() =>
              setCurrentPage((page) =>
                Math.min(totalPages, page + 1)
              )
            }
            aria-label="Next page"
          >
            Next
            <ChevronRight size={18} />
          </button>

        </section>

      )}

      {/* ================================================
          RECENT HISTORY MANAGEMENT
      ================================================ */}

      {recentBooks.length > 0 && (

        <section className="nexus-recent-history">

          <div>
            <History size={18} />

            <span>
              {recentBooks.length} recently viewed books
            </span>
          </div>

          <button
            type="button"
            onClick={clearRecentHistory}
          >
            Clear History
            <X size={14} />
          </button>

        </section>

      )}

      {/* ================================================
          KNOWLEDGE JOURNEY FOOTER
      ================================================ */}

      <section className="nexus-explore-footer">

        <div className="nexus-footer-icon">
          <Sparkles size={23} />
        </div>

        <div className="nexus-footer-content">

          <h3>
            Your Knowledge Journey Starts Here
          </h3>

          <p>
            Explore the NEXUS collection, discover new
            authors, save your favourite books, track
            your reading progress, and continue
            learning every day.
          </p>

        </div>

        <div className="nexus-footer-count">

          <strong>{normalizedBooks.length}</strong>

          <span>Books in Collection</span>

        </div>

      </section>

      {/* ================================================
          KEYBOARD SHORTCUT HINT
      ================================================ */}

      <div className="nexus-keyboard-hint">
        <span>
          <Search size={13} />
          Press
          <kbd>/</kbd>
          to search books
        </span>
      </div>

      {/* ================================================
          BOOK DETAILS MODAL
      ================================================ */}

      {selectedBook && (

        <BookDetailsModal
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          onToggleSave={toggleSavedBook}
          isSaved={savedBooks.includes(selectedBook.id)}
          progress={
            readingProgress[selectedBook.id] || 0
          }
          onProgressChange={updateReadingProgress}
        />

      )}

    </main>
  );
}
