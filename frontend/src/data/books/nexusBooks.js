
/* ============================================================
   NEXUS SMART LIBRARY
   ADVANCED MASTER BOOK DATABASE
   Version: 2.0
   Total catalogue entries: 56

   FEATURES
   1. English Fiction
   2. English Non-Fiction
   3. Kannada Fiction
   4. Kannada Non-Fiction
   5. Competitive Examination Books
   6. Unique Book IDs
   7. QR Code URLs
   8. Book Cover Metadata
   9. Shelf and Rack Management
   10. Search and Filter Functions
   11. Inventory Management
   12. Statistics and Reports
   13. Book Validation
   14. Dynamic Book Creation
   15. Sorting and Pagination
   ============================================================ */

// ============================================================
// 1. LIBRARY CONFIGURATION
// ============================================================

export const NEXUS_CONFIG = {
  name: "NEXUS SMART LIBRARY",
  shortName: "NEXUS",
  version: "2.0.0",
  institution: "NEXUS Digital Knowledge Centre",

  description:
    "A modern intelligent digital library and book management system.",

  location: "India",

  supportedLanguages: [
    "English",
    "Kannada",
  ],

  defaultLanguage: "English",

  categories: [
    "Fiction",
    "Non-Fiction",
    "Competitive Exams",
  ],

  storageKeys: {
    books: "nexus_library_books_v2",
    members: "nexus_library_members_v2",
    transactions: "nexus_library_transactions_v2",
    reservations: "nexus_library_reservations_v2",
    activity: "nexus_library_activity_v2",
    settings: "nexus_library_settings_v2",
  },

  circulation: {
    defaultLoanDays: 14,
    maxRenewals: 2,
    defaultFinePerDay: 2,
    maxBooksPerMember: 5,
  },
};

// ============================================================
// 2. CATEGORY DEFINITIONS
// ============================================================

export const NEXUS_CATEGORIES = [
  {
    id: "english-fiction",
    name: "English Fiction",
    label: "English Fiction",
    kannadaLabel: "ಇಂಗ್ಲಿಷ್ ಕಾಲ್ಪನಿಕ ಸಾಹಿತ್ಯ",
    category: "Fiction",
    language: "English",
    icon: "book-open",
    shelfPrefix: "FIC",
    description:
      "Novels, mysteries, thrillers, fantasy, romance and classics.",
  },

  {
    id: "english-non-fiction",
    name: "English Non-Fiction",
    label: "English Non-Fiction",
    kannadaLabel: "ಇಂಗ್ಲಿಷ್ ಕಾಲ್ಪನಿಕವಲ್ಲದ ಸಾಹಿತ್ಯ",
    category: "Non-Fiction",
    language: "English",
    icon: "graduation-cap",
    shelfPrefix: "NF",
    description:
      "Biographies, autobiographies, history and self-development.",
  },

  {
    id: "kannada-fiction",
    name: "Kannada Fiction",
    label: "Kannada Fiction",
    kannadaLabel: "ಕನ್ನಡ ಕಾಲ್ಪನಿಕ ಸಾಹಿತ್ಯ",
    category: "Fiction",
    language: "Kannada",
    icon: "library",
    shelfPrefix: "KAN-F",
    description:
      "ಕನ್ನಡ ಕಾದಂಬರಿ, ಕಥೆ, ನಾಟಕ, ಕವನ ಮತ್ತು ಮಕ್ಕಳ ಸಾಹಿತ್ಯ.",
  },

  {
    id: "kannada-non-fiction",
    name: "Kannada Non-Fiction",
    label: "Kannada Non-Fiction",
    kannadaLabel: "ಕನ್ನಡ ಕಾಲ್ಪನಿಕವಲ್ಲದ ಸಾಹಿತ್ಯ",
    category: "Non-Fiction",
    language: "Kannada",
    icon: "book-marked",
    shelfPrefix: "KAN-NF",
    description:
      "ಕನ್ನಡ ಆತ್ಮಕಥೆ, ಇತಿಹಾಸ, ವಿಜ್ಞಾನ ಮತ್ತು ಜೀವನಚರಿತ್ರೆ.",
  },

  {
    id: "competitive-exams",
    name: "Competitive Exams",
    label: "Competitive Examination Books",
    kannadaLabel: "ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳ ಪುಸ್ತಕಗಳು",
    category: "Competitive Exams",
    language: "English",
    icon: "graduation-cap",
    shelfPrefix: "EXAM",
    description:
      "UPSC, KAS and other competitive examination preparation.",
  },
];

// ============================================================
// 3. BOOK ID GENERATOR
// ============================================================

export const generateBookId = (number) =>
  `NEXUS-${String(number).padStart(5, "0")}`;

export const generateISBNPlaceholder = (number) =>
  `NEXUS-CAT-${String(number).padStart(8, "0")}`;

export const generateShelfCode = (prefix, number) =>
  `${prefix}-${String(number).padStart(3, "0")}`;

