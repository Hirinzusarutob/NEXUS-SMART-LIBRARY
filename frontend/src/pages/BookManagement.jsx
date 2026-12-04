
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Search,
  Plus,
  Edit3,
  Trash2,
  X,
  Save,
  BookOpen,
  Download,
  QrCode,
  Printer,
  Filter,
  Eye,
  Tag,
  Image,
  Languages,
  MapPin,
  User,
  CheckCircle2,
  AlertTriangle,
  FileText,
} from "lucide-react";

const emptyBook = {
  title: "",
  author: "",
  category: "Fiction",
  genre: "",
  language: "English",
  type: "General",
  floor: "Floor 1",
  section: "",
  shelf: "",
  status: "Available",
  description: "",
  labels: [],
  coverUrl: "",
};

const categoryOptions = [
  "Fiction",
  "Non-Fiction",
  "Biography",
  "Education",
  "Science",
  "History",
  "Technology",
  "Reference",
  "Competitive Exams",
  "Other",
];

function createBookId(books) {
  let number = books.length + 1;
  let id = `NXB${String(number).padStart(3, "0")}`;

  while (books.some((book) => book.id === id)) {
    number += 1;
    id = `NXB${String(number).padStart(3, "0")}`;
  }

  return id;
}

function normalizeLabels(value) {
  return [...new Set(
    String(value || "")
      .split(",")
      .map((label) => label.trim())
      .filter(Boolean)
  )];
}

function downloadCSV(books) {
  const headers = [
    "Book ID",
    "Title",
    "Author",
    "Category",
    "Genre",
    "Language",
    "Type",
    "Floor",
    "Section",
    "Shelf",
    "Status",
    "Description",
    "Labels",
    "Added Date",
  ];

  const rows = books.map((book) => [
    book.id,
    book.title,
    book.author,
    book.category,
    book.genre,
    book.language,
    book.type,
    book.floor,
    book.section,
    book.shelf,
    book.status,
    book.description,
    (book.labels || []).join("; "),
    book.addedAt,
  ]);

  const escapeCSV = (value) =>
    `"${String(value ?? "").replace(/"/g, '""')}"`;

  const csv = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(",")),
  ].join("\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = "NEXUS_Book_Catalogue.csv";
  anchor.click();

  URL.revokeObjectURL(url);
}

function CoverPreview({ book }) {
  const [failed, setFailed] = useState(false);

  const cover = book.coverUrl ||
    `https://covers.openlibrary.org/b/title/${encodeURIComponent(book.title || "")}-L.jpg`;

  return (
    <div className="bm-cover">
      {!failed && cover ? (
        <img
          src={cover}
          alt={`${book.title} cover`}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="bm-cover-placeholder">
          <BookOpen size={30} />
          <strong>{book.title || "Book Cover"}</strong>
          <span>NEXUS LIBRARY</span>
        </div>
      )}
    </div>
  );
}

