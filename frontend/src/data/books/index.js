
import fiction from "./fiction.js";
import nonFiction from "./nonFiction.js";
import kannadaFiction from "./kannadaFiction.js";
import kannadaNonFiction from "./kannadaNonFiction.js";
import competitiveExams from "./competitiveExams.js";

const allBooks = [
  ...fiction,
  ...nonFiction,
  ...kannadaFiction,
  ...kannadaNonFiction,
  ...competitiveExams
];

export const bookCategories = [
  {
    id: "fiction",
    name: "Fiction",
    description: "English novels, stories and classics",
    language: "English"
  },
  {
    id: "non-fiction",
    name: "Non-Fiction",
    description: "Biographies, inspiration and self-development",
    language: "English"
  },
  {
    id: "kannada-fiction",
    name: "Kannada Fiction",
    description: "ಕನ್ನಡ ಕಾದಂಬರಿಗಳು ಮತ್ತು ಸಾಹಿತ್ಯ",
    language: "Kannada"
  },
  {
    id: "kannada-non-fiction",
    name: "Kannada Non-Fiction",
    description: "ಕನ್ನಡ ಆತ್ಮಕಥೆ, ಇತಿಹಾಸ ಮತ್ತು ವಿಜ್ಞಾನ",
    language: "Kannada"
  },
  {
    id: "competitive-exams",
    name: "Competitive Exams",
    description: "UPSC, KAS and other examination resources",
    language: "English"
  }
];

export {
  fiction,
  nonFiction,
  kannadaFiction,
  kannadaNonFiction,
  competitiveExams
};

export default allBooks;