// ============================================================
// 4. COVER CONFIGURATION
// ============================================================

export const COVER_THEMES = {
  fiction: {
    label: "Fiction",
    theme: "purple",
    icon: "book-open",
  },

  nonfiction: {
    label: "Non-Fiction",
    theme: "blue",
    icon: "graduation-cap",
  },

  kannada: {
    label: "Kannada",
    theme: "orange",
    icon: "languages",
  },

  competitive: {
    label: "Competitive Exams",
    theme: "green",
    icon: "brain",
  },
};

// ============================================================
// 5. BOOK FACTORY
// ============================================================

export const createBookRecord = ({
  id,
  number,
  title,
  author,
  category,
  language = "English",
  genre = "General",
  shelf,
  description = "",
  publisher = "Not specified",
  publicationYear = null,
  isbn = null,
  totalCopies = 2,
  availableCopies = totalCopies,
  cover = "",
  tags = [],
  featured = false,
}) => {
  const bookNumber = number ?? id;
  const bookId = id ?? generateBookId(bookNumber);

  return {
    id: bookId,

    numericId: bookNumber,

    title,
    author,

    category,
    language,
    genre,

    description,

    publisher,
    publicationYear,

    isbn:
      isbn || generateISBNPlaceholder(bookNumber),

    shelf:
      shelf || generateShelfCode("NEXUS", bookNumber),

    rack: "Rack A",
    floor: "Ground Floor",

    totalCopies,
    availableCopies,

    issuedCopies: Math.max(
      0,
      totalCopies - availableCopies
    ),

    reservedCopies: 0,

    cover,

    coverTheme:
      language === "Kannada"
        ? "kannada"
        : category === "Fiction"
        ? "fiction"
        : category === "Competitive Exams"
        ? "competitive"
        : "nonfiction",

    tags,

    featured,

    status:
      availableCopies > 0
        ? "Available"
        : "Unavailable",

    qrCode: {
      enabled: true,
      value: `/book/${bookId}`,
      type: "book-details",
    },

    acquisition: {
      date: null,
      source: "Library Collection",
      price: 0,
    },

    circulation: {
      loanDays: 14,
      renewalLimit: 2,
      finePerDay: 2,
    },

    createdAt: "2026-12-04T00:00:00.000Z",
    updatedAt: "2026-12-04T00:00:00.000Z",

    active: true,
  };
};

// ============================================================
// 6. ENGLISH FICTION COLLECTION
// ============================================================

export const englishFiction = [
  createBookRecord({
    number: 1,
    title: "And Then There Were None",
    author: "Agatha Christie",
    category: "Fiction",
    genre: "Murder Mystery",
    shelf: "FIC-A01",
    tags: ["Mystery", "Crime", "Classic"],
  }),

  createBookRecord({
    number: 2,
    title: "Murder on the Orient Express",
    author: "Agatha Christie",
    category: "Fiction",
    genre: "Detective Mystery",
    shelf: "FIC-A02",
    tags: ["Detective", "Mystery", "Crime"],
  }),

  createBookRecord({
    number: 3,
    title: "The Hound of the Baskervilles",
    author: "Arthur Conan Doyle",
    category: "Fiction",
    genre: "Detective, Suspense",
    shelf: "FIC-A03",
    tags: ["Sherlock Holmes", "Detective"],
  }),

  createBookRecord({
    number: 4,
    title: "The Da Vinci Code",
    author: "Dan Brown",
    category: "Fiction",
    genre: "Historical Mystery, Thriller",
    shelf: "FIC-A04",
    tags: ["Historical", "Thriller"],
  }),

  createBookRecord({
    number: 5,
    title: "Gone Girl",
    author: "Gillian Flynn",
    category: "Fiction",
    genre: "Psychological Thriller",
    shelf: "FIC-A05",
    tags: ["Psychological", "Thriller"],
  }),

  createBookRecord({
    number: 6,
    title: "The Girl with the Dragon Tattoo",
    author: "Stieg Larsson",
    category: "Fiction",
    genre: "Crime, Mystery",
    shelf: "FIC-A06",
    tags: ["Crime", "Mystery"],
  }),

  createBookRecord({
    number: 7,
    title: "The Book Thief",
    author: "Markus Zusak",
    category: "Fiction",
    genre: "World War II Germany",
    shelf: "FIC-A07",
    tags: ["Historical Fiction", "World War II"],
  }),

  createBookRecord({
    number: 8,
    title: "The Kite Runner",
    author: "Khaled Hosseini",
    category: "Fiction",
    genre: "Afghanistan's Changing History",
    shelf: "FIC-A08",
    tags: ["History", "Drama"],
  }),

  createBookRecord({
    number: 9,
    title: "A Tale of Two Cities",
    author: "Charles Dickens",
    category: "Fiction",
    genre: "French Revolution",
    shelf: "FIC-A09",
    tags: ["Classic", "Historical"],
  }),

  createBookRecord({
    number: 10,
    title: "The Pillars of the Earth",
    author: "Ken Follett",
    category: "Fiction",
    genre: "Medieval England",
    shelf: "FIC-A10",
    tags: ["Historical", "Medieval"],
  }),

  createBookRecord({
    number: 11,
    title: "The Nightingale",
    author: "Kristin Hannah",
    category: "Fiction",
    genre: "World War II France",
    shelf: "FIC-A11",
    tags: ["Historical", "War"],
  }),

  createBookRecord({
    number: 12,
    title: "Harry Potter and the Philosopher's Stone",
    author: "J. K. Rowling",
    category: "Fiction",
    genre: "Fantasy, Adventure",
    shelf: "FIC-A12",
    tags: ["Fantasy", "Adventure"],
  }),

  createBookRecord({
    number: 13,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    genre: "Adventure, Philosophical Fiction",
    shelf: "FIC-A13",
    tags: ["Adventure", "Philosophy"],
  }),

  createBookRecord({
    number: 14,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "Fiction",
    genre: "Romance, Classic",
    shelf: "FIC-A14",
    tags: ["Romance", "Classic"],
  }),

  createBookRecord({
    number: 15,
    title: "The Fault in Our Stars",
    author: "John Green",
    category: "Fiction",
    genre: "Romance, Young Adult",
    shelf: "FIC-A15",
    tags: ["Romance", "Young Adult"],
  }),

  createBookRecord({
    number: 16,
    title: "Alice's Adventures in Wonderland",
    author: "Lewis Carroll",
    category: "Fiction",
    genre: "Fantasy, Adventure",
    shelf: "FIC-A16",
    tags: ["Fantasy", "Adventure"],
  }),

  createBookRecord({
    number: 17,
    title: "The Adventures of Sherlock Holmes",
    author: "Arthur Conan Doyle",
    category: "Fiction",
    genre: "Mystery, Detective Stories",
    shelf: "FIC-A17",
    tags: ["Detective", "Classic"],
  }),

  createBookRecord({
    number: 18,
    title: "The Jungle Book",
    author: "Rudyard Kipling",
    category: "Fiction",
    genre: "Adventure",
    shelf: "FIC-A18",
    tags: ["Adventure", "Children"],
  }),

  createBookRecord({
    number: 19,
    title: "Little Women",
    author: "Louisa May Alcott",
    category: "Fiction",
    genre: "Family, Coming-of-Age",
    shelf: "FIC-A19",
    tags: ["Family", "Classic"],
  }),
];

