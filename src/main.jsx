import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "Unexpected error" };
  }
  componentDidCatch(error) {
    // Keep production diagnostics concise
    if (import.meta.env.DEV) console.error("App ErrorBoundary:", error);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#03050B", color: "#E6EDF3", fontFamily: "'Inter', system-ui, sans-serif", padding: 24 }}>
          <div style={{ maxWidth: 460, width: "100%", background: "#0F1623", border: "1px solid rgba(248,81,73,0.4)", borderRadius: 16, padding: 24, textAlign: "center" }}>
            <div style={{ fontSize: 32, marginBottom: 10 }}>⚠️</div>
            <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>Something went wrong</h2>
            <p style={{ fontSize: 13, color: "#94A3B8", marginBottom: 16, wordBreak: "break-word" }}>{this.state.message}</p>
            <button
              onClick={() => window.location.reload()}
              style={{ padding: "10px 20px", borderRadius: 10, border: "1px solid rgba(167,139,250,0.5)", background: "linear-gradient(135deg, #8B5CF6, #6D28D9)", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer" }}
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
