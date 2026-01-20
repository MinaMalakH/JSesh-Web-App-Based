import { Routes, Route, Link } from "react-router-dom";
import GlyphSearch from "./Pages/GlyphSearch";
import GlyphEditor from "./Pages/GlyphEditor";
import GlyphViewer from "./Pages/GlyphView";

function App() {
  return (
    <>
      <nav
        style={{
          backgroundColor: "#2c3e50",
          padding: "1rem 2rem",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          marginBottom: "2rem",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "2rem",
            alignItems: "center",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <Link
            to="/search"
            style={{
              color: "#ecf0f1",
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: "500",
              padding: "0.5rem 1rem",
              borderRadius: "6px",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#34495e";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            Search Glyphs
          </Link>
          <Link
            to="/paste"
            style={{
              color: "#ecf0f1",
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: "500",
              padding: "0.5rem 1rem",
              borderRadius: "6px",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#34495e";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            Paste
          </Link>
          <Link
            to="/retrieve"
            style={{
              color: "#ecf0f1",
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: "500",
              padding: "0.5rem 1rem",
              borderRadius: "6px",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#34495e";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            Retrieve Saved Data
          </Link>
        </div>
      </nav>

      <Routes>
        <Route path="/search" element={<GlyphSearch />} />
        <Route path="/paste" element={<GlyphEditor />} />
        <Route path="/retrieve" element={<GlyphViewer />} />
      </Routes>
    </>
  );
}

export default App;