// ============================================================
// 7. ENGLISH NON-FICTION COLLECTION
// ============================================================

export const englishNonFiction = [
  createBookRecord({
    number: 20,
    title: "Wings of Fire",
    author: "A. P. J. Abdul Kalam",
    category: "Non-Fiction",
    genre: "Autobiography, Inspiration",
    shelf: "NF-A01",
    tags: ["Biography", "Inspiration", "Science"],
    featured: true,
  }),

  createBookRecord({
    number: 21,
    title: "The Diary of a Young Girl",
    author: "Anne Frank",
    category: "Non-Fiction",
    genre: "Diary, History",
    shelf: "NF-A02",
    tags: ["History", "Diary"],
  }),

  createBookRecord({
    number: 22,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Non-Fiction",
    genre: "Self-Improvement",
    shelf: "NF-A03",
    tags: ["Habits", "Productivity"],
    featured: true,
  }),

  createBookRecord({
    number: 23,
    title: "The Story of My Experiments with Truth",
    author: "Mahatma Gandhi",
    category: "Non-Fiction",
    genre: "Autobiography",
    shelf: "NF-A04",
    tags: ["Autobiography", "History"],
  }),

  createBookRecord({
    number: 24,
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen R. Covey",
    category: "Non-Fiction",
    genre: "Personal Development",
    shelf: "NF-A05",
    tags: ["Leadership", "Productivity"],
  }),

  createBookRecord({
    number: 25,
    title: "Long Walk to Freedom",
    author: "Nelson Mandela",
    category: "Non-Fiction",
    genre: "Autobiography, History",
    shelf: "NF-A06",
    tags: ["History", "Leadership"],
  }),

  createBookRecord({
    number: 26,
    title: "Ikigai",
    author: "Héctor García and Francesc Miralles",
    category: "Non-Fiction",
    genre: "Lifestyle, Self-Improvement",
    shelf: "NF-A07",
    tags: ["Lifestyle", "Wellness"],
  }),
];

// ============================================================
// 8. KANNADA FICTION COLLECTION
// ============================================================

