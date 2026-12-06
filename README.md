# NEXUS Smart Library

## Live Demo

**[Open NEXUS Smart Library](https://nexus-smart-library-1.onrender.com)** — explore the deployed application.

A modern digital library management interface designed to simplify book discovery, catalogue administration, circulation workflows, and QR-based access to book information.

NEXUS combines a React-based library dashboard with a structured book catalogue and an initial backend/IoT project layout. The current frontend includes local browser storage and sample records; backend and ESP32 integration files are present as scaffolding and should be treated as work in progress.

## Overview

NEXUS Smart Library is designed for libraries that need a clear digital workspace to manage collections and day-to-day operations. Its interface brings book browsing, inventory management, member records, issue/return workflows, reservations, QR identities, and activity insights into one application.

## Features

### Library workspace
- Dashboard with collection and circulation summaries.
- Explore Books interface with a central catalogue.
- Book management views for maintaining book records.
- Member management workspace.
- Circulation and reservation sections.
- Reports, analytics, and activity-history views.
- Settings area for application preferences.

### Digital catalogue
- Curated book data grouped into English fiction, English non-fiction, Kannada fiction, Kannada non-fiction, and competitive-exam resources.
- Search and filtering helpers for title, author, category, language, ISBN, shelf, publisher, and descriptive information.
- Book metadata including author, category, language, ISBN, publisher, publication year, shelf, copy counts, and availability.
- Featured, recently added, available, and unavailable book selectors.

### QR-based book identity
- QR code generation using `qrcode.react`.
- Public book-information page addressed by book ID.
- Book details and availability display on the public page.

### User interface
- Responsive React interface with reusable UI components.
- Animated interactions using Framer Motion.
- Charts and data visualisation support through Recharts.
- Iconography from Lucide React.
- Dark visual theme and mobile-friendly viewport configuration.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, JavaScript, Vite |
| Styling | CSS, Tailwind CSS 4, custom styles |
| Routing | React Router |
| UI and animation | Framer Motion, Lucide React |
| QR codes | qrcode.react |
| Charts | Recharts |
| Backend / integration structure | Node.js-style JavaScript modules, Express-oriented controller/route layout, MQTT-oriented service layout |
| IoT structure | ESP32 Arduino sketch directory |

> **Implementation note:** The repository currently contains frontend implementation files and a backend/IoT directory structure. Several backend, documentation, and ESP32 files are empty placeholders at the time this README was prepared. Do not assume API, database, MQTT, or hardware functionality is operational until those modules are implemented and tested.

## Repository Structure

```text
NEXUS-SMART-LIBRARY/
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── main.jsx
│       ├── components/
│       │   ├── BookCover.jsx
│       │   ├── BookQR.jsx
│       │   └── layout/
│       ├── data/
│       │   ├── nexusBooks.js
│       │   └── books/
│       ├── pages/
│       ├── services/
│       └── styles/
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── server.js
├── iot/
│   └── esp32/
│       └── library_navigator.ino
├── docs/
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Git
- A modern web browser

### 1. Clone the repository

```bash
git clone https://github.com/Hirinzusarutob/NEXUS-SMART-LIBRARY.git
cd NEXUS-SMART-LIBRARY
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Vite will print a local development URL in the terminal (commonly `http://localhost:5173`). Open that URL in your browser.

### 4. Create a production build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Data and Current Integration Status

- The main React application stores books, members, loans, reservations, and activity records in browser `localStorage`.
- Initial book records are loaded from the JavaScript catalogue under `frontend/src/data/books/`.
- Sample member and loan records are included for demonstration.
- The repository contains backend folders for database configuration, MQTT, book and IoT controllers, models, routes, and services. Their files are currently empty placeholders.
- The ESP32 sketch and supporting documentation files are also currently placeholders.

Consequently, the frontend can be explored independently, but persistent multi-user storage, a live server API, MQTT messaging, and physical IoT navigation should not be considered available until implemented and connected.

## Screenshots

Add current application screenshots to a folder such as `docs/screenshots/`, then embed them here. For example:

```md
![NEXUS Dashboard](docs/screenshots/dashboard.png)
![Explore Books](docs/screenshots/explore-books.png)
![Book QR Page](docs/screenshots/book-qr-page.png)
```

## Roadmap

Potential next development milestones:

- Implement and document backend API endpoints.
- Connect the frontend to a persistent database instead of browser-only storage.
- Complete authentication and role-based access for librarians, administrators, and members.
- Implement and test MQTT communication for supported devices.
- Develop and validate the ESP32 library-navigation workflow.
- Add automated tests and deployment instructions.
- Add real application screenshots and a system architecture diagram.

## Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit your changes: `git commit -m "Add your feature"`.
4. Push the branch: `git push origin feature/your-feature`.
5. Open a Pull Request describing the change.

## License

No license file is currently present in the repository. Unless a license is added, the project should be treated as having no explicit open-source reuse permissions.

---

<p align="center">
  <strong>NEXUS Smart Library</strong><br />
  A digital workspace for smarter library operations.
</p>
