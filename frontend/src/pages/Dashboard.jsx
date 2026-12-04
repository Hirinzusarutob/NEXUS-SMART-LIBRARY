
import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Users,
  BookCheck,
  BookX,
  Clock3,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  ArrowRight,
  Activity,
  CalendarDays,
  RotateCcw,
  UserPlus,
  Plus,
  Pencil,
  Trash2,
  IndianRupee,
  LibraryBig,
  CheckCircle2,
  ChartNoAxesCombined,
} from "lucide-react";

/* -------------------------------------------------------
   NEXUS SMART LIBRARY — DASHBOARD
   Displays catalogue statistics, circulation activity,
   administrative audit logs and collection analytics.
------------------------------------------------------- */

const formatNumber = (value) =>
  new Intl.NumberFormat("en-IN").format(Number(value) || 0);

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const parseDate = (value) => {
  if (!value) return null;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const dateOnly = (value) => {
  const date = parseDate(value);

  if (!date) return null;

  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
};

const formatDate = (value) => {
  const date = parseDate(value);

  if (!date) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getDaysRemaining = (dueDate) => {
  const due = dateOnly(dueDate);


  if (!due || !today) return null;

  return Math.ceil((due.getTime() - today.getTime()) / 86400000);
};

const getTransactionStatus = (transaction) => {
  if (transaction.returnDate) {
    return "Returned";
  }

  const daysRemaining = getDaysRemaining(transaction.dueDate);

  if (daysRemaining === null) {
    return "Active";
  }

  if (daysRemaining < 0) {
    return "Overdue";
  }

  if (daysRemaining <= 3) {
    return "Due Soon";
  }

  return "Active";
};

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase() || "NX";

const getAuditIcon = (action = "") => {
  const value = action.toLowerCase();

  if (value.includes("add") || value.includes("creat")) {
    return Plus;
  }

  if (value.includes("edit") || value.includes("updat")) {
    return Pencil;
  }

  if (value.includes("delet") || value.includes("remov")) {
    return Trash2;
  }

  if (value.includes("issue")) {
    return BookCheck;
  }

  if (value.includes("return")) {
    return RotateCcw;
  }

  if (value.includes("member")) {
    return UserPlus;
  }

  return Activity;
};

const getAuditColor = (action = "") => {
  const value = action.toLowerCase();

  if (value.includes("delet") || value.includes("remov")) {
    return "danger";
  }

  if (value.includes("return")) {
    return "success";
  }

  if (value.includes("issue")) {
    return "warning";
  }

  if (value.includes("add") || value.includes("creat")) {
    return "info";
  }

  return "neutral";
};

const getBookTitle = (transaction, books) => {
  if (transaction.bookTitle) {
    return transaction.bookTitle;
  }

  const book = books.find(
    (item) => String(item.id) === String(transaction.bookId)
  );

  return book?.title || "Unknown book";
};

const getMemberName = (transaction, members) => {
  if (transaction.memberName) {
    return transaction.memberName;
  }

  const member = members.find(
    (item) => String(item.id) === String(transaction.memberId)
  );

  return member?.name || "Unknown member";
};

/* -------------------------------------------------------
   STAT CARD
------------------------------------------------------- */

function DashboardStat({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "blue",
  delay = 0,
  onClick,
}) {
  return (
    <motion.button
      type="button"
      className={`nexus-stat-card nexus-stat-${color}`}
      onClick={onClick}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      whileHover={{ y: -4 }}
    >
      <div className="nexus-stat-top">
        <div className="nexus-stat-icon">
          <Icon size={21} />
        </div>

        <ArrowUpRight size={17} className="nexus-stat-arrow" />
      </div>

      <div className="nexus-stat-value">
        {formatNumber(value)}
      </div>

      <div className="nexus-stat-title">
        {title}
      </div>

      <div className="nexus-stat-subtitle">
        {subtitle}
      </div>
    </motion.button>
  );
}

/* -------------------------------------------------------
   STATUS BADGE
------------------------------------------------------- */

function LoanStatus({ status }) {
  const className = status
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <span className={`nexus-loan-status status-${className}`}>
      <span className="nexus-status-dot" />
      {status}
    </span>
  );
}

/* -------------------------------------------------------
   EMPTY STATE
------------------------------------------------------- */

function EmptyState({ icon: Icon = Activity, message }) {
  return (
    <div className="nexus-dashboard-empty">
      <div className="nexus-empty-icon">
        <Icon size={23} />
      </div>

      <p>{message}</p>
    </div>
  );
}

/* -------------------------------------------------------
   MAIN DASHBOARD
------------------------------------------------------- */

export default function NexusDashboard({
  books = [],
  members = [],
  loans = [],
  activity = [],
  onNavigate = () => {},
}) {
  const safeBooks = Array.isArray(books) ? books : [];
  const safeMembers = Array.isArray(members) ? members : [];
  const safeLoans = Array.isArray(loans) ? loans : [];
  const safeActivity = Array.isArray(activity) ? activity : [];

  const today = dateOnly(new Date());

  /* -----------------------------------------------
     BOOK AND CIRCULATION STATISTICS
  ------------------------------------------------ */

  const stats = useMemo(() => {
    const totalBooks = safeBooks.length;

    const availableBooks = safeBooks.filter(
      (book) => book.status === "Available"
    ).length;

    const issuedBooks = safeBooks.filter(
      (book) => book.status === "Issued"
    ).length;

    const activeLoans = safeLoans.filter(
      (loan) => !loan.returnDate
    );

    const overdueLoans = activeLoans.filter(
      (loan) => getTransactionStatus(loan) === "Overdue"
    );

    const dueSoonLoans = activeLoans.filter(
      (loan) => getTransactionStatus(loan) === "Due Soon"
    );

    const returnedLoans = safeLoans.filter(
      (loan) => Boolean(loan.returnDate)
    );

    const utilization =
      totalBooks > 0
        ? Math.round((issuedBooks / totalBooks) * 100)
        : 0;

    const totalFines = safeLoans.reduce((total, loan) => {
      if (loan.returnDate) {
        return total + (Number(loan.fine) || 0);
      }

      const daysRemaining = getDaysRemaining(loan.dueDate);

      if (daysRemaining !== null && daysRemaining < 0) {
        return total + Math.abs(daysRemaining) * 2;
      }

      return total;
    }, 0);

    return {
      totalBooks,
      availableBooks,
      issuedBooks,
      totalMembers: safeMembers.length,
      activeLoans: activeLoans.length,
      overdueLoans: overdueLoans.length,
      dueSoonLoans: dueSoonLoans.length,
      returnedLoans: returnedLoans.length,
      utilization,
      totalFines,
    };
  }, [safeBooks, safeMembers, safeLoans]);

  /* -----------------------------------------------
     POPULAR COLLECTION CATEGORIES
  ------------------------------------------------ */

  const popularCategories = useMemo(() => {
    const counts = {};

    safeBooks.forEach((book) => {
      const category = book.category || "Uncategorized";
      counts[category] = (counts[category] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([name, count]) => ({
        name,
        count,
        percentage:
          safeBooks.length > 0
            ? Math.round((count / safeBooks.length) * 100)
            : 0,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [safeBooks]);

  /* -----------------------------------------------
     RECENT CIRCULATION ACTIVITY
     Uses loans, NOT administrative activity logs.
  ------------------------------------------------ */

  const recentLoans = useMemo(() => {
    return [...safeLoans]
      .sort((a, b) => {
        const dateA = parseDate(
          a.returnDate || a.issueDate || a.createdAt
        );

        const dateB = parseDate(
          b.returnDate || b.issueDate || b.createdAt
        );

        return (dateB?.getTime() || 0) - (dateA?.getTime() || 0);
      })
      .slice(0, 6);
  }, [safeLoans]);

  /* -----------------------------------------------
     ADMINISTRATIVE AUDIT LOG
     Uses action, description and timestamp.
  ------------------------------------------------ */

  const recentAuditLogs = useMemo(() => {
    return [...safeActivity]
      .sort((a, b) => {
        const dateA = parseDate(a.timestamp);
        const dateB = parseDate(b.timestamp);

        return (dateB?.getTime() || 0) - (dateA?.getTime() || 0);
      })
      .slice(0, 6);
  }, [safeActivity]);

  /* -----------------------------------------------
     COLLECTION HEALTH
  ------------------------------------------------ */

  const collectionHealth = [
    {
      label: "Available",
      value: stats.availableBooks,
      color: "available",
    },
    {
      label: "Currently issued",
      value: stats.issuedBooks,
      color: "issued",
    },
  ];

  /* -----------------------------------------------
     GREETING
  ------------------------------------------------ */

  const greeting = (() => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";

    return "Good evening";
  })();

  const formattedToday = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  /* -----------------------------------------------
     RENDER
  ------------------------------------------------ */

  return (
    <div className="nexus-dashboard">

      {/* DASHBOARD HEADER */}

      <motion.div
        className="nexus-dashboard-header"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <div className="nexus-dashboard-eyebrow">
            <span className="nexus-live-indicator" />
            NEXUS CONTROL CENTER
          </div>

          <h1>
            {greeting}, <span>Administrator.</span>
          </h1>

          <p>
            Your library overview, circulation insights and
            administrative activity in one place.
          </p>
        </div>

        <div className="nexus-dashboard-date">
          <CalendarDays size={17} />

          <span>{formattedToday}</span>
        </div>
      </motion.div>

      {/* STATISTICS */}

      <section className="nexus-dashboard-section">
        <div className="nexus-section-heading">
          <div>
            <span className="nexus-section-kicker">
              LIVE OVERVIEW
            </span>

            <h2>Library at a glance</h2>
          </div>

          <span className="nexus-section-note">
            Based on current application records
          </span>
        </div>

        <div className="nexus-stats-grid">
          <DashboardStat
            title="Total Books"
            value={stats.totalBooks}
            subtitle="Books in catalogue"
            icon={BookOpen}
            color="blue"
            delay={0.05}
            onClick={() => onNavigate("Books")}
          />

          <DashboardStat
            title="Available Books"
            value={stats.availableBooks}
            subtitle="Ready to borrow"
            icon={BookCheck}
            color="green"
            delay={0.1}
            onClick={() => onNavigate("Books")}
          />

          <DashboardStat
            title="Issued Books"
            value={stats.issuedBooks}
            subtitle="Currently borrowed"
            icon={BookX}
            color="purple"
            delay={0.15}
            onClick={() => onNavigate("Circulation")}
          />

          <DashboardStat
            title="Total Members"
            value={stats.totalMembers}
            subtitle="Registered readers"
            icon={Users}
            color="orange"
            delay={0.2}
            onClick={() => onNavigate("Members")}
          />

          <DashboardStat
            title="Active Loans"
            value={stats.activeLoans}
            subtitle="Open transactions"
            icon={LibraryBig}
            color="cyan"
            delay={0.25}
            onClick={() => onNavigate("Circulation")}
          />

          <DashboardStat
            title="Overdue Loans"
            value={stats.overdueLoans}
            subtitle="Past their due date"
            icon={AlertTriangle}
            color="red"
            delay={0.3}
            onClick={() => onNavigate("Circulation")}
          />
        </div>
      </section>

      {/* SECONDARY METRICS */}

      <section className="nexus-secondary-metrics">
        <div className="nexus-secondary-card">
          <div className="nexus-secondary-icon success">
            <CheckCircle2 size={19} />
          </div>

          <div>
            <span>Returned Loans</span>
            <strong>{formatNumber(stats.returnedLoans)}</strong>
          </div>
        </div>

        <div className="nexus-secondary-card">
          <div className="nexus-secondary-icon warning">
            <Clock3 size={19} />
          </div>

          <div>
            <span>Due Within 3 Days</span>
            <strong>{formatNumber(stats.dueSoonLoans)}</strong>
          </div>
        </div>

        <div className="nexus-secondary-card">
          <div className="nexus-secondary-icon purple">
            <TrendingUp size={19} />
          </div>

          <div>
            <span>Collection Utilization</span>
            <strong>{stats.utilization}%</strong>
          </div>
        </div>

        <div className="nexus-secondary-card">
          <div className="nexus-secondary-icon danger">
            <IndianRupee size={19} />
          </div>

          <div>
            <span>Recorded / Estimated Fines</span>
            <strong>{formatCurrency(stats.totalFines)}</strong>
          </div>
        </div>
      </section>

      {/* ANALYTICS GRID */}

      <section className="nexus-dashboard-analytics">

        {/* COLLECTION HEALTH */}

        <motion.div
          className="nexus-dashboard-panel nexus-collection-panel"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <div className="nexus-panel-header">
            <div>
              <span className="nexus-section-kicker">
                CATALOGUE STATUS
              </span>

              <h3>Collection health</h3>
            </div>

            <div className="nexus-panel-icon">
              <ChartNoAxesCombined size={19} />
            </div>
          </div>

          <div className="nexus-utilization">
            <div
              className="nexus-utilization-ring"
              style={{
                "--utilization": `${stats.utilization}%`,
              }}
            >
              <div className="nexus-utilization-inner">
                <strong>{stats.utilization}%</strong>
                <span>Issued</span>
              </div>
            </div>

            <div className="nexus-utilization-description">
              <strong>
                {formatNumber(stats.issuedBooks)} of{" "}
                {formatNumber(stats.totalBooks)}
              </strong>

              <span>
                catalogue books are currently issued.
              </span>
            </div>
          </div>

          <div className="nexus-collection-legend">
            {collectionHealth.map((item) => (
              <div
                className="nexus-legend-row"
                key={item.label}
              >
                <div className="nexus-legend-label">
                  <span
                    className={`nexus-legend-dot ${item.color}`}
                  />

                  <span>{item.label}</span>
                </div>

                <strong>{formatNumber(item.value)}</strong>
              </div>
            ))}
          </div>

          <div className="nexus-collection-progress">
            <div className="nexus-progress-track">
              <div
                className="nexus-progress-available"
                style={{
                  width: `${stats.totalBooks > 0
                    ? (stats.availableBooks / stats.totalBooks) * 100
                    : 0}%`,
                }}
              />

              <div
                className="nexus-progress-issued"
                style={{
                  width: `${stats.totalBooks > 0
                    ? (stats.issuedBooks / stats.totalBooks) * 100
                    : 0}%`,
                }}
              />
            </div>
          </div>

          <button
            type="button"
            className="nexus-panel-link"
            onClick={() => onNavigate("Books")}
          >
            Explore catalogue
            <ArrowRight size={16} />
          </button>
        </motion.div>

        {/* CATEGORY DISTRIBUTION */}

        <motion.div
          className="nexus-dashboard-panel nexus-category-panel"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="nexus-panel-header">
            <div>
              <span className="nexus-section-kicker">
                COLLECTION INSIGHTS
              </span>

              <h3>Popular categories</h3>
            </div>

            <div className="nexus-panel-icon">
              <BookOpen size={19} />
            </div>
          </div>

          {popularCategories.length > 0 ? (
            <div className="nexus-category-list">
              {popularCategories.map((category, index) => (
                <div
                  className="nexus-category-item"
                  key={category.name}
                >
                  <div className="nexus-category-info">
                    <span className="nexus-category-rank">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="nexus-category-name">
                      {category.name}
                    </span>

                    <strong>{category.count}</strong>
                  </div>

                  <div className="nexus-category-track">
                    <motion.div
                      className="nexus-category-fill"
                      initial={{ width: 0 }}
                      animate={{
                        width: `${category.percentage}%`,
                      }}
                      transition={{
                        duration: 0.65,
                        delay: 0.35 + index * 0.06,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={BookOpen}
              message="Add books to see category analytics."
            />
          )}

          <button
            type="button"
            className="nexus-panel-link"
            onClick={() => onNavigate("Books")}
          >
            View all books
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </section>

      {/* RECENT CIRCULATION */}

      <section className="nexus-dashboard-panel nexus-recent-panel">
        <div className="nexus-panel-header">
          <div>
            <span className="nexus-section-kicker">
              BORROWING RECORDS
            </span>

            <h3>Recent circulation activity</h3>

            <p className="nexus-panel-description">
              The latest book issue and return transactions.
            </p>
          </div>

          <button
            type="button"
            className="nexus-panel-link"
            onClick={() => onNavigate("Circulation")}
          >
            View circulation
            <ArrowRight size={16} />
          </button>
        </div>

        {recentLoans.length > 0 ? (
          <div className="nexus-table-wrapper">
            <table className="nexus-dashboard-table">
              <thead>
                <tr>
                  <th>Book</th>
                  <th>Member</th>
                  <th>Issue date</th>
                  <th>Due date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentLoans.map((loan) => {
                  const status = getTransactionStatus(loan);

                  return (
                    <tr key={loan.id}>
                      <td>
                        <div className="nexus-table-book">
                          <div className="nexus-table-book-icon">
                            <BookOpen size={17} />
                          </div>

                          <div>
                            <strong>
                              {getBookTitle(loan, safeBooks)}
                            </strong>

                            <span>
                              Transaction #{loan.id}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div className="nexus-table-member">
                          <div className="nexus-member-avatar">
                            {getInitials(
                              getMemberName(loan, safeMembers)
                            )}
                          </div>

                          <span>
                            {getMemberName(loan, safeMembers)}
                          </span>
                        </div>
                      </td>

                      <td>{formatDate(loan.issueDate)}</td>

                      <td>{formatDate(loan.dueDate)}</td>

                      <td>
                        <LoanStatus status={status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            icon={BookCheck}
            message="No circulation transactions yet. Issue a book to see records here."
          />
        )}
      </section>

      {/* ADMINISTRATIVE AUDIT TIMELINE */}

      <section className="nexus-dashboard-panel nexus-audit-panel">
        <div className="nexus-panel-header">
          <div>
            <span className="nexus-section-kicker">
              SYSTEM AUDIT TRAIL
            </span>

            <h3>Administrative activity</h3>

            <p className="nexus-panel-description">
              Recent actions performed in the library workspace.
            </p>
          </div>

          <button
            type="button"
            className="nexus-panel-link"
            onClick={() => onNavigate("Reports")}
          >
            View reports
            <ArrowRight size={16} />
          </button>
        </div>

        {recentAuditLogs.length > 0 ? (
          <div className="nexus-audit-list">
            {recentAuditLogs.map((item, index) => {
              const AuditIcon = getAuditIcon(item.action);
              const color = getAuditColor(item.action);

              return (
                <motion.div
                  className="nexus-audit-item"
                  key={item.id ?? `${item.action}-${index}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className={`nexus-audit-icon ${color}`}>
                    <AuditIcon size={17} />
                  </div>

                  <div className="nexus-audit-content">
                    <strong>
                      {item.action || "System activity"}
                    </strong>

                    <p>
                      {item.description || "An administrative action was recorded."}
                    </p>
                  </div>

                  <time className="nexus-audit-time">
                    {formatDate(item.timestamp)}
                  </time>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <EmptyState
            icon={Activity}
            message="No administrative actions have been recorded yet."
          />
        )}
      </section>

      {/* DASHBOARD FOOTER */}

      <footer className="nexus-dashboard-footer">
        <div className="nexus-footer-status">
          <span className="nexus-live-indicator" />
          NEXUS WORKSPACE ACTIVE
        </div>

        <span>
          {formatNumber(stats.totalBooks)} books ·{" "}
          {formatNumber(stats.totalMembers)} members ·{" "}
          {formatNumber(stats.activeLoans)} active loans
        </span>
      </footer>
    </div>
  );
}