export const kannadaFiction = [
  createBookRecord({
    number: 27,
    title: "ಮಲೆಗಳಲ್ಲಿ ಮದುಮಗಳು",
    author: "ಕುವೆಂಪು",
    category: "Fiction",
    language: "Kannada",
    genre: "ಸಾಮಾಜಿಕ ಕಾದಂಬರಿ",
    shelf: "KAN-F01",
    tags: ["ಕಾದಂಬರಿ", "ಸಾಮಾಜಿಕ"],
  }),

  createBookRecord({
    number: 28,
    title: "ಸಂಸ್ಕಾರ",
    author: "ಯು. ಆರ್. ಅನಂತಮೂರ್ತಿ",
    category: "Fiction",
    language: "Kannada",
    genre: "ಸಾಮಾಜಿಕ ಕಾದಂಬರಿ",
    shelf: "KAN-F02",
    tags: ["ಕಾದಂಬರಿ", "ಸಾಮಾಜಿಕ"],
  }),

  createBookRecord({
    number: 29,
    title: "ಪರ್ವ",
    author: "ಎಸ್. ಎಲ್. ಭೈರಪ್ಪ",
    category: "Fiction",
    language: "Kannada",
    genre: "ಐತಿಹಾಸಿಕ ಕಾದಂಬರಿ",
    shelf: "KAN-F03",
    tags: ["ಇತಿಹಾಸ", "ಕಾದಂಬರಿ"],
  }),

  createBookRecord({
    number: 30,
    title: "ಮೂಕಜ್ಜಿಯ ಕನಸುಗಳು",
    author: "ಕೆ. ಶಿವರಾಮ ಕಾರಂತ",
    category: "Fiction",
    language: "Kannada",
    genre: "ತಾತ್ವಿಕ ಕಾದಂಬರಿ",
    shelf: "KAN-F04",
    tags: ["ತತ್ವಶಾಸ್ತ್ರ", "ಕಾದಂಬರಿ"],
  }),

  createBookRecord({
    number: 31,
    title: "ಚೋಮನ ದುಡಿ",
    author: "ಕೆ. ಶಿವರಾಮ ಕಾರಂತ",
    category: "Fiction",
    language: "Kannada",
    genre: "ಕಾದಂಬರಿ",
    shelf: "KAN-F05",
    tags: ["ಸಾಮಾಜಿಕ", "ಕಾದಂಬರಿ"],
  }),

  createBookRecord({
    number: 32,
    title: "ಪತ್ತೇದಾರಿ ಕಾದಂಬರಿಗಳು",
    author: "ಎನ್. ನರಸಿಂಹಯ್ಯ",
    category: "Fiction",
    language: "Kannada",
    genre: "ಪತ್ತೇದಾರಿ ಕಥೆ",
    shelf: "KAN-F06",
    tags: ["ಪತ್ತೇದಾರಿ", "ರಹಸ್ಯ"],
  }),

  createBookRecord({
    number: 33,
    title: "ಕಥಾಸಂಕಲನಗಳು",
    author: "ಮಾಸ್ತಿ ವೆಂಕಟೇಶ ಅಯ್ಯಂಗಾರ್",
    category: "Fiction",
    language: "Kannada",
    genre: "ಸಣ್ಣಕಥೆಗಳು",
    shelf: "KAN-F07",
    tags: ["ಸಣ್ಣಕಥೆ", "ಸಾಹಿತ್ಯ"],
  }),

  createBookRecord({
    number: 34,
    title: "ತುಘಲಕ್",
    author: "ಗಿರೀಶ್ ಕಾರ್ನಾಡ್",
    category: "Fiction",
    language: "Kannada",
    genre: "ನಾಟಕ",
    shelf: "KAN-F08",
    tags: ["ನಾಟಕ", "ಐತಿಹಾಸಿಕ"],
  }),

  createBookRecord({
    number: 35,
    title: "ಯಯಾತಿ",
    author: "ಗಿರೀಶ್ ಕಾರ್ನಾಡ್",
    category: "Fiction",
    language: "Kannada",
    genre: "ನಾಟಕ",
    shelf: "KAN-F09",
    tags: ["ನಾಟಕ", "ಸಾಹಿತ್ಯ"],
  }),

  createBookRecord({
    number: 36,
    title: "ಕರ್ವಾಲೋ",
    author: "ಪೂರ್ಣಚಂದ್ರ ತೇಜಸ್ವಿ",
    category: "Fiction",
    language: "Kannada",
    genre: "ಮಕ್ಕಳ ಸಾಹಿತ್ಯ",
    shelf: "KAN-F10",
    tags: ["ಮಕ್ಕಳ ಸಾಹಿತ್ಯ", "ಕಥೆ"],
  }),

  createBookRecord({
    number: 37,
    title: "ಶ್ರೀರಾಮಾಯಣ ದರ್ಶನಂ",
    author: "ಕುವೆಂಪು",
    category: "Fiction",
    language: "Kannada",
    genre: "ಕವನ",
    shelf: "KAN-F11",
    tags: ["ಕಾವ್ಯ", "ಸಾಹಿತ್ಯ"],
  }),

  createBookRecord({
    number: 38,
    title: "ನಾಕುತಂತಿ",
    author: "ದ. ರಾ. ಬೇಂದ್ರೆ",
    category: "Fiction",
    language: "Kannada",
    genre: "ಕವನ",
    shelf: "KAN-F12",
    tags: ["ಕವನ", "ಸಾಹಿತ್ಯ"],
  }),
];