function BookForm({ initialBook, onSave, onClose }) {
  const [form, setForm] = useState({
    ...emptyBook,
    ...initialBook,
  });

  const [labelText, setLabelText] = useState(
    Array.isArray(initialBook?.labels)
      ? initialBook.labels.join(", ")
      : ""
  );

  const [error, setError] = useState("");

  const update = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const submit = (event) => {
    event.preventDefault();

    if (!form.title.trim()) {
      setError("Book title is required.");
      return;
    }

    if (!form.author.trim()) {
      setError("Author name is required.");
      return;
    }

    if (!form.shelf.trim()) {
      setError("Please enter the shelf location.");
      return;
    }

    onSave({
      ...form,
      title: form.title.trim(),
      author: form.author.trim(),
      labels: normalizeLabels(labelText),
    });
  };

  return (
    <div className="bm-overlay">
      <motion.div
        className="bm-modal"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="bm-modal-header">
          <div>
            <span className="bm-eyebrow">CATALOGUE MANAGEMENT</span>
            <h2>{initialBook ? "Edit Book" : "Register New Book"}</h2>
          </div>

          <button className="bm-icon-button" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={submit}>
          <div className="bm-form-grid">
            <div className="bm-field bm-full">
              <label>Book Title *</label>
              <input
                value={form.title}
                onChange={(event) => update("title", event.target.value)}
                placeholder="Enter book title"
              />
            </div>

            <div className="bm-field">
              <label>Author *</label>
              <input
                value={form.author}
                onChange={(event) => update("author", event.target.value)}
                placeholder="Author name"
              />
            </div>

            <div className="bm-field">
              <label>Category</label>
              <select
                value={form.category}
                onChange={(event) => update("category", event.target.value)}
              >
                {categoryOptions.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </div>

            <div className="bm-field">
              <label>Genre</label>
              <input
                value={form.genre}
                onChange={(event) => update("genre", event.target.value)}
                placeholder="e.g. Adventure"
              />
            </div>

            <div className="bm-field">
              <label>Language</label>
              <select
                value={form.language}
                onChange={(event) => update("language", event.target.value)}
              >
                <option>English</option>
                <option>Kannada</option>
                <option>Hindi</option>
                <option>Sanskrit</option>
                <option>Tamil</option>
                <option>Telugu</option>
                <option>Other</option>
              </select>
            </div>

            <div className="bm-field">
              <label>Book Type</label>
              <select
                value={form.type}
                onChange={(event) => update("type", event.target.value)}
              >
                <option>General</option>
                <option>Academic</option>
                <option>Competitive Exam</option>
                <option>Reference</option>
              </select>
            </div>

            <div className="bm-field">
              <label>Floor</label>
              <select
                value={form.floor}
                onChange={(event) => update("floor", event.target.value)}
              >
                <option>Floor 1</option>
                <option>Floor 2</option>
                <option>Floor 3</option>
                <option>Floor 4</option>
              </select>
            </div>

            <div className="bm-field">
              <label>Section</label>
              <input
                value={form.section}
                onChange={(event) => update("section", event.target.value)}
                placeholder="e.g. Fiction"
              />
            </div>

            <div className="bm-field">
              <label>Shelf Location *</label>
              <input
                value={form.shelf}
                onChange={(event) => update("shelf", event.target.value)}
                placeholder="e.g. A-01"
              />
            </div>

            <div className="bm-field">
              <label>Availability</label>
              <select
                value={form.status}
                onChange={(event) => update("status", event.target.value)}
              >
                <option>Available</option>
                <option>Issued</option>
              </select>
            </div>

            <div className="bm-field bm-full">
              <label>Short Book Description</label>
              <textarea
                rows="3"
                value={form.description}
                onChange={(event) =>
                  update("description", event.target.value)
                }
                placeholder="Write a short description of this book..."
              />
            </div>

            <div className="bm-field bm-full">
              <label>Book Labels (comma separated)</label>
              <input
                value={labelText}
                onChange={(event) => setLabelText(event.target.value)}
                placeholder="Adventure, Popular, Inspirational"
              />
            </div>

            <div className="bm-field bm-full">
              <label>Cover Image URL</label>
              <input
                value={form.coverUrl}
                onChange={(event) =>
                  update("coverUrl", event.target.value)
                }
                placeholder="Paste a direct book cover image URL"
              />
              <small>
                Leave empty to use the automatic cover lookup.
              </small>
            </div>
          </div>

          {error && <div className="bm-error">{error}</div>}

          <div className="bm-form-actions">
            <button
              type="button"
              className="bm-button secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="bm-button primary">
              <Save size={15} />
              Save Book
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

function QRModal({ book, onClose }) {
  if (!book) return null;

  const qrValue = book.qrValue || `NEXUS-BOOK-${book.id}`;

  const printQR = () => {
    window.print();
  };

  return (
    <div className="bm-overlay">
      <motion.div
        className="bm-qr-modal"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="bm-modal-header">
          <div>
            <span className="bm-eyebrow">NEXUS IDENTIFICATION</span>
            <h2>Book QR Label</h2>
          </div>

          <button className="bm-icon-button" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="bm-qr-print-area">
          <QRCodeSVG
            value={qrValue}
            size={190}
            level="H"
            includeMargin
          />

          <h3>{book.title}</h3>
          <p>{book.author}</p>
          <strong>{book.id}</strong>
          <p>Shelf: {book.shelf}</p>
          <small>NEXUS SMART LIBRARY</small>
        </div>

        <div className="bm-form-actions">
          <button className="bm-button primary" onClick={printQR}>
            <Printer size={15} />
            Print Label
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function BookManagement({
  books = [],
  onAddBook,
  onUpdateBook,
  onDeleteBook,
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [modal, setModal] = useState(null);
  const [qrBook, setQrBook] = useState(null);
  const [toast, setToast] = useState("");

  const safeBooks = Array.isArray(books) ? books : [];

  const filteredBooks = useMemo(() => {
    const query = search.toLowerCase().trim();

    return safeBooks.filter((book) => {
      const text = [
        book.id,
        book.title,
        book.author,
        book.category,
        book.genre,
        book.language,
        book.shelf,
        book.section,
        ...(book.labels || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return (
        (!query || text.includes(query)) &&
        (category === "All" || book.category === category) &&
        (status === "All" || book.status === status)
      );
    });
  }, [safeBooks, search, category, status]);

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  };

  const saveBook = (formData) => {
    if (modal?.book) {
      onUpdateBook?.(modal.book.id, formData);
      showToast("Book information updated.");
    } else {
      const newBook = {
        ...formData,
        id: createBookId(safeBooks),
        qrValue: `NEXUS-BOOK-${createBookId(safeBooks)}`,
        addedAt: new Date().toISOString().slice(0, 10),
      };

      onAddBook?.(newBook);
      showToast("New book added successfully.");
    }

    setModal(null);
  };

  const deleteBook = (book) => {
    const confirmed = window.confirm(
      `Delete "${book.title}" (${book.id}) from the catalogue?`
    );

    if (!confirmed) return;

    if (String(book.status).toLowerCase() === "issued") {
      showToast("Return this book before deleting it.");
      return;
    }

    onDeleteBook?.(book.id);
    showToast("Book deleted.");
  };

  const categories = [
    "All",
    ...new Set(safeBooks.map((book) => book.category).filter(Boolean)),
  ];

  const available = safeBooks.filter(
    (book) => book.status === "Available"
  ).length;

  return (
    <div className="book-management">
      <style>{`
        .book-management {
          color:#e8efff;
          width:100%;
        }
        .bm-header {
          display:flex;
          justify-content:space-between;
          gap:15px;
          align-items:center;
          flex-wrap:wrap;
          margin-bottom:22px;
        }
        .bm-header h1 {
          font-size:25px;
          margin:5px 0;
        }
        .bm-header p {
          color:#91a4c3;
          font-size:12px;
        }
        .bm-eyebrow {
          color:#67e8f9;
          font-size:10px;
          letter-spacing:2px;
          font-weight:800;
        }
        .bm-button {
          display:inline-flex;
          align-items:center;
          justify-content:center;
          gap:8px;
          padding:11px 14px;
          border-radius:9px;
          border:1px solid #334155;
          color:#e8efff;
          background:#172740;
          font-size:12px;
          font-weight:700;
          cursor:pointer;
        }
        .bm-button.primary {
          background:#0891b2;
          border-color:#0891b2;
          color:white;
        }
        .bm-button.secondary {
          background:#172740;
        }
        .bm-button:hover {
          filter:brightness(1.12);
        }
        .bm-stats {
          display:grid;
          grid-template-columns:repeat(3,minmax(0,1fr));
          gap:13px;
          margin-bottom:18px;
        }
        .bm-stat {
          background:#101b30;
          border:1px solid #ffffff13;
          padding:16px;
          border-radius:13px;
        }
        .bm-stat span {
          display:block;
          font-size:11px;
          color:#91a4c3;
          margin-bottom:7px;
        }
        .bm-stat strong {
          font-size:24px;
        }
        .bm-toolbar {
          display:flex;
          flex-wrap:wrap;
          gap:10px;
          padding:13px;
          background:#101b30;
          border:1px solid #ffffff13;
          border-radius:13px;
          margin-bottom:16px;
        }
        .bm-search {
          flex:1;
          min-width:200px;
          position:relative;
        }
        .bm-search svg {
          position:absolute;
          left:12px;
          top:13px;
          color:#91a4c3;
        }
        .bm-search input,
        .bm-toolbar select {
          height:40px;
          width:100%;
          background:#0b1425;
          border:1px solid #ffffff20;
          color:#e8efff;
          border-radius:8px;
          padding:0 12px;
          outline:none;
          font-size:12px;
        }
        .bm-search input {
          padding-left:37px;
        }
        .bm-toolbar select {
          width:auto;
          min-width:130px;
        }
        .bm-table-wrap {
          width:100%;
          overflow-x:auto;
          background:#101b30;
          border:1px solid #ffffff13;
          border-radius:14px;
        }
        .bm-table {
          width:100%;
          border-collapse:collapse;
          min-width:850px;
          text-align:left;
        }
        .bm-table th {
          padding:14px;
          color:#91a4c3;
          font-size:10px;
          text-transform:uppercase;
          letter-spacing:1px;
          background:#142239;
        }
        .bm-table td {
          padding:13px 14px;
          border-top:1px solid #ffffff0c;
          font-size:12px;
        }
        .bm-book-name {
          font-weight:700;
          color:#e8efff;
        }
        .bm-sub {
          color:#91a4c3;
          font-size:10px;
          margin-top:4px;
        }
        .bm-status {
          display:inline-block;
          padding:5px 8px;
          border-radius:20px;
          font-size:10px;
          font-weight:700;
        }
        .bm-status.available {
          background:#14532d55;
          color:#86efac;
        }
        .bm-status.issued {
          background:#78350f55;
          color:#fcd34d;
        }
        .bm-actions {
          display:flex;
          gap:6px;
        }
        .bm-icon-button {
          border:1px solid #ffffff1c;
          background:#172740;
          color:#dbeafe;
          border-radius:8px;
          padding:8px;
          cursor:pointer;
        }
        .bm-overlay {
          position:fixed;
          inset:0;
          z-index:1200;
          background:#020617dc;
          backdrop-filter:blur(8px);
          display:flex;
          align-items:center;
          justify-content:center;
          padding:15px;
        }
        .bm-modal {
          width:min(720px,100%);
          max-height:90vh;
          overflow-y:auto;
          background:#101b30;
          border:1px solid #ffffff20;
          border-radius:18px;
          box-shadow:0 25px 90px #0009;
        }
        .bm-qr-modal {
          width:min(430px,100%);
          background:#101b30;
          border:1px solid #ffffff20;
          border-radius:18px;
          padding-bottom:18px;
        }
        .bm-modal-header {
          display:flex;
          justify-content:space-between;
          align-items:center;
          padding:18px 20px;
          border-bottom:1px solid #ffffff14;
        }
        .bm-modal-header h2 {
          font-size:17px;
          margin:5px 0 0;
        }
        .bm-form-grid {
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:14px;
          padding:20px;
        }
        .bm-field {
          display:flex;
          flex-direction:column;
          gap:7px;
        }
        .bm-full {
          grid-column:1/-1;
        }
        .bm-field label {
          color:#a8bad4;
          font-size:11px;
          font-weight:700;
        }
        .bm-field input,
        .bm-field select,
        .bm-field textarea {
          background:#0b1425;
          border:1px solid #ffffff20;
          color:#e8efff;
          border-radius:8px;
          padding:11px;
          outline:none;
          font-size:12px;
          width:100%;
        }
        .bm-field input:focus,
        .bm-field select:focus,
        .bm-field textarea:focus {
          border-color:#22d3ee;
        }
        .bm-field small {
          color:#7185a6;
          font-size:10px;
        }
        .bm-form-actions {
          display:flex;
          justify-content:flex-end;
          gap:9px;
          padding:15px 20px;
          border-top:1px solid #ffffff14;
        }
        .bm-error {
          color:#fca5a5;
          background:#7f1d1d44;
          margin:0 20px 10px;
          padding:10px;
          border-radius:8px;
          font-size:12px;
        }
        .bm-qr-print-area {
          background:white;
          color:#111827;
          margin:22px auto;
          width:260px;
          padding:20px;
          border-radius:12px;
          text-align:center;
          display:flex;
          flex-direction:column;
          align-items:center;
          gap:7px;
        }
        .bm-qr-print-area h3 {
          font-size:14px;
          margin:5px 0 0;
        }
        .bm-qr-print-area p {
          font-size:11px;
          margin:0;
        }
        .bm-qr-print-area strong {
          font-size:13px;
        }
        .bm-qr-print-area small {
          font-size:9px;
          letter-spacing:2px;
        }
        .bm-empty {
          text-align:center;
          padding:35px;
          color:#91a4c3;
        }
        .bm-cover {
          width:48px;
          height:62px;
          background:#172740;
          overflow:hidden;
          border-radius:5px;
          display:flex;
          align-items:center;
          justify-content:center;
        }
        .bm-cover img {
          width:100%;
          height:100%;
          object-fit:cover;
        }
        .bm-cover-placeholder {
          display:flex;
          flex-direction:column;
          align-items:center;
          gap:3px;
          padding:3px;
          text-align:center;
          font-size:7px;
        }
        .bm-cover-placeholder span {
          color:#67e8f9;
        }
        .bm-toast {
          position:fixed;
          bottom:25px;
          right:25px;
          z-index:2000;
          background:#0f766e;
          color:white;
          padding:13px 18px;
          border-radius:10px;
          font-size:12px;
          box-shadow:0 10px 30px #0007;
        }
        @media(max-width:650px) {
          .bm-stats { grid-template-columns:1fr; }
          .bm-form-grid { grid-template-columns:1fr; }
          .bm-full { grid-column:auto; }
          .bm-header h1 { font-size:21px; }
        }
        @media print {
          body * { visibility:hidden !important; }
          .bm-qr-print-area,
          .bm-qr-print-area * {
            visibility:visible !important;
          }
          .bm-qr-print-area {
            position:absolute !important;
            left:0 !important;
            top:0 !important;
            margin:0 !important;
            box-shadow:none !important;
          }
        }
      `}</style>

      <div className="bm-header">
        <div>
          <span className="bm-eyebrow">NEXUS ADMINISTRATION</span>
          <h1>Book Management</h1>
          <p>Manage book records, descriptions, labels and QR identities.</p>
        </div>

        <button
          className="bm-button primary"
          onClick={() => setModal({ book: null })}
        >
          <Plus size={16} />
          Add New Book
        </button>
      </div>

      <div className="bm-stats">
        <div className="bm-stat">
          <span>Total Catalogue</span>
          <strong>{safeBooks.length}</strong>
        </div>

        <div className="bm-stat">
          <span>Available Books</span>
          <strong style={{ color: "#86efac" }}>{available}</strong>
        </div>

        <div className="bm-stat">
          <span>Issued Books</span>
          <strong style={{ color: "#fcd34d" }}>
            {safeBooks.length - available}
          </strong>
        </div>
      </div>

      <div className="bm-toolbar">
        <div className="bm-search">
          <Search size={15} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search books, authors, IDs and labels..."
          />
        </div>

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "All Categories" : item}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Available">Available</option>
          <option value="Issued">Issued</option>
        </select>

        <button
          className="bm-button"
          onClick={() => downloadCSV(filteredBooks)}
        >
          <Download size={15} />
          Export CSV
        </button>
      </div>

      <div className="bm-table-wrap">
        <table className="bm-table">
          <thead>
            <tr>
              <th>Book</th>
              <th>Author</th>
              <th>Category</th>
              <th>Shelf</th>
              <th>Status</th>
              <th>QR Code</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredBooks.map((book) => (
              <tr key={book.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <CoverPreview book={book} />
                    <div>
                      <div className="bm-book-name">{book.title}</div>
                      <div className="bm-sub">{book.id}</div>
                    </div>
                  </div>
                </td>

                <td>{book.author}</td>
                <td>{book.category}</td>
                <td>{book.shelf}</td>

                <td>
                  <span
                    className={`bm-status ${
                      book.status === "Issued" ? "issued" : "available"
                    }`}
                  >
                    {book.status}
                  </span>
                </td>

                <td>
                  <button
                    className="bm-icon-button"
                    title="View QR code"
                    onClick={() => setQrBook(book)}
                  >
                    <QrCode size={16} />
                  </button>
                </td>

                <td>
                  <div className="bm-actions">
                    <button
                      className="bm-icon-button"
                      title="Edit book"
                      onClick={() => setModal({ book })}
                    >
                      <Edit3 size={15} />
                    </button>

                    <button
                      className="bm-icon-button"
                      title="Delete book"
                      onClick={() => deleteBook(book)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {!filteredBooks.length && (
              <tr>
                <td colSpan="7">
                  <div className="bm-empty">
                    <BookOpen size={30} />
                    <p>No books found.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {modal && (
          <BookForm
            initialBook={modal.book}
            onSave={saveBook}
            onClose={() => setModal(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {qrBook && (
          <QRModal
            book={qrBook}
            onClose={() => setQrBook(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="bm-toast"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <CheckCircle2
              size={15}
              style={{ display: "inline", marginRight: 7 }}
            />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
