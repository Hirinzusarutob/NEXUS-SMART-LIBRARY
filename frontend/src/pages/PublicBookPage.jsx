
import React, { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  BookMarked,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Hash,
  Languages,
  Library,
  User,
  Tag,
  QrCode,
} from "lucide-react";

import allBooks from "../data/nexusBooks.js";
import BookQR from "../components/BookQR.jsx";

export default function PublicBookPage() {
  const { id } = useParams();

  const book = useMemo(
    () => allBooks.find(
      (item) => String(item.id) === String(id)
    ),
    [id]
  );

  if (!book) {
    return (
      <main style={styles.notFound}>
        <BookOpen size={65} />
        <h1>Book Not Found</h1>
        <p>
          This book ID does not exist in the NEXUS Smart Library catalogue.
        </p>
        <Link to="/" style={styles.backButton}>
          <ArrowLeft size={17} /> Back to Library
        </Link>
      </main>
    );
  }

  const available =
    book.available === true ||
    book.status === "Available" ||
    book.availability === "Available";

  const cover =
    book.cover ||
    book.coverImage ||
    book.image ||
    "";

  const details = [
    {
      icon: Hash,
      label: "Book ID",
      value: book.id,
    },
    {
      icon: User,
      label: "Author",
      value: book.author || "Not specified",
    },
    {
      icon: Languages,
      label: "Language",
      value: book.language || "English",
    },
    {
      icon: Library,
      label: "Category",
      value: book.category || book.genre || "General",
    },
    {
      icon: Tag,
      label: "ISBN",
      value: book.isbn || "Not available",
    },
    {
      icon: CalendarDays,
      label: "Published",
      value: book.year || book.publishedYear || "Not specified",
    },
  ];

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand}>
          <div style={styles.logo}>
            <Library size={24} />
          </div>
          <div>
            <h2>NEXUS</h2>
            <span>SMART LIBRARY SYSTEM</span>
          </div>
        </div>

        <Link to="/" style={styles.backButton}>
          <ArrowLeft size={17} />
          Library Home
        </Link>
      </header>

      <section style={styles.hero}>
        <div style={styles.heroText}>
          <span style={styles.eyebrow}>
            <QrCode size={15} /> DIGITAL BOOK IDENTITY
          </span>

          <h1>{book.title}</h1>

          <p>
            Explore book information through the NEXUS Smart Library
            digital catalogue.
          </p>

          <div style={styles.status}>
            {available ? (
              <>
                <CheckCircle2 size={18} />
                Available for borrowing
              </>
            ) : (
              <>
                <XCircle size={18} />
                Currently unavailable
              </>
            )}
          </div>
        </div>

        <div style={styles.coverContainer}>
          {cover ? (
            <img
              src={cover}
              alt={book.title}
              style={styles.cover}
            />
          ) : (
            <div style={styles.coverPlaceholder}>
              <BookOpen size={75} />
              <span>NEXUS BOOK</span>
            </div>
          )}
        </div>
      </section>

      <section style={styles.content}>
        <div style={styles.infoPanel}>
          <h2>Book Information</h2>

          <div style={styles.detailGrid}>
            {details.map((detail) => {
              const Icon = detail.icon;

              return (
                <div key={detail.label} style={styles.detail}>
                  <div style={styles.detailIcon}>
                    <Icon size={19} />
                  </div>

                  <div>
                    <span style={styles.detailLabel}>
                      {detail.label}
                    </span>
                    <strong>{detail.value}</strong>
                  </div>
                </div>
              );
            })}
          </div>

          {book.description && (
            <div style={styles.description}>
              <h3>About This Book</h3>
              <p>{book.description}</p>
            </div>
          )}
        </div>

        <aside style={styles.qrPanel}>
          <h2>Unique Book QR</h2>
          <p>
            Scan this code to access this book's digital information.
          </p>

          <BookQR book={book} size={170} />

          <div style={styles.qrNotice}>
            <QrCode size={17} />
            Unique QR identity assigned to this book
          </div>
        </aside>
      </section>

      <footer style={styles.footer}>
        <BookMarked size={17} />
        NEXUS Smart Library · Digital Catalogue
      </footer>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#080d1b",
    color: "#f8fafc",
    fontFamily: "Inter, Arial, sans-serif",
    padding: "0 5%",
  },
  header: {
    minHeight: 85,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #253047",
    gap: 15,
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  logo: {
    width: 45,
    height: 45,
    borderRadius: 13,
    background: "#172554",
    color: "#60a5fa",
    display: "grid",
    placeItems: "center",
  },
  eyebrow: {
    color: "#60a5fa",
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: 2,
  },
  hero: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 40,
    padding: "65px 0",
    flexWrap: "wrap",
  },
  heroText: {
    flex: "1 1 350px",
  },
  coverContainer: {
    flex: "0 1 240px",
    display: "flex",
    justifyContent: "center",
  },
  cover: {
    width: 220,
    height: 300,
    objectFit: "cover",
    borderRadius: 18,
    boxShadow: "0 25px 65px rgba(0,0,0,.5)",
  },
  coverPlaceholder: {
    width: 220,
    height: 300,
    background: "#172554",
    borderRadius: 18,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
    color: "#93c5fd",
  },
  status: {
    display: "inline-flex",
    alignItems: "center",
    gap: 9,
    background: "#14243a",
    color: "#86efac",
    padding: "12px 16px",
    borderRadius: 10,
    marginTop: 15,
  },
  content: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) minmax(280px, 360px)",
    gap: 25,
    alignItems: "start",
    paddingBottom: 50,
  },
  infoPanel: {
    background: "#111a2d",
    border: "1px solid #27354d",
    borderRadius: 18,
    padding: 25,
  },
  detailGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: 20,
    marginTop: 25,
  },
  detail: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  detailIcon: {
    width: 40,
    height: 40,
    background: "#1e293b",
    color: "#60a5fa",
    borderRadius: 10,
    display: "grid",
    placeItems: "center",
  },
  detailLabel: {
    display: "block",
    fontSize: 12,
    color: "#94a3b8",
    marginBottom: 5,
  },
  description: {
    marginTop: 35,
    lineHeight: 1.8,
    color: "#cbd5e1",
  },
  qrPanel: {
    background: "#111a2d",
    border: "1px solid #27354d",
    borderRadius: 18,
    padding: 22,
    textAlign: "center",
  },
  qrNotice: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    color: "#93c5fd",
    fontSize: 12,
    marginTop: 20,
  },
  footer: {
    borderTop: "1px solid #253047",
    padding: "25px 0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    color: "#94a3b8",
  },
  notFound: {
    minHeight: "100vh",
    background: "#080d1b",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: 25,
  },
  backButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    color: "#93c5fd",
    textDecoration: "none",
    padding: "10px 14px",
    border: "1px solid #334155",
    borderRadius: 10,
  },
};