// ============================================================
// 9. KANNADA NON-FICTION COLLECTION
// ============================================================

export const kannadaNonFiction = [
  createBookRecord({
    number: 39,
    title: "ನನ್ನ ಸತ್ಯಾನ್ವೇಷಣೆ",
    author: "ಮಹಾತ್ಮ ಗಾಂಧಿ",
    category: "Non-Fiction",
    language: "Kannada",
    genre: "ಆತ್ಮಕಥೆ",
    shelf: "KAN-NF01",
    tags: ["ಆತ್ಮಕಥೆ", "ಇತಿಹಾಸ"],
  }),

  createBookRecord({
    number: 40,
    title: "ನೆನಪಿನ ದೋಣಿಯಲ್ಲಿ",
    author: "ಕುವೆಂಪು",
    category: "Non-Fiction",
    language: "Kannada",
    genre: "ಆತ್ಮಕಥೆ",
    shelf: "KAN-NF02",
    tags: ["ಆತ್ಮಕಥೆ", "ಸಾಹಿತ್ಯ"],
  }),

  createBookRecord({
    number: 41,
    title: "ಹುಚ್ಚು ಮನಸ್ಸಿನ ಹತ್ತು ಮುಖಗಳು",
    author: "ಕೆ. ಶಿವರಾಮ ಕಾರಂತ",
    category: "Non-Fiction",
    language: "Kannada",
    genre: "ಆತ್ಮಕಥೆ",
    shelf: "KAN-NF03",
    tags: ["ಆತ್ಮಕಥೆ"],
  }),

  createBookRecord({
    number: 42,
    title: "ಅಂಬೇಡ್ಕರ್ ಜೀವನ ಚರಿತ್ರೆ",
    author: "ವಿವಿಧ ಲೇಖಕರು",
    category: "Non-Fiction",
    language: "Kannada",
    genre: "ಜೀವನಚರಿತ್ರೆ",
    shelf: "KAN-NF04",
    tags: ["ಜೀವನಚರಿತ್ರೆ", "ಇತಿಹಾಸ"],
  }),

  createBookRecord({
    number: 43,
    title: "ಕರ್ನಾಟಕದ ಸಂಕ್ಷಿಪ್ತ ಇತಿಹಾಸ",
    author: "ಸೂರ್ಯನಾಥ್ ಕಾಮತ್",
    category: "Non-Fiction",
    language: "Kannada",
    genre: "ಇತಿಹಾಸ",
    shelf: "KAN-NF05",
    tags: ["ಕರ್ನಾಟಕ", "ಇತಿಹಾಸ"],
  }),

  createBookRecord({
    number: 44,
    title: "ಭಾರತದ ಸ್ವಾತಂತ್ರ್ಯ ಹೋರಾಟ",
    author: "ಬಿಪಿನ್ ಚಂದ್ರ",
    category: "Non-Fiction",
    language: "Kannada",
    genre: "ಇತಿಹಾಸ",
    shelf: "KAN-NF06",
    tags: ["ಭಾರತ", "ಸ್ವಾತಂತ್ರ್ಯ"],
  }),

  createBookRecord({
    number: 45,
    title: "ಭಾರತೀಯ ಸಂವಿಧಾನ",
    author: "ಎಂ. ಲಕ್ಷ್ಮೀಕಾಂತ್",
    category: "Non-Fiction",
    language: "Kannada",
    genre: "ಸಂವಿಧಾನ",
    shelf: "KAN-NF07",
    tags: ["ಸಂವಿಧಾನ", "ಭಾರತ"],
  }),

  createBookRecord({
    number: 46,
    title: "ವಿಜ್ಞಾನ ವಿಷಯಕ ಕೃತಿಗಳು",
    author: "ಕೆ. ಶಿವರಾಮ ಕಾರಂತ ಸೇರಿದಂತೆ ಹಲವು ಲೇಖಕರು",
    category: "Non-Fiction",
    language: "Kannada",
    genre: "ವಿಜ್ಞಾನ",
    shelf: "KAN-NF08",
    tags: ["ವಿಜ್ಞಾನ", "ಜ್ಞಾನ"],
  }),
];

// ============================================================
// 10. COMPETITIVE EXAM COLLECTION
// ============================================================

