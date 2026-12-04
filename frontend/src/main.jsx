
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// Error boundary to show React errors on screen
class NexusErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("NEXUS APPLICATION ERROR:", error);
    console.error("ERROR DETAILS:", errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            background: "#080d1b",
            color: "#ffffff",
            padding: "40px",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <h1 style={{ color: "#fb7185" }}>
            NEXUS APPLICATION ERROR
          </h1>

          <p>
            Something went wrong while starting the application.
          </p>

          <pre
            style={{
              whiteSpace: "pre-wrap",
              overflowWrap: "anywhere",
              background: "#151e30",
              padding: "20px",
              borderRadius: "12px",
              color: "#fca5a5",
            }}
          >
            {String(this.state.error)}
          </pre>

          <button
            onClick={() => window.location.reload()}
            style={{
              padding: "12px 20px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
            }}
          >
            Reload NEXUS
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error(
    'Root element not found. Check the root div in index.html.'
  );
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <NexusErrorBoundary>
      <App />
    </NexusErrorBoundary>
  </React.StrictMode>
);
