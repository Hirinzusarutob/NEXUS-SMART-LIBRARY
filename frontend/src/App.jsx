
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";

import {
  LayoutDashboard,
  BookOpen,
  Users,
  ArrowLeftRight,
  BarChart3,
  Search,
  Bell,
  Plus,
  Menu,
  X,
  Library,
  CheckCircle2,
  AlertCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  CalendarDays,
  Settings,
  LogOut,
  ChevronRight,
  ChevronDown,
  Filter,
  Download,
  Upload,
  Trash2,
  Edit3,
  Eye,
  Bookmark,
  BookmarkCheck,
  Languages,
  MapPin,
  Hash,
  User,
  Mail,
  Phone,
  BookMarked,
  RefreshCw,
  QrCode,
  Printer,
  ShieldCheck,
  Sparkles,
  Globe,
  GraduationCap,
  FileText,
  Activity,
  Sun,
  Moon,
  MoreHorizontal,
  CircleHelp,
  SearchX,
  Package,
  Layers,
  Wallet,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  Menu as MenuIcon,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";

import nexusBooks from "./data/nexusBooks.js";

/* =========================================================
   NEXUS SMART LIBRARY
   Complete frontend application
   ========================================================= */

const STORAGE = {
  books: "nexus_v3_books",
  members: "nexus_v3_members",
  loans: "nexus_v3_loans",
  reservations: "nexus_v3_reservations",
  activities: "nexus_v3_activities",
  settings: "nexus_v3_settings",
};

const BRAND = {
  name: "NEXUS",
  subtitle: "SMART LIBRARY",
  version: "3.0",
};

const today = () => new Date().toISOString().slice(0, 10);

const makeId = (prefix = "NX") =>
  `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("NEXUS storage error:", error);
  }
};

const safeNumber = (value, fallback = 0) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

const normalizeBook = (book, index) => ({
  id: String(book.id || book._id || `NX-${index + 1}`),
  title: book.title || book.name || "Untitled Book",
  author: book.author || "Unknown Author",
  category: book.category || book.genre || "General",
  language: book.language || "English",
  description: book.description || book.summary || "No description available.",
  isbn: book.isbn || `978000000${String(index + 1).padStart(4, "0")}`,
  publisher: book.publisher || "NEXUS Collection",
  year: book.year || book.publishedYear || "2024",
  shelf: book.shelf || `S-${String((index % 8) + 1).padStart(2, "0")}`,
  status: book.status || "Available",
  totalCopies: Math.max(1, safeNumber(book.totalCopies || book.copies, 1)),
  availableCopies: Math.max(
    0,
    safeNumber(book.availableCopies, safeNumber(book.totalCopies || book.copies, 1))
  ),
  cover: book.cover || book.image || "",
  color: book.color || ["#7658E8", "#168B83", "#E18C52", "#3675C9"][index % 4],
});

const initialBooks = Array.isArray(nexusBooks)
  ? nexusBooks.map(normalizeBook)
  : [];

const demoMembers = [
  {
    id: "MEM-1001",
    name: "Aarav Sharma",
    email: "aarav@example.com",
    phone: "9876543210",
    department: "Computer Science",
    joined: "2025-06-12",
    status: "Active",
  },
  {
    id: "MEM-1002",
    name: "Ananya Rao",
    email: "ananya@example.com",
    phone: "9876543211",
    department: "Commerce",
    joined: "2025-07-20",
    status: "Active",
  },
  {
    id: "MEM-1003",
    name: "Rohan Kumar",
    email: "rohan@example.com",
    phone: "9876543212",
    department: "Arts",
    joined: "2025-08-04",
    status: "Active",
  },
  {
    id: "MEM-1004",
    name: "Diya Patel",
    email: "diya@example.com",
    phone: "9876543213",
    department: "Science",
    joined: "2025-09-15",
    status: "Active",
  },
  {
    id: "MEM-1005",
    name: "Ishaan Gowda",
    email: "ishaan@example.com",
    phone: "9876543214",
    department: "Engineering",
    joined: "2025-10-01",
    status: "Active",
  },
];

const demoLoans = [
  {
    id: "LOAN-2001",
    bookId: initialBooks[0]?.id || "NX-1",
    bookTitle: initialBooks[0]?.title || "Wings of Fire",
    memberId: "MEM-1001",
    memberName: "Aarav Sharma",
    issueDate: today(),
    dueDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
    returnDate: null,
    status: "Issued",
  },
  {
    id: "LOAN-2002",
    bookId: initialBooks[1]?.id || "NX-2",
    bookTitle: initialBooks[1]?.title || "Atomic Habits",
    memberId: "MEM-1002",
    memberName: "Ananya Rao",
    issueDate: today(),
    dueDate: new Date(Date.now() - 3 * 86400000).toISOString().slice(0, 10),
    returnDate: null,
    status: "Issued",
  },
];

const navigation = [
  {
    group: "WORKSPACE",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "explore", label: "Explore Books", icon: BookOpen },
      { id: "books", label: "Book Management", icon: Library },
      { id: "members", label: "Members", icon: Users },
    ],
  },
  {
    group: "LIBRARY OPERATIONS",
    items: [
      { id: "circulation", label: "Circulation", icon: ArrowLeftRight },
      { id: "reservations", label: "Reservations", icon: Bookmark },
      { id: "qr", label: "QR Library", icon: QrCode },
    ],
  },
  {
    group: "INSIGHTS",
    items: [
      { id: "reports", label: "Reports & Analytics", icon: BarChart3 },
      { id: "activity", label: "Activity History", icon: Activity },
    ],
  },
  {
    group: "SYSTEM",
    items: [
      { id: "settings", label: "Settings", icon: Settings },
    ],
  },
];

/* =========================================================
   SMALL REUSABLE COMPONENTS
   ========================================================= */

function Button({
  children,
  onClick,
  variant = "primary",
  size = "normal",
  disabled = false,
  type = "button",
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`nx-button nx-button-${variant} nx-button-${size}`}
    >
      {children}
    </button>
  );
}

function Badge({ children, color = "neutral" }) {
  return <span className={`nx-badge nx-badge-${color}`}>{children}</span>;
}

function StatCard({
  label,
  value,
  description,
  icon: Icon,
  color,
  trend,
}) {
  return (
    <motion.div
      className="nx-stat-card"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="nx-stat-top">
        <span>{label}</span>
        <div className={`nx-stat-icon ${color}`}>
          <Icon size={19} />
        </div>
      </div>

      <div className="nx-stat-value">{value}</div>

      <div className="nx-stat-bottom">
        <span className="nx-stat-description">{description}</span>
        {trend && (
          <span className="nx-stat-trend">
            <TrendingUp size={13} />
            {trend}
          </span>
        )}
      </div>
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="nx-section-heading">
      <div>
        {eyebrow && <div className="nx-eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}

function EmptyState({ icon: Icon = SearchX, title, description }) {
  return (
    <div className="nx-empty">
      <div className="nx-empty-icon">
        <Icon size={28} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function Modal({ title, subtitle, onClose, children, wide = false }) {
  return (
    <AnimatePresence>
      <motion.div
        className="nx-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <motion.div
          className={`nx-modal ${wide ? "nx-modal-wide" : ""}`}
          initial={{ opacity: 0, y: 25, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20 }}
        >
          <div className="nx-modal-header">
            <div>
              <h2>{title}</h2>
              {subtitle && <p>{subtitle}</p>}
            </div>
            <button className="nx-icon-button" onClick={onClose}>
              <X size={19} />
            </button>
          </div>
          <div className="nx-modal-body">{children}</div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function Field({ label, value, onChange, placeholder, type = "text", required }) {
  return (
    <label className="nx-field">
      <span>{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder || ""}
        required={required}
      />
    </label>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <label className="nx-field">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function BookCover({ book, compact = false }) {
  const initials = book.title
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={`nx-book-cover ${compact ? "nx-book-cover-small" : ""}`}
      style={{ "--cover-color": book.color || "#7658E8" }}
    >
      {book.cover ? (
        <img src={book.cover} alt={book.title} />
      ) : (
        <>
          <div className="nx-cover-top">
            <span>NEXUS COLLECTION</span>
            <BookOpen size={compact ? 17 : 24} />
          </div>
          <div className="nx-cover-middle">
            <strong>{initials || "NX"}</strong>
            <span>{book.title}</span>
          </div>
          <div className="nx-cover-bottom">{book.author}</div>
        </>
      )}
    </div>
  );
}

function Table({ columns, children }) {
  return (
    <div className="nx-table-scroll">
      <table className="nx-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

/* =========================================================
   MAIN APP
   ========================================================= */

export default function App() {
  const [books, setBooks] = useState(() =>
    readStorage(STORAGE.books, initialBooks)
  );

  const [members, setMembers] = useState(() =>
    readStorage(STORAGE.members, demoMembers)
  );

  const [loans, setLoans] = useState(() =>
    readStorage(STORAGE.loans, demoLoans)
  );

  const [reservations, setReservations] = useState(() =>
    readStorage(STORAGE.reservations, [])
  );

  const [activities, setActivities] = useState(() =>
    readStorage(STORAGE.activities, [])
  );

  const [activePage, setActivePage] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [languageFilter, setLanguageFilter] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [modal, setModal] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);
  const [toast, setToast] = useState("");
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  const [bookForm, setBookForm] = useState({
    title: "",
    author: "",
    category: "Fiction",
    language: "English",
    isbn: "",
    publisher: "",
    year: "2026",
    shelf: "S-01",
    totalCopies: "1",
    description: "",
  });

  const [memberForm, setMemberForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "General",
  });

  const [issueForm, setIssueForm] = useState({
    bookId: "",
    memberId: "",
    days: "14",
  });

  useEffect(() => writeStorage(STORAGE.books, books), [books]);
  useEffect(() => writeStorage(STORAGE.members, members), [members]);
  useEffect(() => writeStorage(STORAGE.loans, loans), [loans]);
  useEffect(
    () => writeStorage(STORAGE.reservations, reservations),
    [reservations]
  );
  useEffect(
    () => writeStorage(STORAGE.activities, activities),
    [activities]
  );

  const notify = useCallback((message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  }, []);

  const logActivity = useCallback((action, detail) => {
    setActivities((previous) => [
      {
        id: makeId("ACT"),
        action,
        detail,
        date: new Date().toISOString(),
      },
      ...previous,
    ].slice(0, 300));
  }, []);

  const activeLoans = useMemo(
    () => loans.filter((loan) => loan.status === "Issued"),
    [loans]
  );

  const overdueLoans = useMemo(
    () =>
      activeLoans.filter(
        (loan) => loan.dueDate && loan.dueDate < today()
      ),
    [activeLoans]
  );

  const totalCopies = books.reduce(
    (sum, book) => sum + safeNumber(book.totalCopies),
    0
  );

  const availableCopies = books.reduce(
    (sum, book) => sum + safeNumber(book.availableCopies),
    0
  );

  const filteredBooks = useMemo(() => {
    const query = search.toLowerCase().trim();

    return books.filter((book) => {
      const matchesSearch =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.isbn.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query);

      const matchesCategory =
        categoryFilter === "All" || book.category === categoryFilter;

      const matchesLanguage =
        languageFilter === "All" || book.language === languageFilter;

      return matchesSearch && matchesCategory && matchesLanguage;
    });
  }, [books, search, categoryFilter, languageFilter]);

  const categories = useMemo(
    () => ["All", ...new Set(books.map((book) => book.category).filter(Boolean))],
    [books]
  );

  const languages = useMemo(
    () => ["All", ...new Set(books.map((book) => book.language).filter(Boolean))],
    [books]
  );

  const addBook = (event) => {
    event.preventDefault();

    const newBook = normalizeBook(
      {
        ...bookForm,
        id: makeId("BOOK"),
        totalCopies: safeNumber(bookForm.totalCopies, 1),
        availableCopies: safeNumber(bookForm.totalCopies, 1),
        status: "Available",
      },
      books.length
    );

    setBooks((previous) => [newBook, ...previous]);
    logActivity("Book added", newBook.title);
    setModal(null);
    setBookForm({
      title: "",
      author: "",
      category: "Fiction",
      language: "English",
      isbn: "",
      publisher: "",
      year: "2026",
      shelf: "S-01",
      totalCopies: "1",
      description: "",
    });
    notify("Book successfully added!");
  };

  const updateBook = (event) => {
    event.preventDefault();

    if (!selectedBook) return;

    setBooks((previous) =>
      previous.map((book) =>
        book.id === selectedBook.id
          ? {
              ...book,
              ...bookForm,
              totalCopies: safeNumber(bookForm.totalCopies, 1),
            }
          : book
      )
    );

    logActivity("Book updated", bookForm.title);
    setModal(null);
    setSelectedBook(null);
    notify("Book details updated!");
  };

  const deleteBook = (book) => {
    if (!window.confirm(`Delete "${book.title}" from the catalogue?`)) return;

    if (loans.some((loan) => loan.bookId === book.id && loan.status === "Issued")) {
      notify("This book has an active loan and cannot be deleted.");
      return;
    }

    setBooks((previous) => previous.filter((item) => item.id !== book.id));
    logActivity("Book deleted", book.title);
    notify("Book removed from catalogue.");
  };

  const openEditBook = (book) => {
    setSelectedBook(book);
    setBookForm({
      title: book.title,
      author: book.author,
      category: book.category,
      language: book.language,
      isbn: book.isbn,
      publisher: book.publisher,
      year: String(book.year),
      shelf: book.shelf,
      totalCopies: String(book.totalCopies),
      description: book.description,
    });
    setModal("editBook");
  };

  const addMember = (event) => {
    event.preventDefault();

    const member = {
      ...memberForm,
      id: makeId("MEM"),
      joined: today(),
      status: "Active",
    };

    setMembers((previous) => [member, ...previous]);
    logActivity("Member registered", member.name);
    setMemberForm({
      name: "",
      email: "",
      phone: "",
      department: "General",
    });
    setModal(null);
    notify("New member registered!");
  };

  const deleteMember = (member) => {
    if (
      loans.some(
        (loan) => loan.memberId === member.id && loan.status === "Issued"
      )
    ) {
      notify("Member has active books. Return them before deleting.");
      return;
    }

    if (!window.confirm(`Remove member ${member.name}?`)) return;

    setMembers((previous) =>
      previous.filter((item) => item.id !== member.id)
    );
    logActivity("Member removed", member.name);
    notify("Member removed.");
  };

  const issueBook = (event) => {
    event.preventDefault();

    const book = books.find((item) => item.id === issueForm.bookId);
    const member = members.find((item) => item.id === issueForm.memberId);

    if (!book || !member) {
      notify("Choose a valid book and member.");
      return;
    }

    if (book.availableCopies < 1) {
      notify("No copies are currently available.");
      return;
    }

    if (
      activeLoans.some(
        (loan) =>
          loan.bookId === book.id &&
          loan.memberId === member.id
      )
    ) {
      notify("This member already has this book issued.");
      return;
    }

    const due = new Date();
    due.setDate(due.getDate() + safeNumber(issueForm.days, 14));

    const loan = {
      id: makeId("LOAN"),
      bookId: book.id,
      bookTitle: book.title,
      memberId: member.id,
      memberName: member.name,
      issueDate: today(),
      dueDate: due.toISOString().slice(0, 10),
      returnDate: null,
      status: "Issued",
    };

    setLoans((previous) => [loan, ...previous]);

    setBooks((previous) =>
      previous.map((item) =>
        item.id === book.id
          ? {
              ...item,
              availableCopies: Math.max(0, item.availableCopies - 1),
              status: item.availableCopies - 1 <= 0 ? "Issued" : "Available",
            }
          : item
      )
    );

    logActivity("Book issued", `${book.title} → ${member.name}`);
    setModal(null);
    setIssueForm({ bookId: "", memberId: "", days: "14" });
    notify("Book issued successfully!");
  };

  const returnBook = (loan) => {
    setLoans((previous) =>
      previous.map((item) =>
        item.id === loan.id
          ? {
              ...item,
              status: "Returned",
              returnDate: today(),
            }
          : item
      )
    );

    setBooks((previous) =>
      previous.map((book) =>
        book.id === loan.bookId
          ? {
              ...book,
              availableCopies: Math.min(
                book.totalCopies,
                book.availableCopies + 1
              ),
              status: "Available",
            }
          : book
      )
    );

    logActivity("Book returned", loan.bookTitle);
    notify("Book returned successfully!");
  };

  const renewLoan = (loan) => {
    const newDueDate = new Date(
      Math.max(new Date(loan.dueDate).getTime(), Date.now())
    );

    newDueDate.setDate(newDueDate.getDate() + 14);

    setLoans((previous) =>
      previous.map((item) =>
        item.id === loan.id
          ? {
              ...item,
              dueDate: newDueDate.toISOString().slice(0, 10),
            }
          : item
      )
    );

    logActivity("Loan renewed", loan.bookTitle);
    notify("Loan renewed for 14 days.");
  };

  const reserveBook = (book) => {
    const reservation = {
      id: makeId("RES"),
      bookId: book.id,
      bookTitle: book.title,
      memberName: "Walk-in Request",
      date: today(),
      status: "Pending",
    };

    setReservations((previous) => [reservation, ...previous]);
    logActivity("Book reserved", book.title);
    notify("Reservation created!");
  };

  const updateReservation = (reservation, status) => {
    setReservations((previous) =>
      previous.map((item) =>
        item.id === reservation.id ? { ...item, status } : item
      )
    );

    logActivity("Reservation updated", `${reservation.bookTitle}: ${status}`);
    notify(`Reservation marked ${status}.`);
  };

  const exportCSV = () => {
    const headers = [
      "ID",
      "Title",
      "Author",
      "Category",
      "Language",
      "ISBN",
      "Shelf",
      "Total Copies",
      "Available Copies",
    ];

    const rows = books.map((book) => [
      book.id,
      book.title,
      book.author,
      book.category,
      book.language,
      book.isbn,
      book.shelf,
      book.totalCopies,
      book.availableCopies,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "nexus-library-books.csv";
    anchor.click();
    URL.revokeObjectURL(url);
    notify("CSV export downloaded.");
  };

  const exportBackup = () => {
    const backup = {
      application: BRAND.name,
      version: BRAND.version,
      exportedAt: new Date().toISOString(),
      books,
      members,
      loans,
      reservations,
      activities,
    };

    const blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `nexus-backup-${today()}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    notify("Backup downloaded.");
  };

  const importBackup = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const backup = JSON.parse(reader.result);

        if (!Array.isArray(backup.books)) {
          throw new Error("Invalid backup file");
        }

        if (!window.confirm("Replace your current library data with this backup?")) {
          return;
        }

        setBooks(backup.books.map(normalizeBook));
        setMembers(Array.isArray(backup.members) ? backup.members : []);
        setLoans(Array.isArray(backup.loans) ? backup.loans : []);
        setReservations(
          Array.isArray(backup.reservations) ? backup.reservations : []
        );
        setActivities(
          Array.isArray(backup.activities) ? backup.activities : []
        );

        notify("Backup restored successfully.");
      } catch {
        notify("Could not read this backup file.");
      }
    };

    reader.readAsText(file);
    event.target.value = "";
  };

  const resetCatalogue = () => {
    if (!window.confirm("Restore the original book catalogue?")) return;

    setBooks(initialBooks);
    logActivity("Catalogue restored", "Original book collection");
    notify("Original catalogue restored.");
  };

  const openAddBook = () => {
    setSelectedBook(null);
    setBookForm({
      title: "",
      author: "",
      category: "Fiction",
      language: "English",
      isbn: "",
      publisher: "",
      year: "2026",
      shelf: "S-01",
      totalCopies: "1",
      description: "",
    });
    setModal("addBook");
  };

  const pageTitle = {
    dashboard: "Dashboard",
    explore: "Explore Books",
    books: "Book Management",
    members: "Members",
    circulation: "Circulation",
    reservations: "Reservations",
    qr: "QR Library",
    reports: "Reports & Analytics",
    activity: "Activity History",
    settings: "Settings",
  }[activePage];

  /* =======================================================
     DASHBOARD PAGE
     ======================================================= */

  const DashboardPage = () => (
    <div className="nx-page-content">
      <SectionHeading
        eyebrow="OVERVIEW / YOUR LIBRARY"
        title="Good day, Librarian."
        description="Here is what's happening inside your library today."
        action={
          <Button onClick={openAddBook}>
            <Plus size={17} /> Add New Book
          </Button>
        }
      />

      <div className="nx-welcome-banner">
        <div className="nx-welcome-content">
          <div className="nx-welcome-label">
            <Sparkles size={14} /> NEXUS INTELLIGENCE
          </div>
          <h2>Your library, connected.</h2>
          <p>
            Manage books, members, borrowing and insights from one intelligent
            workspace.
          </p>
          <Button variant="light" onClick={() => setActivePage("explore")}>
            Explore collection <ArrowUpRight size={16} />
          </Button>
        </div>
        <div className="nx-welcome-art">
          <div className="nx-art-circle nx-art-circle-one" />
          <div className="nx-art-circle nx-art-circle-two" />
          <BookOpen size={104} strokeWidth={1.1} />
          <Sparkles className="nx-art-spark" size={28} />
        </div>
      </div>

      <div className="nx-stats-grid">
        <StatCard
          label="Total Book Titles"
          value={books.length.toLocaleString()}
          description={`${totalCopies} total copies`}
          icon={BookOpen}
          color="purple"
          trend="Collection"
        />
        <StatCard
          label="Available Copies"
          value={availableCopies.toLocaleString()}
          description="Ready to borrow"
          icon={CheckCircle2}
          color="green"
          trend="In stock"
        />
        <StatCard
          label="Active Members"
          value={members.filter((m) => m.status === "Active").length}
          description="Registered readers"
          icon={Users}
          color="blue"
          trend="Community"
        />
        <StatCard
          label="Books Currently Issued"
          value={activeLoans.length}
          description={`${overdueLoans.length} overdue`}
          icon={ArrowLeftRight}
          color="orange"
          trend="Circulation"
        />
      </div>

      <div className="nx-dashboard-grid">
        <div className="nx-panel nx-main-panel">
          <div className="nx-panel-heading">
            <div>
              <h3>Recent Circulation</h3>
              <p>Latest book transactions</p>
            </div>
            <button
              className="nx-text-button"
              onClick={() => setActivePage("circulation")}
            >
              View all <ChevronRight size={15} />
            </button>
          </div>

          {loans.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="No circulation records"
              description="Issue your first book to see activity here."
            />
          ) : (
            <Table columns={["BOOK", "MEMBER", "DUE DATE", "STATUS", "ACTION"]}>
              {loans.slice(0, 6).map((loan) => (
                <tr key={loan.id}>
                  <td>
                    <div className="nx-table-book">
                      <div className="nx-mini-book">
                        <BookOpen size={16} />
                      </div>
                      <div>
                        <strong>{loan.bookTitle}</strong>
                        <small>{loan.id}</small>
                      </div>
                    </div>
                  </td>
                  <td>{loan.memberName}</td>
                  <td>{loan.dueDate}</td>
                  <td>
                    <Badge
                      color={
                        loan.status === "Returned"
                          ? "green"
                          : loan.dueDate < today()
                          ? "red"
                          : "blue"
                      }
                    >
                      {loan.status === "Issued" && loan.dueDate < today()
                        ? "Overdue"
                        : loan.status}
                    </Badge>
                  </td>
                  <td>
                    {loan.status === "Issued" ? (
                      <button
                        className="nx-small-action"
                        onClick={() => returnBook(loan)}
                      >
                        Return
                      </button>
                    ) : (
                      <span className="nx-muted">Completed</span>
                    )}
                  </td>
                </tr>
              ))}
            </Table>
          )}
        </div>

        <div className="nx-panel nx-side-panel">
          <div className="nx-panel-heading">
            <div>
              <h3>Collection Mix</h3>
              <p>Books by category</p>
            </div>
            <Layers size={19} className="nx-muted-icon" />
          </div>

          <div className="nx-category-list">
            {categories.filter((c) => c !== "All").slice(0, 6).map((category, index) => {
              const count = books.filter((b) => b.category === category).length;
              const percentage = books.length
                ? (count / books.length) * 100
                : 0;

              return (
                <div className="nx-category-item" key={category}>
                  <div className="nx-category-meta">
                    <span>{category}</span>
                    <strong>{count}</strong>
                  </div>
                  <div className="nx-progress-track">
                    <div
                      className={`nx-progress-fill fill-${index % 4}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
            {categories.length <= 1 && (
              <EmptyState
                icon={Layers}
                title="No categories yet"
                description="Add books to build your collection."
              />
            )}
          </div>
        </div>
      </div>

      <div className="nx-panel nx-activity-panel">
        <div className="nx-panel-heading">
          <div>
            <h3>Latest Activity</h3>
            <p>What has changed in your library</p>
          </div>
          <button
            className="nx-text-button"
            onClick={() => setActivePage("activity")}
          >
            Activity log <ChevronRight size={15} />
          </button>
        </div>

        {activities.length === 0 ? (
          <p className="nx-muted">Your activity will appear here.</p>
        ) : (
          <div className="nx-activity-list">
            {activities.slice(0, 5).map((activity) => (
              <div className="nx-activity-row" key={activity.id}>
                <div className="nx-activity-dot">
                  <Activity size={15} />
                </div>
                <div>
                  <strong>{activity.action}</strong>
                  <p>{activity.detail}</p>
                </div>
                <time>{new Date(activity.date).toLocaleString()}</time>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  /* =======================================================
     EXPLORE BOOKS PAGE
     ======================================================= */

  const ExplorePage = () => (
    <div className="nx-page-content">
      <SectionHeading
        eyebrow="DISCOVER / CATALOGUE"
        title="Explore the collection"
        description="Find your next read across the NEXUS library."
        action={
          <Button onClick={() => setActivePage("qr")} variant="secondary">
            <QrCode size={17} /> QR Library
          </Button>
        }
      />

      <div className="nx-search-toolbar">
        <div className="nx-search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by title, author, ISBN or category..."
          />
          {search && (
            <button onClick={() => setSearch("")}>
              <X size={15} />
            </button>
          )}
        </div>

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>

        <select
          value={languageFilter}
          onChange={(event) => setLanguageFilter(event.target.value)}
        >
          {languages.map((language) => (
            <option key={language}>{language}</option>
          ))}
        </select>
      </div>

      <div className="nx-results-line">
        <span>
          Showing <strong>{filteredBooks.length}</strong> of {books.length} books
        </span>
        <button
          className="nx-text-button"
          onClick={() => {
            setSearch("");
            setCategoryFilter("All");
            setLanguageFilter("All");
          }}
        >
          Clear filters
        </button>
      </div>

      {filteredBooks.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No books found"
          description="Try another search term or clear the filters."
        />
      ) : (
        <div className="nx-book-grid">
          {filteredBooks.map((book, index) => (
            <motion.article
              key={book.id}
              className="nx-book-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.025, 0.25) }}
            >
              <div className="nx-book-card-cover">
                <BookCover book={book} />
                <button
                  className="nx-cover-qr"
                  title="View QR code"
                  onClick={() => {
                    setSelectedBook(book);
                    setModal("qrBook");
                  }}
                >
                  <QrCode size={18} />
                </button>
              </div>

              <div className="nx-book-card-body">
                <Badge color="purple">{book.category}</Badge>
                <h3>{book.title}</h3>
                <p className="nx-book-author">by {book.author}</p>
                <div className="nx-book-card-meta">
                  <span><Languages size={13} /> {book.language}</span>
                  <span><MapPin size={13} /> {book.shelf}</span>
                </div>
                <div className="nx-book-card-footer">
                  <Badge color={book.availableCopies > 0 ? "green" : "red"}>
                    {book.availableCopies > 0
                      ? `${book.availableCopies} available`
                      : "Unavailable"}
                  </Badge>
                  <button
                    className="nx-icon-button"
                    onClick={() => {
                      setSelectedBook(book);
                      setModal("bookDetails");
                    }}
                    title="Book details"
                  >
                    <Eye size={17} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );

  /* =======================================================
     BOOK MANAGEMENT PAGE
     ======================================================= */

  const BooksPage = () => (
    <div className="nx-page-content">
      <SectionHeading
        eyebrow="INVENTORY / COLLECTION CONTROL"
        title="Book management"
        description="Manage the catalogue, copies, shelf locations and book details."
        action={
          <div className="nx-heading-actions">
            <Button variant="secondary" onClick={exportCSV}>
              <Download size={16} /> Export CSV
            </Button>
            <Button onClick={openAddBook}>
              <Plus size={17} /> Add Book
            </Button>
          </div>
        }
      />

      <div className="nx-stats-grid nx-stats-three">
        <StatCard
          label="Unique Titles"
          value={books.length}
          description="Catalogue records"
          icon={BookOpen}
          color="purple"
        />
        <StatCard
          label="Total Physical Copies"
          value={totalCopies}
          description="Across all shelves"
          icon={Package}
          color="blue"
        />
        <StatCard
          label="Available Copies"
          value={availableCopies}
          description="Ready for circulation"
          icon={CheckCircle2}
          color="green"
        />
      </div>

      <div className="nx-panel">
        <div className="nx-panel-heading">
          <div>
            <h3>Complete catalogue</h3>
            <p>Search and manage every book in the system.</p>
          </div>
          <div className="nx-search-box nx-search-compact">
            <Search size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search catalogue..."
            />
          </div>
        </div>

        <Table
          columns={[
            "BOOK INFORMATION",
            "CATEGORY",
            "LANGUAGE",
            "SHELF",
            "COPIES",
            "STATUS",
            "ACTIONS",
          ]}
        >
          {filteredBooks.map((book) => (
            <tr key={book.id}>
              <td>
                <div className="nx-table-book">
                  <BookCover book={book} compact />
                  <div>
                    <strong>{book.title}</strong>
                    <small>{book.author}</small>
                  </div>
                </div>
              </td>
              <td>{book.category}</td>
              <td>{book.language}</td>
              <td><Badge color="neutral">{book.shelf}</Badge></td>
              <td>{book.availableCopies} / {book.totalCopies}</td>
              <td>
                <Badge color={book.availableCopies ? "green" : "red"}>
                  {book.availableCopies ? "Available" : "Issued"}
                </Badge>
              </td>
              <td>
                <div className="nx-row-actions">
                  <button
                    className="nx-icon-button"
                    onClick={() => {
                      setSelectedBook(book);
                      setModal("bookDetails");
                    }}
                    title="View"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    className="nx-icon-button"
                    onClick={() => openEditBook(book)}
                    title="Edit"
                  >
                    <Edit3 size={16} />
                  </button>
                  <button
                    className="nx-icon-button nx-danger-icon"
                    onClick={() => deleteBook(book)}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </Table>

        {filteredBooks.length === 0 && (
          <EmptyState
            title="No books in this view"
            description="Change your search or add a new book."
          />
        )}
      </div>
    </div>
  );

  /* =======================================================
     MEMBERS PAGE
     ======================================================= */

  const MembersPage = () => (
    <div className="nx-page-content">
      <SectionHeading
        eyebrow="COMMUNITY / READER DIRECTORY"
        title="Library members"
        description="Manage reader accounts and membership information."
        action={
          <Button onClick={() => setModal("addMember")}>
            <Plus size={17} /> Add Member
          </Button>
        }
      />

      <div className="nx-stats-grid nx-stats-three">
        <StatCard
          label="Total Members"
          value={members.length}
          description="Registered readers"
          icon={Users}
          color="purple"
        />
        <StatCard
          label="Active Members"
          value={members.filter((m) => m.status === "Active").length}
          description="Currently active"
          icon={ShieldCheck}
          color="green"
        />
        <StatCard
          label="Books with Members"
          value={new Set(activeLoans.map((loan) => loan.memberId)).size}
          description="Currently borrowing"
          icon={BookMarked}
          color="blue"
        />
      </div>

      <div className="nx-panel">
        <div className="nx-panel-heading">
          <div>
            <h3>Member directory</h3>
            <p>All registered library users</p>
          </div>
          <div className="nx-search-box nx-search-compact">
            <Search size={16} />
            <input
              placeholder="Search members..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <Table columns={["MEMBER", "CONTACT", "DEPARTMENT", "JOINED", "STATUS", "ACTIONS"]}>
          {members
            .filter((member) =>
              `${member.name} ${member.email} ${member.department}`
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((member) => (
              <tr key={member.id}>
                <td>
                  <div className="nx-member-cell">
                    <div className="nx-avatar">
                      {member.name.slice(0, 1).toUpperCase()}
                    </div>
                    <div>
                      <strong>{member.name}</strong>
                      <small>{member.id}</small>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="nx-contact-cell">
                    <span><Mail size={13} /> {member.email}</span>
                    <span><Phone size={13} /> {member.phone}</span>
                  </div>
                </td>
                <td>{member.department}</td>
                <td>{member.joined}</td>
                <td><Badge color="green">{member.status}</Badge></td>
                <td>
                  <button
                    className="nx-icon-button nx-danger-icon"
                    onClick={() => deleteMember(member)}
                    title="Delete member"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
        </Table>
      </div>
    </div>
  );

  /* =======================================================
     CIRCULATION PAGE
     ======================================================= */

  const CirculationPage = () => (
    <div className="nx-page-content">
      <SectionHeading
        eyebrow="BORROW / RETURN / RENEW"
        title="Book circulation"
        description="Track issues, returns, due dates and overdue books."
        action={
          <Button onClick={() => setModal("issueBook")}>
            <Plus size={17} /> Issue a Book
          </Button>
        }
      />

      <div className="nx-stats-grid nx-stats-three">
        <StatCard
          label="Currently Issued"
          value={activeLoans.length}
          description="Active transactions"
          icon={ArrowLeftRight}
          color="blue"
        />
        <StatCard
          label="Overdue Books"
          value={overdueLoans.length}
          description="Past due date"
          icon={AlertCircle}
          color="orange"
        />
        <StatCard
          label="Returned Books"
          value={loans.filter((l) => l.status === "Returned").length}
          description="Completed transactions"
          icon={CheckCircle2}
          color="green"
        />
      </div>

      <div className="nx-panel">
        <div className="nx-panel-heading">
          <div>
            <h3>Transaction register</h3>
            <p>All issues and returns</p>
          </div>
          <Badge color="blue">{loans.length} records</Badge>
        </div>

        <Table columns={["TRANSACTION", "BOOK", "MEMBER", "ISSUED", "DUE DATE", "STATUS", "ACTIONS"]}>
          {loans.map((loan) => {
            const overdue =
              loan.status === "Issued" && loan.dueDate < today();

            return (
              <tr key={loan.id}>
                <td><strong>{loan.id}</strong></td>
                <td>{loan.bookTitle}</td>
                <td>{loan.memberName}</td>
                <td>{loan.issueDate}</td>
                <td>{loan.dueDate}</td>
                <td>
                  <Badge color={loan.status === "Returned" ? "green" : overdue ? "red" : "blue"}>
                    {loan.status === "Returned" ? "Returned" : overdue ? "Overdue" : "Issued"}
                  </Badge>
                </td>
                <td>
                  {loan.status === "Issued" ? (
                    <div className="nx-row-actions">
                      <button
                        className="nx-small-action"
                        onClick={() => returnBook(loan)}
                      >
                        Return
                      </button>
                      <button
                        className="nx-icon-button"
                        title="Renew for 14 days"
                        onClick={() => renewLoan(loan)}
                      >
                        <RefreshCw size={15} />
                      </button>
                    </div>
                  ) : (
                    <span className="nx-muted">{loan.returnDate || "Completed"}</span>
                  )}
                </td>
              </tr>
            );
          })}
        </Table>

        {loans.length === 0 && (
          <EmptyState
            icon={ArrowLeftRight}
            title="No transactions"
            description="Issue a book to create the first transaction."
          />
        )}
      </div>
    </div>
  );

  /* =======================================================
     RESERVATIONS PAGE
     ======================================================= */

  const ReservationsPage = () => (
    <div className="nx-page-content">
      <SectionHeading
        eyebrow="REQUESTS / QUEUE MANAGEMENT"
        title="Reservations"
        description="Review book requests and update their status."
        action={
          <Button onClick={() => setActivePage("explore")} variant="secondary">
            <Search size={16} /> Find Books
          </Button>
        }
      />

      <div className="nx-panel">
        <div className="nx-panel-heading">
          <div>
            <h3>Reservation queue</h3>
            <p>Requests made from the collection</p>
          </div>
          <Badge color="purple">{reservations.length} requests</Badge>
        </div>

        {reservations.length === 0 ? (
          <EmptyState
            icon={Bookmark}
            title="No reservations yet"
            description="Open Explore Books and reserve a title to see it here."
          />
        ) : (
          <Table columns={["REQUEST ID", "BOOK", "MEMBER", "DATE", "STATUS", "ACTIONS"]}>
            {reservations.map((reservation) => (
              <tr key={reservation.id}>
                <td>{reservation.id}</td>
                <td><strong>{reservation.bookTitle}</strong></td>
                <td>{reservation.memberName}</td>
                <td>{reservation.date}</td>
                <td>
                  <Badge color={reservation.status === "Approved" ? "green" : reservation.status === "Rejected" ? "red" : "orange"}>
                    {reservation.status}
                  </Badge>
                </td>
                <td>
                  {reservation.status === "Pending" && (
                    <div className="nx-row-actions">
                      <button
                        className="nx-small-action"
                        onClick={() => updateReservation(reservation, "Approved")}
                      >
                        Approve
                      </button>
                      <button
                        className="nx-icon-button nx-danger-icon"
                        onClick={() => updateReservation(reservation, "Rejected")}
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </Table>
        )}
      </div>
    </div>
  );

  /* =======================================================
     QR LIBRARY PAGE
     ======================================================= */

  const QRPage = () => (
    <div className="nx-page-content">
      <SectionHeading
        eyebrow="DIGITAL ACCESS / SMART IDENTIFICATION"
        title="QR library"
        description="Generate and print QR labels for books in your collection."
        action={
          <Button variant="secondary" onClick={() => window.print()}>
            <Printer size={16} /> Print page
          </Button>
        }
      />

      <div className="nx-qr-intro">
        <div className="nx-qr-intro-icon"><QrCode size={36} /></div>
        <div>
          <h2>Every book has a digital identity.</h2>
          <p>
            Scan the QR code to identify the catalogue record. The code contains
            the book's NEXUS identifier.
          </p>
        </div>
      </div>

      <div className="nx-qr-grid">
        {books.map((book) => (
          <div className="nx-qr-card" key={book.id}>
            <div className="nx-qr-code">
              <QRCodeSVG
                value={`${window.location.origin}/?book=${encodeURIComponent(book.id)}`}
                size={112}
                level="H"
                includeMargin
              />
            </div>
            <div className="nx-qr-info">
              <strong>{book.title}</strong>
              <span>{book.author}</span>
              <small>{book.id}</small>
              <button
                className="nx-small-action"
                onClick={() => {
                  setSelectedBook(book);
                  setModal("qrBook");
                }}
              >
                View QR label
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  /* =======================================================
     REPORTS PAGE
     ======================================================= */

  const ReportsPage = () => {
    const issuedCount = loans.filter((l) => l.status === "Issued").length;
    const returnedCount = loans.filter((l) => l.status === "Returned").length;
    const totalTransactions = loans.length;
    const returnRate = totalTransactions
      ? Math.round((returnedCount / totalTransactions) * 100)
      : 0;

    return (
      <div className="nx-page-content">
        <SectionHeading
          eyebrow="INSIGHTS / LIBRARY PERFORMANCE"
          title="Reports & analytics"
          description="Understand collection health and circulation activity."
          action={
            <Button variant="secondary" onClick={exportCSV}>
              <Download size={16} /> Export data
            </Button>
          }
        />

        <div className="nx-stats-grid">
          <StatCard
            label="Total Catalogue"
            value={books.length}
            description="Book titles"
            icon={BookOpen}
            color="purple"
          />
          <StatCard
            label="Transactions"
            value={totalTransactions}
            description="All-time records"
            icon={Activity}
            color="blue"
          />
          <StatCard
            label="Currently Issued"
            value={issuedCount}
            description="Active loans"
            icon={ArrowLeftRight}
            color="orange"
          />
          <StatCard
            label="Return Rate"
            value={`${returnRate}%`}
            description="Completed transactions"
            icon={TrendingUp}
            color="green"
          />
        </div>

        <div className="nx-dashboard-grid">
          <div className="nx-panel">
            <div className="nx-panel-heading">
              <div>
                <h3>Catalogue distribution</h3>
                <p>Number of books per category</p>
              </div>
              <BarChart3 size={20} className="nx-muted-icon" />
            </div>
            <div className="nx-report-bars">
              {categories.filter((c) => c !== "All").map((category, index) => {
                const count = books.filter((b) => b.category === category).length;
                const max = Math.max(
                  1,
                  ...categories
                    .filter((c) => c !== "All")
                    .map((c) => books.filter((b) => b.category === c).length)
                );

                return (
                  <div className="nx-report-bar-row" key={category}>
                    <span>{category}</span>
                    <div className="nx-report-track">
                      <div
                        className={`nx-report-fill fill-${index % 4}`}
                        style={{ width: `${(count / max) * 100}%` }}
                      />
                    </div>
                    <strong>{count}</strong>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="nx-panel">
            <div className="nx-panel-heading">
              <div>
                <h3>Inventory health</h3>
                <p>Copy availability overview</p>
              </div>
              <Package size={20} className="nx-muted-icon" />
            </div>
            <div className="nx-inventory-summary">
              <div className="nx-inventory-number">
                <strong>{availableCopies}</strong>
                <span>Available copies</span>
              </div>
              <div className="nx-inventory-number">
                <strong>{totalCopies - availableCopies}</strong>
                <span>Issued copies</span>
              </div>
              <div className="nx-progress-track nx-inventory-progress">
                <div
                  className="nx-progress-fill fill-1"
                  style={{
                    width: `${totalCopies ? (availableCopies / totalCopies) * 100 : 0}%`,
                  }}
                />
              </div>
              <p>
                {totalCopies
                  ? Math.round((availableCopies / totalCopies) * 100)
                  : 0}
                % of physical copies are available.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /* =======================================================
     ACTIVITY PAGE
     ======================================================= */

  const ActivityPage = () => (
    <div className="nx-page-content">
      <SectionHeading
        eyebrow="AUDIT / SYSTEM TIMELINE"
        title="Activity history"
        description="A chronological record of library operations."
        action={
          <Button
            variant="secondary"
            onClick={() => {
              if (window.confirm("Clear all activity history?")) {
                setActivities([]);
                notify("Activity history cleared.");
              }
            }}
          >
            <Trash2 size={16} /> Clear history
          </Button>
        }
      />

      <div className="nx-panel">
        <div className="nx-panel-heading">
          <div>
            <h3>Recent events</h3>
            <p>{activities.length} recorded events</p>
          </div>
          <Activity size={20} className="nx-muted-icon" />
        </div>

        {activities.length === 0 ? (
          <EmptyState
            icon={Activity}
            title="Nothing to show"
            description="Library activity will be recorded here."
          />
        ) : (
          <div className="nx-activity-list nx-full-activity">
            {activities.map((activity) => (
              <div className="nx-activity-row" key={activity.id}>
                <div className="nx-activity-dot">
                  <CheckCircle2 size={15} />
                </div>
                <div>
                  <strong>{activity.action}</strong>
                  <p>{activity.detail}</p>
                </div>
                <time>{new Date(activity.date).toLocaleString()}</time>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  /* =======================================================
     SETTINGS PAGE
     ======================================================= */

  const SettingsPage = () => (
    <div className="nx-page-content">
      <SectionHeading
        eyebrow="PREFERENCES / DATA CONTROL"
        title="System settings"
        description="Manage your local NEXUS workspace and data."
      />

      <div className="nx-settings-grid">
        <div className="nx-panel">
          <div className="nx-panel-heading">
            <div>
              <h3>Appearance</h3>
              <p>Personalize the workspace</p>
            </div>
            <Sparkles size={20} className="nx-muted-icon" />
          </div>
          <div className="nx-setting-row">
            <div>
              <strong>Dark appearance</strong>
              <p>Switch between light and dark interface.</p>
            </div>
            <button
              className={`nx-switch ${darkMode ? "nx-switch-on" : ""}`}
              onClick={() => setDarkMode((value) => !value)}
              aria-label="Toggle dark appearance"
            >
              <span />
            </button>
          </div>
        </div>

        <div className="nx-panel">
          <div className="nx-panel-heading">
            <div>
              <h3>Data management</h3>
              <p>Back up and restore your workspace</p>
            </div>
            <ShieldCheck size={20} className="nx-muted-icon" />
          </div>
          <div className="nx-setting-actions">
            <Button onClick={exportBackup}>
              <Download size={16} /> Download backup
            </Button>
            <label className="nx-upload-label">
              <Upload size={16} /> Restore backup
              <input
                type="file"
                accept=".json,application/json"
                onChange={importBackup}
                hidden
              />
            </label>
            <Button variant="secondary" onClick={exportCSV}>
              <FileText size={16} /> Export books CSV
            </Button>
          </div>
        </div>

        <div className="nx-panel nx-settings-wide">
          <div className="nx-panel-heading">
            <div>
              <h3>Application information</h3>
              <p>About this NEXUS installation</p>
            </div>
            <Globe size={20} className="nx-muted-icon" />
          </div>
          <div className="nx-info-grid">
            <div><span>Application</span><strong>NEXUS Smart Library</strong></div>
            <div><span>Version</span><strong>{BRAND.version}</strong></div>
            <div><span>Book records</span><strong>{books.length}</strong></div>
            <div><span>Member records</span><strong>{members.length}</strong></div>
            <div><span>Storage</span><strong>Browser local storage</strong></div>
            <div><span>Environment</span><strong>Frontend demonstration</strong></div>
          </div>
        </div>

        <div className="nx-panel nx-settings-wide nx-danger-panel">
          <div className="nx-panel-heading">
            <div>
              <h3>Catalogue recovery</h3>
              <p>Restore the book catalogue supplied with this application.</p>
            </div>
            <AlertCircle size={20} />
          </div>
          <Button variant="danger" onClick={resetCatalogue}>
            <RefreshCw size={16} /> Restore original catalogue
          </Button>
        </div>
      </div>
    </div>
  );

  /* =======================================================
     PAGE RENDERER
     ======================================================= */

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <DashboardPage />;
      case "explore":
        return <ExplorePage />;
      case "books":
        return <BooksPage />;
      case "members":
        return <MembersPage />;
      case "circulation":
        return <CirculationPage />;
      case "reservations":
        return <ReservationsPage />;
      case "qr":
        return <QRPage />;
      case "reports":
        return <ReportsPage />;
      case "activity":
        return <ActivityPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  /* =======================================================
     MAIN USER INTERFACE
     ======================================================= */

  return (
    <div className={`nexus-app ${darkMode ? "nexus-dark" : ""}`}>
      <style>{APP_CSS}</style>

      <aside
        className={`nx-sidebar ${sidebarOpen ? "" : "nx-sidebar-collapsed"} ${
          mobileMenu ? "nx-sidebar-mobile-open" : ""
        }`}
      >
        <div className="nx-brand">
          <div className="nx-brand-symbol">
            <Library size={23} />
          </div>
          {sidebarOpen && (
            <div className="nx-brand-text">
              <strong>NEXUS</strong>
              <span>SMART LIBRARY</span>
            </div>
          )}
          <button
            className="nx-mobile-close"
            onClick={() => setMobileMenu(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="nx-sidebar-label">
          {sidebarOpen ? "NAVIGATION" : "•••"}
        </div>

        <nav className="nx-navigation">
          {navigation.map((group) => (
            <div className="nx-nav-group" key={group.group}>
              {sidebarOpen && (
                <div className="nx-nav-group-title">{group.group}</div>
              )}

              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.id;

                return (
                  <button
                    key={item.id}
                    className={`nx-nav-item ${active ? "nx-nav-active" : ""}`}
                    onClick={() => {
                      setActivePage(item.id);
                      setSearch("");
                      setMobileMenu(false);
                    }}
                    title={!sidebarOpen ? item.label : ""}
                  >
                    <Icon size={19} />
                    {sidebarOpen && <span>{item.label}</span>}
                    {active && sidebarOpen && (
                      <span className="nx-nav-indicator" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {sidebarOpen && (
          <div className="nx-sidebar-bottom">
            <div className="nx-help-card">
              <div className="nx-help-icon"><CircleHelp size={19} /></div>
              <strong>Need assistance?</strong>
              <p>Explore the library tools and help resources.</p>
              <button onClick={() => notify("NEXUS Smart Library workspace.")}>
                Learn more <ArrowUpRight size={13} />
              </button>
            </div>
            <div className="nx-version">NEXUS v{BRAND.version} · Local workspace</div>
          </div>
        )}
      </aside>

      {mobileMenu && (
        <div
          className="nx-mobile-overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <main className="nx-main">
        <header className="nx-topbar">
          <div className="nx-topbar-left">
            <button
              className="nx-icon-button nx-menu-toggle"
              onClick={() => {
                if (window.innerWidth <= 850) {
                  setMobileMenu((value) => !value);
                } else {
                  setSidebarOpen((value) => !value);
                }
              }}
            >
              <Menu size={20} />
            </button>
            <div className="nx-breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={14} />
              <strong>{pageTitle}</strong>
            </div>
          </div>

          <div className="nx-topbar-right">
            <div className="nx-top-search">
              <Search size={16} />
              <input
                value={globalSearch}
                onChange={(event) => {
                  setGlobalSearch(event.target.value);
                  setSearch(event.target.value);
                  setActivePage("explore");
                }}
                placeholder="Search anything..."
              />
              <kbd>⌘ K</kbd>
            </div>

            <button
              className="nx-icon-button"
              onClick={() => setDarkMode((value) => !value)}
              title="Toggle appearance"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <div className="nx-notification-wrap">
              <button
                className="nx-icon-button nx-notification-button"
                onClick={() => setNotificationOpen((value) => !value)}
                title="Notifications"
              >
                <Bell size={18} />
                {overdueLoans.length > 0 && <i />}
              </button>

              {notificationOpen && (
                <div className="nx-notification-popover">
                  <strong>Notifications</strong>
                  <p>
                    {overdueLoans.length
                      ? `${overdueLoans.length} overdue book(s) need attention.`
                      : "No urgent notifications."}
                  </p>
                  <button onClick={() => setActivePage("circulation")}>
                    Open circulation
                  </button>
                </div>
              )}
            </div>

            <div className="nx-profile">
              <div className="nx-profile-avatar">N</div>
              <div>
                <strong>Library Admin</strong>
                <span>Administrator</span>
              </div>
              <ChevronDown size={15} />
            </div>
          </div>
        </header>

        <div className="nx-main-scroll">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.18 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>

          <footer className="nx-footer">
            <span>© {new Date().getFullYear()} NEXUS Smart Library</span>
            <span>
              <span className="nx-online-dot" /> All local systems operational
            </span>
          </footer>
        </div>
      </main>

      {/* ADD BOOK MODAL */}

      {(modal === "addBook" || modal === "editBook") && (
        <Modal
          title={modal === "addBook" ? "Add a new book" : "Edit book details"}
          subtitle="Enter the catalogue information below."
          onClose={() => setModal(null)}
          wide
        >
          <form className="nx-form-grid" onSubmit={modal === "addBook" ? addBook : updateBook}>
            <Field
              label="Book title"
              value={bookForm.title}
              onChange={(value) => setBookForm({ ...bookForm, title: value })}
              required
            />
            <Field
              label="Author"
              value={bookForm.author}
              onChange={(value) => setBookForm({ ...bookForm, author: value })}
              required
            />
            <SelectField
              label="Category"
              value={bookForm.category}
              onChange={(value) => setBookForm({ ...bookForm, category: value })}
              options={["Fiction", "Non-Fiction", "Kannada Fiction", "Kannada Non-Fiction", "Competitive Exams", "Science", "History", "Other"]}
            />
            <SelectField
              label="Language"
              value={bookForm.language}
              onChange={(value) => setBookForm({ ...bookForm, language: value })}
              options={["English", "Kannada", "Hindi", "Other"]}
            />
            <Field
              label="ISBN"
              value={bookForm.isbn}
              onChange={(value) => setBookForm({ ...bookForm, isbn: value })}
            />
            <Field
              label="Publisher"
              value={bookForm.publisher}
              onChange={(value) => setBookForm({ ...bookForm, publisher: value })}
            />
            <Field
              label="Publication year"
              value={bookForm.year}
              onChange={(value) => setBookForm({ ...bookForm, year: value })}
            />
            <Field
              label="Shelf number"
              value={bookForm.shelf}
              onChange={(value) => setBookForm({ ...bookForm, shelf: value })}
            />
            <Field
              label="Total copies"
              type="number"
              value={bookForm.totalCopies}
              onChange={(value) => setBookForm({ ...bookForm, totalCopies: value })}
              required
            />
            <label className="nx-field nx-field-full">
              <span>Description</span>
              <textarea
                value={bookForm.description}
                onChange={(event) =>
                  setBookForm({ ...bookForm, description: event.target.value })
                }
                placeholder="Write a short description..."
                rows={3}
              />
            </label>
            <div className="nx-form-actions nx-field-full">
              <Button variant="secondary" onClick={() => setModal(null)}>
                Cancel
              </Button>
              <Button type="submit">
                <CheckCircle2 size={16} />
                {modal === "addBook" ? "Save book" : "Update book"}
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* ADD MEMBER MODAL */}

      {modal === "addMember" && (
        <Modal
          title="Register new member"
          subtitle="Create a new library membership record."
          onClose={() => setModal(null)}
        >
          <form className="nx-form-stack" onSubmit={addMember}>
            <Field
              label="Full name"
              value={memberForm.name}
              onChange={(value) => setMemberForm({ ...memberForm, name: value })}
              required
            />
            <Field
              label="Email address"
              type="email"
              value={memberForm.email}
              onChange={(value) => setMemberForm({ ...memberForm, email: value })}
              required
            />
            <Field
              label="Phone number"
              value={memberForm.phone}
              onChange={(value) => setMemberForm({ ...memberForm, phone: value })}
            />
            <SelectField
              label="Department"
              value={memberForm.department}
              onChange={(value) => setMemberForm({ ...memberForm, department: value })}
              options={["General", "Computer Science", "Commerce", "Arts", "Science", "Engineering", "Other"]}
            />
            <div className="nx-form-actions">
              <Button variant="secondary" onClick={() => setModal(null)}>
                Cancel
              </Button>
              <Button type="submit"><Plus size={16} /> Register member</Button>
            </div>
          </form>
        </Modal>
      )}

      {/* ISSUE BOOK MODAL */}

      {modal === "issueBook" && (
        <Modal
          title="Issue a book"
          subtitle="Assign an available book to a registered member."
          onClose={() => setModal(null)}
        >
          <form className="nx-form-stack" onSubmit={issueBook}>
            <SelectField
              label="Select book"
              value={issueForm.bookId}
              onChange={(value) => setIssueForm({ ...issueForm, bookId: value })}
              options={[
                "",
                ...books
                  .filter((book) => book.availableCopies > 0)
                  .map((book) => book.id),
              ]}
            />
            <div className="nx-form-hint">
              {books.filter((book) => book.availableCopies > 0).length} books have
              available copies.
            </div>
            <SelectField
              label="Select member"
              value={issueForm.memberId}
              onChange={(value) => setIssueForm({ ...issueForm, memberId: value })}
              options={["", ...members.filter((m) => m.status === "Active").map((m) => m.id)]}
            />
            <SelectField
              label="Loan period"
              value={issueForm.days}
              onChange={(value) => setIssueForm({ ...issueForm, days: value })}
              options={["7", "14", "21", "30"]}
            />
            <div className="nx-form-actions">
              <Button variant="secondary" onClick={() => setModal(null)}>
                Cancel
              </Button>
              <Button type="submit"><ArrowLeftRight size={16} /> Confirm issue</Button>
            </div>
          </form>
        </Modal>
      )}

      {/* BOOK DETAILS MODAL */}

      {modal === "bookDetails" && selectedBook && (
        <Modal
          title="Book information"
          subtitle="Full catalogue record"
          onClose={() => setModal(null)}
          wide
        >
          <div className="nx-book-detail-layout">
            <BookCover book={selectedBook} />
            <div className="nx-book-detail-info">
              <Badge color="purple">{selectedBook.category}</Badge>
              <h2>{selectedBook.title}</h2>
              <p>Written by {selectedBook.author}</p>
              <div className="nx-detail-grid">
                <div><span>Book ID</span><strong>{selectedBook.id}</strong></div>
                <div><span>ISBN</span><strong>{selectedBook.isbn}</strong></div>
                <div><span>Language</span><strong>{selectedBook.language}</strong></div>
                <div><span>Publisher</span><strong>{selectedBook.publisher}</strong></div>
                <div><span>Publication year</span><strong>{selectedBook.year}</strong></div>
                <div><span>Shelf location</span><strong>{selectedBook.shelf}</strong></div>
                <div><span>Total copies</span><strong>{selectedBook.totalCopies}</strong></div>
                <div><span>Available copies</span><strong>{selectedBook.availableCopies}</strong></div>
              </div>
              <p className="nx-book-description">{selectedBook.description}</p>
              <div className="nx-form-actions">
                <Button
                  variant="secondary"
                  onClick={() => {
                    const book = selectedBook;
                    setModal(null);
                    openEditBook(book);
                  }}
                >
                  <Edit3 size={16} /> Edit details
                </Button>
                <Button
                  onClick={() => {
                    setModal(null);
                    setActivePage("circulation");
                    setIssueForm({
                      bookId: selectedBook.id,
                      memberId: "",
                      days: "14",
                    });
                    setModal("issueBook");
                  }}
                  disabled={selectedBook.availableCopies < 1}
                >
                  <ArrowLeftRight size={16} /> Issue book
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* QR MODAL */}

      {modal === "qrBook" && selectedBook && (
        <Modal
          title="Book QR identity"
          subtitle="Scan this code to identify the book."
          onClose={() => setModal(null)}
        >
          <div className="nx-qr-modal">
            <div className="nx-qr-modal-code">
              <QRCodeSVG
                value={`${window.location.origin}/?book=${encodeURIComponent(selectedBook.id)}`}
                size={220}
                level="H"
                includeMargin
              />
            </div>
            <h3>{selectedBook.title}</h3>
            <p>{selectedBook.author}</p>
            <Badge color="purple">{selectedBook.id}</Badge>
            <Button onClick={() => window.print()}>
              <Printer size={16} /> Print QR code
            </Button>
          </div>
        </Modal>
      )}

      {/* TOAST */}

      <AnimatePresence>
        {toast && (
          <motion.div
            className="nx-toast"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
          >
            <CheckCircle2 size={18} />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* =========================================================
   COMPLETE NEXUS DESIGN SYSTEM
   ========================================================= */

const APP_CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  font-family: 'DM Sans', sans-serif;
  color: #24233a;
  background: #f5f5fa;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  --nx-purple: #7057e8;
  --nx-purple-dark: #5740c5;
  --nx-text: #24233a;
  --nx-muted: #85849a;
  --nx-border: #ecebf3;
  --nx-panel: #ffffff;
  --nx-bg: #f6f6fb;
  --nx-green: #179d78;
  --nx-orange: #e69a43;
  --nx-red: #e45b68;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

button, input, select, textarea { font: inherit; }
button { cursor: pointer; }
button:disabled { cursor: not-allowed; opacity: .5; }

.nexus-app {
  min-height: 100vh;
  display: flex;
  color: var(--nx-text);
  background: var(--nx-bg);
  font-size: 14px;
}

.nx-sidebar {
  width: 258px;
  flex: 0 0 258px;
  height: 100vh;
  position: sticky;
  top: 0;
  background: #201d38;
  color: white;
  display: flex;
  flex-direction: column;
  padding: 23px 15px 15px;
  transition: width .25s, flex-basis .25s;
  z-index: 30;
  overflow-y: auto;
}

.nx-sidebar-collapsed {
  width: 78px;
  flex-basis: 78px;
  padding-left: 12px;
  padding-right: 12px;
}

.nx-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 55px;
  padding: 0 8px;
  margin-bottom: 32px;
}

.nx-brand-symbol {
  width: 42px;
  height: 42px;
  border-radius: 13px;
  background: linear-gradient(135deg, #a58cff, #7057e8);
  display: grid;
  place-items: center;
  box-shadow: 0 7px 20px #7057e855;
  flex-shrink: 0;
}

.nx-brand-text { display: flex; flex-direction: column; gap: 2px; }
.nx-brand-text strong { font-family: Manrope; font-size: 21px; letter-spacing: 2px; }
.nx-brand-text span { font-size: 9px; letter-spacing: 2.2px; color: #aaa4c9; }

.nx-sidebar-label {
  color: #85809f;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.8px;
  padding: 0 11px;
  margin-bottom: 13px;
}

.nx-navigation { display: flex; flex-direction: column; gap: 23px; }
.nx-nav-group { display: flex; flex-direction: column; gap: 5px; }
.nx-nav-group-title {
  color: #807b9a;
  font-size: 9px;
  letter-spacing: 1.3px;
  font-weight: 800;
  padding: 0 11px 8px;
}

.nx-nav-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 13px;
  border: 0;
  background: transparent;
  color: #aaa7bf;
  border-radius: 10px;
  padding: 12px 11px;
  font-size: 12px;
  font-weight: 600;
  text-align: left;
  position: relative;
  transition: .2s;
  white-space: nowrap;
}

.nx-nav-item:hover { color: white; background: #ffffff0d; }
.nx-nav-active {
  color: white;
  background: linear-gradient(100deg, #7258e8, #6046cb);
  box-shadow: 0 6px 17px #6046cb45;
}
.nx-nav-item svg { flex-shrink: 0; }
.nx-nav-indicator {
  position: absolute;
  right: 10px;
  width: 5px;
  height: 5px;
  background: white;
  border-radius: 50%;
}
.nx-sidebar-collapsed .nx-nav-item { justify-content: center; padding: 13px 8px; }

.nx-sidebar-bottom { margin-top: auto; padding-top: 25px; }
.nx-help-card {
  border: 1px solid #ffffff16;
  border-radius: 13px;
  padding: 14px;
  background: #ffffff08;
}
.nx-help-icon {
  width: 31px;
  height: 31px;
  background: #ffffff13;
  border-radius: 9px;
  display: grid;
  place-items: center;
  margin-bottom: 12px;
}
.nx-help-card strong { font-size: 12px; }
.nx-help-card p { color: #a9a5bd; font-size: 10px; line-height: 1.6; }
.nx-help-card button {
  background: transparent;
  color: #b8aaff;
  border: 0;
  font-size: 10px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 5px;
}
.nx-version { color: #77728f; font-size: 9px; text-align: center; margin-top: 17px; }

.nx-main { flex: 1; min-width: 0; }
.nx-topbar {
  height: 76px;
  background: #fff;
  border-bottom: 1px solid var(--nx-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 34px;
  position: sticky;
  top: 0;
  z-index: 20;
}
.nx-topbar-left, .nx-topbar-right { display: flex; align-items: center; gap: 19px; }
.nx-breadcrumb { display: flex; align-items: center; gap: 10px; color: #aaa8b8; font-size: 12px; }
.nx-breadcrumb strong { color: #37354d; font-weight: 700; }
.nx-icon-button {
  border: 0;
  background: transparent;
  color: #77758b;
  width: 35px;
  height: 35px;
  border-radius: 9px;
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
}
.nx-icon-button:hover { background: #f1effb; color: var(--nx-purple); }
.nx-menu-toggle { background: #f5f3fb; }
.nx-top-search {
  width: 245px;
  height: 37px;
  background: #f7f7fa;
  border: 1px solid #efedf4;
  border-radius: 9px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
  color: #9996a8;
}
.nx-top-search input {
  width: 100%;
  min-width: 0;
  background: transparent;
  border: 0;
  outline: 0;
  font-size: 11px;
  color: var(--nx-text);
}
.nx-top-search kbd { font-size: 9px; white-space: nowrap; color: #aaa; }
.nx-profile { display: flex; align-items: center; gap: 9px; padding-left: 12px; border-left: 1px solid var(--nx-border); }
.nx-profile-avatar, .nx-avatar {
  display: grid;
  place-items: center;
  border-radius: 11px;
  background: #ece8ff;
  color: #6b52df;
  font-weight: 800;
}
.nx-profile-avatar { width: 36px; height: 36px; }
.nx-profile strong, .nx-profile span { display: block; }
.nx-profile strong { font-size: 11px; }
.nx-profile span { color: #aaa8b8; font-size: 9px; margin-top: 3px; }
.nx-profile > svg { color: #aaa; }

.nx-notification-wrap { position: relative; }
.nx-notification-button { position: relative; }
.nx-notification-button i {
  position: absolute;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ed6375;
  right: 6px;
  top: 6px;
  border: 1px solid white;
}
.nx-notification-popover {
  position: absolute;
  right: 0;
  top: 45px;
  width: 245px;
  background: white;
  border: 1px solid var(--nx-border);
  box-shadow: 0 12px 40px #24233a20;
  padding: 17px;
  border-radius: 12px;
  z-index: 50;
}
.nx-notification-popover strong { font-size: 13px; }
.nx-notification-popover p { font-size: 11px; color: var(--nx-muted); line-height: 1.6; }
.nx-notification-popover button { border: 0; background: #f1efff; color: var(--nx-purple); padding: 8px 10px; border-radius: 7px; font-size: 10px; font-weight: 700; }

.nx-main-scroll { padding: 29px 34px 15px; max-width: 1700px; margin: auto; }
.nx-page-content { display: flex; flex-direction: column; gap: 23px; }
.nx-section-heading { display: flex; justify-content: space-between; align-items: center; gap: 20px; }
.nx-eyebrow { font-size: 9px; letter-spacing: 1.7px; color: var(--nx-purple); font-weight: 800; margin-bottom: 8px; }
.nx-section-heading h1 { font-family: Manrope; font-size: 27px; letter-spacing: -.8px; margin: 0; font-weight: 800; }
.nx-section-heading p { margin: 7px 0 0; color: var(--nx-muted); font-size: 12px; }
.nx-heading-actions { display: flex; gap: 9px; }

.nx-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  padding: 10px 15px;
  border-radius: 9px;
  font-size: 11px;
  font-weight: 700;
  transition: .2s;
  white-space: nowrap;
}
.nx-button:hover { transform: translateY(-1px); }
.nx-button-primary { background: var(--nx-purple); color: white; box-shadow: 0 5px 12px #7057e82a; }
.nx-button-primary:hover { background: var(--nx-purple-dark); }
.nx-button-secondary { background: white; color: #55536b; border-color: var(--nx-border); }
.nx-button-secondary:hover { background: #f7f5ff; color: var(--nx-purple); border-color: #d9d1ff; }
.nx-button-light { background: white; color: #6048ca; }
.nx-button-danger { background: #fff0f1; color: #d74c5c; border-color: #f7d5d9; }
.nx-button-small { padding: 7px 10px; font-size: 10px; }
.nx-button-normal { min-height: 38px; }

.nx-welcome-banner {
  background: linear-gradient(110deg, #342b65 0%, #5742a7 55%, #8166e8 100%);
  border-radius: 17px;
  min-height: 205px;
  padding: 27px 34px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  position: relative;
  overflow: hidden;
}
.nx-welcome-content { position: relative; z-index: 2; max-width: 530px; }
.nx-welcome-label { display: flex; align-items: center; gap: 7px; font-size: 9px; letter-spacing: 1.7px; color: #d3caff; font-weight: 800; }
.nx-welcome-content h2 { font-family: Manrope; font-size: 27px; margin: 13px 0 8px; letter-spacing: -.7px; }
.nx-welcome-content p { color: #d1caed; font-size: 12px; line-height: 1.7; max-width: 440px; margin-bottom: 17px; }
.nx-welcome-art { width: 260px; height: 160px; position: relative; display: grid; place-items: center; color: #e5ddff; }
.nx-art-circle { position: absolute; border: 1px solid #ffffff22; border-radius: 50%; }
.nx-art-circle-one { width: 150px; height: 150px; }
.nx-art-circle-two { width: 220px; height: 220px; }
.nx-art-spark { position: absolute; top: 8px; right: 30px; color: #f6df91; }

.nx-stats-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
.nx-stats-three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.nx-stat-card { background: white; border: 1px solid var(--nx-border); border-radius: 13px; padding: 17px 18px; min-width: 0; }
.nx-stat-top { display: flex; align-items: center; justify-content: space-between; color: #77758b; font-size: 11px; font-weight: 600; }
.nx-stat-icon { width: 35px; height: 35px; border-radius: 10px; display: grid; place-items: center; }
.nx-stat-icon.purple { background: #f0edff; color: #795fe7; }
.nx-stat-icon.green { background: #e6f7f1; color: #159a75; }
.nx-stat-icon.blue { background: #e9f2ff; color: #4b83d4; }
.nx-stat-icon.orange { background: #fff2e6; color: #df8b3e; }
.nx-stat-value { font-family: Manrope; font-size: 29px; font-weight: 800; letter-spacing: -1px; margin: 12px 0 7px; }
.nx-stat-bottom { display: flex; justify-content: space-between; align-items: center; gap: 5px; }
.nx-stat-description { color: #aaa8b7; font-size: 10px; }
.nx-stat-trend { color: #169b77; font-size: 9px; display: flex; align-items: center; gap: 3px; font-weight: 700; }

.nx-dashboard-grid { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(260px, 1fr); gap: 15px; }
.nx-panel { background: white; border: 1px solid var(--nx-border); border-radius: 13px; padding: 20px; min-width: 0; }
.nx-panel-heading { display: flex; justify-content: space-between; align-items: center; gap: 15px; margin-bottom: 18px; }
.nx-panel-heading h3 { margin: 0; font-family: Manrope; font-size: 14px; font-weight: 800; }
.nx-panel-heading p { color: #aaa8b7; font-size: 10px; margin: 5px 0 0; }
.nx-muted-icon { color: #aaa8b7; }
.nx-text-button { border: 0; background: transparent; color: var(--nx-purple); font-size: 10px; font-weight: 700; display: flex; align-items: center; gap: 3px; }
.nx-text-button:hover { color: var(--nx-purple-dark); }

.nx-table-scroll { width: 100%; overflow-x: auto; }
.nx-table { border-collapse: collapse; width: 100%; min-width: 650px; text-align: left; }
.nx-table th { color: #aaa8b7; font-size: 9px; letter-spacing: .7px; font-weight: 800; padding: 11px 10px; border-bottom: 1px solid #f0eff5; white-space: nowrap; }
.nx-table td { padding: 12px 10px; border-bottom: 1px solid #f4f3f7; font-size: 10px; color: #68667b; vertical-align: middle; }
.nx-table tbody tr:last-child td { border-bottom: 0; }
.nx-table tbody tr:hover { background: #fcfbff; }
.nx-table td strong { color: #37354d; font-size: 10px; }
.nx-table-book { display: flex; align-items: center; gap: 10px; min-width: 160px; }
.nx-table-book > div:last-child { display: flex; flex-direction: column; gap: 4px; }
.nx-table-book small { font-size: 9px; color: #aaa8b7; }
.nx-mini-book { width: 31px; height: 38px; display: grid; place-items: center; color: #7057e8; background: #f0edff; border-radius: 5px; flex-shrink: 0; }
.nx-badge { display: inline-flex; align-items: center; border-radius: 20px; padding: 5px 8px; font-size: 9px; font-weight: 700; white-space: nowrap; }
.nx-badge-green { background: #e7f7f0; color: #168a68; }
.nx-badge-red { background: #fff0f1; color: #d64c5d; }
.nx-badge-blue { background: #edf3ff; color: #4b78c5; }
.nx-badge-purple { background: #f0edff; color: #7057d5; }
.nx-badge-orange { background: #fff4e8; color: #c88337; }
.nx-badge-neutral { background: #f2f1f6; color: #77758a; }
.nx-small-action { border: 0; background: #f0edff; color: #6d55d9; padding: 6px 9px; border-radius: 6px; font-size: 9px; font-weight: 700; }
.nx-small-action:hover { background: #e4defe; }
.nx-muted { color: #aaa8b7; font-size: 10px; }
.nx-row-actions { display: flex; align-items: center; gap: 3px; }
.nx-danger-icon:hover { color: #e45b68; background: #fff0f1; }

.nx-category-list { display: flex; flex-direction: column; gap: 19px; padding-top: 6px; }
.nx-category-meta { display: flex; justify-content: space-between; font-size: 10px; margin-bottom: 8px; color: #77758b; }
.nx-category-meta strong { color: #37354d; }
.nx-progress-track, .nx-report-track { height: 7px; background: #f0eff5; border-radius: 10px; overflow: hidden; }
.nx-progress-fill, .nx-report-fill { height: 100%; border-radius: 10px; transition: width .3s; }
.fill-0 { background: #8268e9; }
.fill-1 { background: #21a587; }
.fill-2 { background: #e7a052; }
.fill-3 { background: #548ad6; }

.nx-activity-panel { margin-top: 0; }
.nx-activity-list { display: flex; flex-direction: column; }
.nx-activity-row { display: flex; align-items: center; gap: 12px; padding: 11px 0; border-bottom: 1px solid #f1f0f5; }
.nx-activity-row:last-child { border-bottom: 0; }
.nx-activity-dot { width: 31px; height: 31px; border-radius: 10px; background: #f0edff; color: #7057e8; display: grid; place-items: center; flex-shrink: 0; }
.nx-activity-row > div:nth-child(2) { flex: 1; }
.nx-activity-row strong { font-size: 10px; color: #444258; }
.nx-activity-row p { font-size: 10px; color: #9997a9; margin: 4px 0 0; }
.nx-activity-row time { color: #aaa8b7; font-size: 9px; }

.nx-search-toolbar { display: flex; gap: 10px; align-items: center; }
.nx-search-box { display: flex; align-items: center; gap: 9px; background: white; border: 1px solid var(--nx-border); border-radius: 9px; padding: 0 12px; height: 42px; color: #aaa8b7; flex: 1; min-width: 0; }
.nx-search-box input { border: 0; outline: 0; background: transparent; width: 100%; min-width: 0; font-size: 11px; color: var(--nx-text); }
.nx-search-box button { border: 0; background: transparent; color: #999; display: grid; place-items: center; }
.nx-search-toolbar select { height: 42px; border: 1px solid var(--nx-border); background: white; color: #6d6a80; padding: 0 12px; border-radius: 9px; font-size: 10px; outline: none; max-width: 180px; }
.nx-search-compact { max-width: 250px; height: 35px; }
.nx-results-line { display: flex; justify-content: space-between; color: #aaa8b7; font-size: 10px; }
.nx-results-line strong { color: #55536b; }

.nx-book-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.nx-book-card { border: 1px solid var(--nx-border); background: white; border-radius: 13px; overflow: hidden; transition: .2s; min-width: 0; }
.nx-book-card:hover { transform: translateY(-3px); box-shadow: 0 12px 25px #2923440c; }
.nx-book-card-cover { background: #f3f1fa; padding: 16px; height: 190px; position: relative; display: grid; place-items: center; }
.nx-book-cover { width: 116px; height: 154px; border-radius: 5px 9px 9px 5px; color: white; padding: 12px; display: flex; flex-direction: column; justify-content: space-between; background: linear-gradient(145deg, var(--cover-color), #272342); box-shadow: 7px 8px 15px #201d382c, inset 4px 0 5px #ffffff20; position: relative; overflow: hidden; }
.nx-book-cover:after { content: ""; position: absolute; left: 6px; top: 0; height: 100%; width: 1px; background: #ffffff45; }
.nx-book-cover img { width: 100%; height: 100%; object-fit: cover; position: absolute; inset: 0; }
.nx-cover-top { display: flex; justify-content: space-between; align-items: center; font-size: 6px; letter-spacing: .8px; opacity: .8; }
.nx-cover-middle { display: flex; flex-direction: column; gap: 7px; }
.nx-cover-middle strong { font-family: Manrope; font-size: 25px; }
.nx-cover-middle span { font-size: 9px; font-weight: 800; line-height: 1.3; }
.nx-cover-bottom { font-size: 7px; opacity: .8; }
.nx-book-cover-small { width: 30px; height: 39px; padding: 3px; border-radius: 3px; }
.nx-book-cover-small .nx-cover-top { font-size: 3px; }
.nx-book-cover-small .nx-cover-top svg, .nx-book-cover-small .nx-cover-bottom { display: none; }
.nx-book-cover-small .nx-cover-middle { gap: 2px; }
.nx-book-cover-small .nx-cover-middle strong { font-size: 10px; }
.nx-book-cover-small .nx-cover-middle span { font-size: 4px; }
.nx-cover-qr { position: absolute; top: 10px; right: 10px; border: 0; background: white; color: #7057e8; width: 30px; height: 30px; border-radius: 8px; display: grid; place-items: center; }
.nx-book-card-body { padding: 13px; }
.nx-book-card-body h3 { font-family: Manrope; font-size: 12px; line-height: 1.5; margin: 9px 0 3px; min-height: 36px; }
.nx-book-author { font-size: 10px; color: #9997a9; margin: 0 0 13px; }
.nx-book-card-meta { display: flex; justify-content: space-between; color: #9997a9; font-size: 9px; gap: 4px; }
.nx-book-card-meta span { display: flex; align-items: center; gap: 4px; }
.nx-book-card-footer { border-top: 1px solid #f1f0f5; padding-top: 11px; margin-top: 12px; display: flex; justify-content: space-between; align-items: center; }

.nx-member-cell { display: flex; align-items: center; gap: 9px; }
.nx-avatar { width: 33px; height: 33px; flex-shrink: 0; }
.nx-member-cell > div:last-child { display: flex; flex-direction: column; gap: 4px; }
.nx-member-cell small { font-size: 9px; color: #aaa8b7; }
.nx-contact-cell { display: flex; flex-direction: column; gap: 5px; }
.nx-contact-cell span { display: flex; align-items: center; gap: 5px; font-size: 9px; }

.nx-qr-intro { display: flex; align-items: center; gap: 18px; padding: 24px; border-radius: 14px; background: linear-gradient(110deg, #31295d, #6b54d4); color: white; }
.nx-qr-intro-icon { width: 64px; height: 64px; background: #ffffff1b; border-radius: 14px; display: grid; place-items: center; }
.nx-qr-intro h2 { font-family: Manrope; font-size: 19px; margin: 0 0 6px; }
.nx-qr-intro p { color: #d2ccef; font-size: 11px; margin: 0; line-height: 1.6; }
.nx-qr-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 13px; }
.nx-qr-card { display: flex; align-items: center; gap: 14px; background: white; border: 1px solid var(--nx-border); padding: 14px; border-radius: 12px; min-width: 0; }
.nx-qr-code { background: white; border: 1px solid #eee; border-radius: 8px; padding: 5px; flex-shrink: 0; }
.nx-qr-code svg { width: 83px; height: 83px; }
.nx-qr-info { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.nx-qr-info strong { font-size: 10px; line-height: 1.4; }
.nx-qr-info span { font-size: 9px; color: #9997a9; }
.nx-qr-info small { font-size: 9px; color: #7057e8; }
.nx-qr-info button { align-self: flex-start; }

.nx-report-bars { display: flex; flex-direction: column; gap: 19px; padding: 7px 0; }
.nx-report-bar-row { display: grid; grid-template-columns: 105px 1fr 25px; gap: 10px; align-items: center; font-size: 10px; color: #77758b; }
.nx-report-bar-row strong { text-align: right; color: #48465d; }
.nx-report-track { height: 9px; }
.nx-inventory-summary { padding: 10px 0; }
.nx-inventory-number { display: flex; justify-content: space-between; margin-bottom: 14px; }
.nx-inventory-number strong { font-family: Manrope; font-size: 20px; }
.nx-inventory-number span { color: #9997a9; font-size: 10px; }
.nx-inventory-summary > p { font-size: 10px; color: #9997a9; margin-top: 12px; }

.nx-settings-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 15px; }
.nx-settings-wide { grid-column: 1 / -1; }
.nx-setting-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; }
.nx-setting-row strong { font-size: 11px; }
.nx-setting-row p { color: #9997a9; font-size: 10px; margin: 5px 0 0; }
.nx-switch { width: 42px; height: 24px; border: 0; border-radius: 20px; background: #d9d7e1; padding: 3px; transition: .2s; }
.nx-switch span { display: block; width: 18px; height: 18px; border-radius: 50%; background: white; transition: .2s; }
.nx-switch-on { background: var(--nx-purple); }
.nx-switch-on span { transform: translateX(18px); }
.nx-setting-actions { display: flex; flex-wrap: wrap; gap: 9px; }
.nx-upload-label { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 15px; border-radius: 9px; background: #f0edff; color: #7057e8; font-size: 11px; font-weight: 700; cursor: pointer; }
.nx-info-grid, .nx-detail-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 17px; }
.nx-info-grid > div, .nx-detail-grid > div { display: flex; flex-direction: column; gap: 5px; }
.nx-info-grid span, .nx-detail-grid span { font-size: 9px; color: #aaa8b7; }
.nx-info-grid strong, .nx-detail-grid strong { font-size: 11px; overflow-wrap: anywhere; }
.nx-danger-panel { border-color: #f5dadd; }
.nx-danger-panel .nx-panel-heading > svg { color: #e45b68; }

.nx-empty { min-height: 190px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 25px; }
.nx-empty-icon { width: 50px; height: 50px; display: grid; place-items: center; border-radius: 15px; background: #f0edff; color: #7057e8; margin-bottom: 12px; }
.nx-empty h3 { margin: 0; font-family: Manrope; font-size: 13px; }
.nx-empty p { color: #9997a9; font-size: 10px; max-width: 270px; line-height: 1.6; }

.nx-modal-overlay { position: fixed; inset: 0; background: #17142b8a; backdrop-filter: blur(4px); display: flex; justify-content: center; align-items: center; padding: 20px; z-index: 100; overflow-y: auto; }
.nx-modal { width: min(100%, 490px); max-height: 90vh; overflow-y: auto; background: white; border-radius: 16px; box-shadow: 0 20px 70px #100c2c40; }
.nx-modal-wide { width: min(100%, 760px); }
.nx-modal-header { display: flex; justify-content: space-between; align-items: flex-start; padding: 20px 23px; border-bottom: 1px solid #f0eff5; }
.nx-modal-header h2 { font-family: Manrope; font-size: 17px; margin: 0; }
.nx-modal-header p { color: #9997a9; font-size: 10px; margin: 5px 0 0; }
.nx-modal-body { padding: 22px; }
.nx-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.nx-form-stack { display: flex; flex-direction: column; gap: 14px; }
.nx-field { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
.nx-field > span { color: #69677d; font-size: 10px; font-weight: 700; }
.nx-field input, .nx-field select, .nx-field textarea { width: 100%; border: 1px solid #e9e7f0; border-radius: 8px; padding: 11px; font-size: 11px; color: #38364d; outline: 0; background: white; }
.nx-field input:focus, .nx-field select:focus, .nx-field textarea:focus { border-color: #9a88ef; box-shadow: 0 0 0 3px #7057e811; }
.nx-field-full { grid-column: 1 / -1; }
.nx-form-actions { display: flex; justify-content: flex-end; gap: 9px; margin-top: 7px; }
.nx-form-hint { color: #9997a9; font-size: 9px; margin-top: -9px; }
.nx-book-detail-layout { display: grid; grid-template-columns: 150px 1fr; gap: 25px; }
.nx-book-detail-layout > .nx-book-cover { width: 145px; height: 200px; }
.nx-book-detail-info h2 { font-family: Manrope; font-size: 19px; margin: 10px 0 5px; }
.nx-book-detail-info > p { color: #9997a9; font-size: 11px; }
.nx-detail-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); margin: 19px 0; }
.nx-book-description { line-height: 1.7; }
.nx-qr-modal { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; }
.nx-qr-modal-code { padding: 14px; border: 1px solid #eee; border-radius: 12px; }
.nx-qr-modal h3 { font-family: Manrope; font-size: 15px; margin: 4px 0 0; }
.nx-qr-modal p { color: #9997a9; font-size: 11px; margin: 0 0 5px; }

.nx-toast { position: fixed; right: 25px; bottom: 25px; background: #24213e; color: white; padding: 13px 18px; border-radius: 10px; box-shadow: 0 10px 30px #17142b30; display: flex; align-items: center; gap: 9px; z-index: 200; font-size: 11px; }
.nx-toast svg { color: #70d6ad; }
.nx-footer { display: flex; justify-content: space-between; padding: 25px 2px 5px; color: #aaa8b7; font-size: 9px; }
.nx-online-dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; background: #20b68a; margin-right: 5px; }
.nx-mobile-close, .nx-mobile-overlay { display: none; }

.nexus-dark {
  --nx-bg: #171626;
  --nx-panel: #242238;
  --nx-text: #f2efff;
  --nx-muted: #aaa5c0;
  --nx-border: #38354e;
  background: var(--nx-bg);
  color: var(--nx-text);
}
.nexus-dark .nx-topbar,
.nexus-dark .nx-panel,
.nexus-dark .nx-stat-card,
.nexus-dark .nx-book-card,
.nexus-dark .nx-qr-card,
.nexus-dark .nx-search-box,
.nexus-dark .nx-search-toolbar select { background: #242238; border-color: #38354e; color: #eeeaff; }
.nexus-dark .nx-section-heading h1,
.nexus-dark .nx-panel-heading h3,
.nexus-dark .nx-stat-value,
.nexus-dark .nx-book-card-body h3,
.nexus-dark .nx-table td strong,
.nexus-dark .nx-category-meta strong { color: #eeeaff; }
.nexus-dark .nx-breadcrumb strong { color: #eeeaff; }
.nexus-dark .nx-table td { border-color: #38354e; color: #c1bdd4; }
.nexus-dark .nx-table th { border-color: #38354e; }
.nexus-dark .nx-table tbody tr:hover { background: #302c47; }
.nexus-dark .nx-search-box input,
.nexus-dark .nx-top-search input { color: #eeeaff; }
.nexus-dark .nx-top-search { background: #302c47; border-color: #38354e; }
.nexus-dark .nx-book-card-cover { background: #302c47; }
.nexus-dark .nx-stat-description,
.nexus-dark .nx-panel-heading p { color: #aaa5c0; }
.nexus-dark .nx-icon-button { color: #c1bdd4; }
.nexus-dark .nx-button-secondary { background: #302c47; border-color: #46415e; color: #eeeaff; }
.nexus-dark .nx-modal { background: #242238; color: #eeeaff; }
.nexus-dark .nx-modal-header { border-color: #38354e; }
.nexus-dark .nx-field input,
.nexus-dark .nx-field select,
.nexus-dark .nx-field textarea { background: #302c47; border-color: #46415e; color: #eeeaff; }

@media (max-width: 1200px) {
  .nx-book-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .nx-qr-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .nx-topbar { padding: 0 22px; }
  .nx-main-scroll { padding-left: 22px; padding-right: 22px; }
}
@media (max-width: 950px) {
  .nx-sidebar { width: 225px; flex-basis: 225px; }
  .nx-sidebar-collapsed { width: 72px; flex-basis: 72px; }
  .nx-stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .nx-dashboard-grid { grid-template-columns: 1fr; }
  .nx-top-search { width: 180px; }
  .nx-profile > div:nth-child(2), .nx-profile > svg { display: none; }
}
@media (max-width: 700px) {
  .nx-sidebar { position: fixed; left: 0; top: 0; bottom: 0; height: 100dvh; transform: translateX(-100%); width: 260px; transition: transform .25s; }
  .nx-sidebar-mobile-open { transform: translateX(0); }
  .nx-mobile-overlay { display: block; position: fixed; inset: 0; background: #17142b80; z-index: 25; }
  .nx-mobile-close { display: grid; place-items: center; margin-left: auto; border: 0; background: transparent; color: white; }
  .nx-topbar { height: 64px; padding: 0 13px; }
  .nx-topbar-left, .nx-topbar-right { gap: 8px; }
  .nx-top-search { display: none; }
  .nx-profile { padding-left: 6px; }
  .nx-main-scroll { padding: 22px 13px; }
  .nx-section-heading { align-items: flex-start; flex-direction: column; }
  .nx-section-heading h1 { font-size: 23px; }
  .nx-heading-actions { width: 100%; }
  .nx-welcome-banner { padding: 23px; }
  .nx-welcome-art { width: 100px; opacity: .45; }
  .nx-welcome-art > svg:not(.nx-art-spark) { width: 65px; }
  .nx-welcome-content h2 { font-size: 22px; }
  .nx-stats-grid, .nx-stats-three { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
  .nx-stat-card { padding: 13px; }
  .nx-stat-value { font-size: 24px; }
  .nx-search-toolbar { flex-wrap: wrap; }
  .nx-search-toolbar .nx-search-box { flex-basis: 100%; }
  .nx-search-toolbar select { flex: 1; max-width: none; }
  .nx-book-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .nx-book-card-cover { height: 155px; }
  .nx-book-cover { width: 95px; height: 128px; }
  .nx-qr-grid { grid-template-columns: 1fr; }
  .nx-settings-grid { grid-template-columns: 1fr; }
  .nx-settings-wide { grid-column: auto; }
  .nx-info-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .nx-qr-intro { align-items: flex-start; padding: 17px; }
  .nx-qr-intro-icon { width: 46px; height: 46px; flex-shrink: 0; }
  .nx-qr-intro h2 { font-size: 15px; }
  .nx-footer { gap: 10px; flex-wrap: wrap; }
}
@media (max-width: 430px) {
  .nx-stats-grid, .nx-stats-three { grid-template-columns: 1fr 1fr; }
  .nx-stat-top { font-size: 9px; }
  .nx-stat-icon { width: 29px; height: 29px; }
  .nx-book-grid { grid-template-columns: 1fr 1fr; }
  .nx-book-card-body { padding: 10px; }
  .nx-book-card-body h3 { font-size: 10px; }
  .nx-book-card-meta { flex-direction: column; }
  .nx-form-grid { grid-template-columns: 1fr; }
  .nx-field-full { grid-column: auto; }
  .nx-book-detail-layout { grid-template-columns: 1fr; }
  .nx-book-detail-layout > .nx-book-cover { margin: auto; }
  .nx-detail-grid { grid-template-columns: 1fr 1fr; }
  .nx-activity-row time { display: none; }
}
@media print {
  .nx-sidebar, .nx-topbar, .nx-footer, .nx-section-heading button,
  .nx-cover-qr, .nx-modal-overlay, .nx-toast { display: none !important; }
  .nx-main-scroll { padding: 0; }
  .nx-qr-grid { grid-template-columns: repeat(3, 1fr); }
  .nx-qr-card { break-inside: avoid; }
  body { background: white; }
}
`;