export const competitiveExams = [
  createBookRecord({
    number: 47,
    title: "Indian Polity",
    author: "M. Laxmikanth",
    category: "Competitive Exams",
    genre: "UPSC, KAS - Indian Polity",
    shelf: "EXAM-01",
    tags: ["UPSC", "KAS", "Polity"],
    featured: true,
  }),

  createBookRecord({
    number: 48,
    title: "Indian History",
    author: "Bipan Chandra",
    category: "Competitive Exams",
    genre: "UPSC, KAS - Indian History",
    shelf: "EXAM-02",
    tags: ["UPSC", "KAS", "History"],
  }),

  createBookRecord({
    number: 49,
    title: "Karnataka History",
    author: "Suryanath U. Kamath",
    category: "Competitive Exams",
    genre: "KAS - Karnataka History",
    shelf: "EXAM-03",
    tags: ["KAS", "Karnataka"],
  }),

  createBookRecord({
    number: 50,
    title: "Geography",
    author: "G. C. Leong",
    category: "Competitive Exams",
    genre: "UPSC, KAS - Geography",
    shelf: "EXAM-04",
    tags: ["UPSC", "Geography"],
  }),

  createBookRecord({
    number: 51,
    title: "Indian Economy",
    author: "Ramesh Singh",
    category: "Competitive Exams",
    genre: "UPSC, KAS - Economics",
    shelf: "EXAM-05",
    tags: ["UPSC", "Economy"],
  }),

  createBookRecord({
    number: 52,
    title: "Lucent's General Knowledge",
    author: "Lucent's",
    category: "Competitive Exams",
    genre: "General Knowledge",
    shelf: "EXAM-06",
    tags: ["GK", "Competitive Exams"],
  }),

  createBookRecord({
    number: 53,
    title: "Environment",
    author: "Shankar IAS",
    category: "Competitive Exams",
    genre: "UPSC - Environment",
    shelf: "EXAM-07",
    tags: ["UPSC", "Environment"],
  }),

  createBookRecord({
    number: 54,
    title: "Maths",
    author: "R. S. Aggarwal",
    category: "Competitive Exams",
    genre: "Quantitative Aptitude",
    shelf: "EXAM-08",
    tags: ["Maths", "Aptitude"],
  }),

  createBookRecord({
    number: 55,
    title: "Reasoning",
    author: "R. S. Aggarwal",
    category: "Competitive Exams",
    genre: "Logical Reasoning",
    shelf: "EXAM-09",
    tags: ["Reasoning", "Aptitude"],
  }),

  createBookRecord({
    number: 56,
    title: "English Grammar",
    author: "Wren & Martin",
    category: "Competitive Exams",
    genre: "English Grammar",
    shelf: "EXAM-10",
    tags: ["English", "Grammar"],
  }),
];

// ============================================================
// 11. MASTER COLLECTION
// ============================================================

export const allBooks = [
  ...englishFiction,
  ...englishNonFiction,
  ...kannadaFiction,
  ...kannadaNonFiction,
  ...competitiveExams,
];

// ============================================================
// 12. CATEGORY COLLECTIONS
// ============================================================

export const bookCollections = {
  "english-fiction": englishFiction,
  "english-non-fiction": englishNonFiction,
  "kannada-fiction": kannadaFiction,
  "kannada-non-fiction": kannadaNonFiction,
  "competitive-exams": competitiveExams,
};

// ============================================================
// 13. LOOKUP FUNCTIONS
// ============================================================

export const getBookById = (id, collection = allBooks) => {
  return collection.find(
    (book) =>
      String(book.id) === String(id) ||
      String(book.numericId) === String(id)
  ) || null;
};

export const getBookByISBN = (isbn) => {
  return allBooks.find(
    (book) => book.isbn === isbn
  ) || null;
};

export const getBookByTitle = (title) => {
  const normalized = String(title || "").trim().toLowerCase();

  return allBooks.find(
    (book) => book.title.toLowerCase() === normalized
  ) || null;
};

export const getBooksByAuthor = (author) => {
  const normalized = String(author || "").toLowerCase();

  return allBooks.filter(
    (book) => book.author.toLowerCase().includes(normalized)
  );
};

export const getBooksByCategory = (category) => {
  return allBooks.filter(
    (book) => book.category === category
  );
};

export const getBooksByLanguage = (language) => {
  return allBooks.filter(
    (book) => book.language === language
  );
};

export const getBooksByShelf = (shelf) => {
  return allBooks.filter(
    (book) => book.shelf === shelf
  );
};

export const getFeaturedBooks = () => {
  return allBooks.filter(
    (book) => book.featured
  );
};

export const getAvailableBooks = () => {
  return allBooks.filter(
    (book) => book.availableCopies > 0
  );
};

// ============================================================
// 14. ADVANCED SEARCH
// ============================================================

export const searchBooks = (searchTerm, options = {}) => {
  const {
    category = "All",
    language = "All",
    availableOnly = false,
  } = options;

  const query = String(searchTerm || "")
    .trim()
    .toLowerCase();

  return allBooks.filter((book) => {
    const searchable = [
      book.title,
      book.author,
      book.category,
      book.language,
      book.genre,
      book.shelf,
      book.isbn,
      ...book.tags,
    ].join(" ").toLowerCase();

    const matchesSearch =
      !query || searchable.includes(query);

    const matchesCategory =
      category === "All" || book.category === category;

    const matchesLanguage =
      language === "All" || book.language === language;

    const matchesAvailability =
      !availableOnly || book.availableCopies > 0;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesLanguage &&
      matchesAvailability
    );
  });
};

// ============================================================
// 15. SORTING FUNCTIONS
// ============================================================

export const sortBooks = (
  books,
  sortBy = "title",
  direction = "asc"
) => {
  const sorted = [...books];

  sorted.sort((a, b) => {
    const left = String(a[sortBy] ?? "");
    const right = String(b[sortBy] ?? "");

    const comparison = left.localeCompare(
      right,
      undefined,
      { numeric: true, sensitivity: "base" }
    );

    return direction === "desc"
      ? -comparison
      : comparison;
  });

  return sorted;
};

export const sortBooksByAuthor = (books = allBooks) =>
  sortBooks(books, "author");

export const sortBooksByTitle = (books = allBooks) =>
  sortBooks(books, "title");

// ============================================================
// 16. PAGINATION
// ============================================================

export const paginateBooks = (
  books,
  page = 1,
  pageSize = 12
) => {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.max(1, Number(pageSize) || 12);

  const total = books.length;
  const totalPages = Math.ceil(total / safeSize);

  const start = (safePage - 1) * safeSize;

  return {
    data: books.slice(start, start + safeSize),
    page: safePage,
    pageSize: safeSize,
    total,
    totalPages,
    hasNextPage: safePage < totalPages,
    hasPreviousPage: safePage > 1,
  };
};

// ============================================================
// 17. QR CODE HELPERS
// ============================================================

export const getBookQRValue = (
  book,
  baseUrl = ""
) => {
  if (!book) return "";

  const path = `/book/${encodeURIComponent(book.id)}`;

  if (!baseUrl) return path;

  return `${baseUrl.replace(/\/$/, "")}${path}`;
};

export const getBookQRData = (book, baseUrl = "") => {
  if (!book) return null;

  return {
    id: book.id,
    title: book.title,
    author: book.author,
    isbn: book.isbn,
    shelf: book.shelf,
    url: getBookQRValue(book, baseUrl),
  };
};

// ============================================================
// 18. INVENTORY HELPERS
// ============================================================

export const getBookInventoryStatus = (book) => {
  if (!book) return "Unknown";

  if (book.availableCopies <= 0) {
    return "Unavailable";
  }

  if (book.availableCopies <= 1) {
    return "Low Stock";
  }

  return "Available";
};

export const getBookInventorySummary = (books = allBooks) => {
  return books.reduce(
    (summary, book) => {
      summary.totalTitles += 1;
      summary.totalCopies += book.totalCopies;
      summary.availableCopies += book.availableCopies;
      summary.issuedCopies += book.issuedCopies;
      summary.reservedCopies += book.reservedCopies;

      if (book.availableCopies > 0) {
        summary.availableTitles += 1;
      }

      if (book.availableCopies <= 0) {
        summary.unavailableTitles += 1;
      }

      if (book.availableCopies === 1) {
        summary.lowStockTitles += 1;
      }

      return summary;
    },
    {
      totalTitles: 0,
      totalCopies: 0,
      availableCopies: 0,
      issuedCopies: 0,
      reservedCopies: 0,
      availableTitles: 0,
      unavailableTitles: 0,
      lowStockTitles: 0,
    }
  );
};

// ============================================================
// 19. CATEGORY STATISTICS
// ============================================================

export const getCategoryStatistics = (books = allBooks) => {
  const statistics = {};

  books.forEach((book) => {
    const key = book.category;

    if (!statistics[key]) {
      statistics[key] = {
        category: key,
        count: 0,
        copies: 0,
        available: 0,
      };
    }

    statistics[key].count += 1;
    statistics[key].copies += book.totalCopies;
    statistics[key].available += book.availableCopies;
  });

  return Object.values(statistics);
};

// ============================================================
// 20. LANGUAGE STATISTICS
// ============================================================

export const getLanguageStatistics = (books = allBooks) => {
  return books.reduce((result, book) => {
    const key = book.language;

    if (!result[key]) {
      result[key] = {
        language: key,
        count: 0,
      };
    }

    result[key].count += 1;

    return result;
  }, {});
};

// ============================================================
// 21. SHELF DIRECTORY
// ============================================================

export const getShelfDirectory = (books = allBooks) => {
  const shelves = {};

  books.forEach((book) => {
    if (!shelves[book.shelf]) {
      shelves[book.shelf] = [];
    }

    shelves[book.shelf].push(book);
  });

  return shelves;
};

// ============================================================
// 22. BOOK VALIDATION
// ============================================================

export const validateBook = (book) => {
  const errors = [];

  if (!book) {
    return {
      valid: false,
      errors: ["Book record is required."],
    };
  }

  if (!String(book.title || "").trim()) {
    errors.push("Book title is required.");
  }

  if (!String(book.author || "").trim()) {
    errors.push("Book author is required.");
  }

  if (!String(book.category || "").trim()) {
    errors.push("Book category is required.");
  }

  if (!String(book.language || "").trim()) {
    errors.push("Book language is required.");
  }

  if (!Number.isInteger(Number(book.totalCopies))) {
    errors.push("Total copies must be a whole number.");
  }

  if (Number(book.totalCopies) < 0) {
    errors.push("Total copies cannot be negative.");
  }

  if (Number(book.availableCopies) < 0) {
    errors.push("Available copies cannot be negative.");
  }

  if (
    Number(book.availableCopies) >
    Number(book.totalCopies)
  ) {
    errors.push(
      "Available copies cannot exceed total copies."
    );
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

// ============================================================
// 23. CREATE A NEW BOOK
// ============================================================

export const createNewBook = (details = {}) => {
  const highestNumber = allBooks.reduce(
    (max, book) => Math.max(max, Number(book.numericId) || 0),
    0
  );

  const nextNumber = highestNumber + 1;

  const newBook = createBookRecord({
    ...details,
    number: nextNumber,
    id: generateBookId(nextNumber),
    shelf:
      details.shelf ||
      generateShelfCode("NEW", nextNumber),
  });

  const validation = validateBook(newBook);

  if (!validation.valid) {
    throw new Error(validation.errors.join(" "));
  }

  return newBook;
};

// ============================================================
// 24. UPDATE BOOK RECORD
// ============================================================

export const updateBookRecord = (book, updates = {}) => {
  if (!book) {
    throw new Error("Book record not found.");
  }

  const updated = {
    ...book,
    ...updates,
    id: book.id,
    numericId: book.numericId,
    updatedAt: new Date().toISOString(),
  };

  const validation = validateBook(updated);

  if (!validation.valid) {
    throw new Error(validation.errors.join(" "));
  }

  return updated;
};

// ============================================================
// 25. DUPLICATE CHECK
// ============================================================

export const isDuplicateBook = (
  details,
  books = allBooks
) => {
  const title = String(details.title || "")
    .trim()
    .toLowerCase();

  const author = String(details.author || "")
    .trim()
    .toLowerCase();

  return books.some(
    (book) =>
      book.title.trim().toLowerCase() === title &&
      book.author.trim().toLowerCase() === author
  );
};

// ============================================================
// 26. EXPORT COLLECTION
// ============================================================

export const exportBooksJSON = (books = allBooks) => {
  return JSON.stringify(books, null, 2);
};

export const exportBooksCSV = (books = allBooks) => {
  const headers = [
    "ID",
    "Title",
    "Author",
    "Category",
    "Language",
    "Genre",
    "ISBN",
    "Shelf",
    "Total Copies",
    "Available Copies",
    "Issued Copies",
  ];

  const escapeCSV = (value) =>
    `"${String(value ?? "").replace(/"/g, '""')}"`;

  const rows = books.map((book) => [
    book.id,
    book.title,
    book.author,
    book.category,
    book.language,
    book.genre,
    book.isbn,
    book.shelf,
    book.totalCopies,
    book.availableCopies,
    book.issuedCopies,
  ]);

  return [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(",")),
  ].join("\n");
};

// ============================================================
// 27. COLLECTION STATISTICS
// ============================================================

export const bookCollectionStats = {
  total: allBooks.length,

  englishFiction: englishFiction.length,
  englishNonFiction: englishNonFiction.length,

  kannadaFiction: kannadaFiction.length,
  kannadaNonFiction: kannadaNonFiction.length,

  competitiveExams: competitiveExams.length,

  english:
    englishFiction.length +
    englishNonFiction.length,

  kannada:
    kannadaFiction.length +
    kannadaNonFiction.length,

  categories: NEXUS_CATEGORIES.length,
};

// ============================================================
// 28. INITIAL DATABASE VALIDATION
// ============================================================

export const validateBookDatabase = (books = allBooks) => {
  const ids = new Set();
  const errors = [];

  books.forEach((book) => {
    if (ids.has(String(book.id))) {
      errors.push(`Duplicate book ID: ${book.id}`);
    }

    ids.add(String(book.id));

    const result = validateBook(book);

    if (!result.valid) {
      errors.push(
        `${book.title}: ${result.errors.join(", ")}`
      );
    }
  });

  return {
    valid: errors.length === 0,
    total: books.length,
    errors,
  };
};

// ============================================================
// 29. INITIAL DATABASE SUMMARY
// ============================================================

export const getNexusDatabaseSummary = () => {
  return {
    library: NEXUS_CONFIG.name,

    version: NEXUS_CONFIG.version,

    totalBooks: allBooks.length,

    categoryStatistics:
      getCategoryStatistics(allBooks),

    languageStatistics:
      getLanguageStatistics(allBooks),

    inventory:
      getBookInventorySummary(allBooks),

    validation:
      validateBookDatabase(allBooks),

    generatedAt: new Date().toISOString(),
  };
};

// ============================================================
// 30. DEFAULT EXPORT
// ============================================================

export default allBooks;
