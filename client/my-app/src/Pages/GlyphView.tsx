import { useState } from "react";
import axios from "axios";

interface Glyph {
  id: string;
  filename: string;
}

interface Document {
  id: string;
  createdAt: string;
  title?: string;
  glyphs: Glyph[];
}

export default function GlyphViewer() {
  const [documentId, setDocumentId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [document, setDocument] = useState<Document | null>(null);

  const handleLoadDocument = async () => {
    if (!documentId.trim()) {
      alert("Please enter a document ID");
      return;
    }

    setLoading(true);
    setError("");
    setDocument(null);

    try {
      const response = await axios.get(
        `http://localhost:3000/api/docs/${documentId.trim()}`,
      );
      setDocument(response.data);
    } catch (err: any) {
      if (err.response?.status === 404) {
        setError("Document not found. Please check the ID and try again.");
      } else {
        setError("Failed to load document. Please try again.");
      }
      console.error("Failed to load document:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearDocument = () => {
    setDocument(null);
    setDocumentId("");
    setError("");
  };

  const handleCopyGlyphs = async () => {
    if (!document || document.glyphs.length === 0) return;

    try {
      // Fetch all SVGs in parallel
      const svgPromises = document.glyphs.map((glyph) =>
        axios.get(`http://localhost:3000/api/glyphs/${glyph.id}.svg`, {
          responseType: "text",
        }),
      );

      const responses = await Promise.all(svgPromises);
      const svgStrings = responses.map((res) => res.data);

      // HTML: all glyphs in one horizontal line with metadata
      const htmlContent = `
        <div style="display: flex; gap: 16px; align-items: center; font-size: 48px; line-height: 1;">
          ${document.glyphs
            .map((glyph, idx) => {
              const svg = svgStrings[idx];
              // Inject glyph ID as data attribute
              const svgWithId = svg.replace(
                "<svg",
                `<svg data-glyph-id="${glyph.id}"`,
              );
              return `<div style="display: inline-block;" data-glyph-id="${glyph.id}">${svgWithId}</div>`;
            })
            .join("\n")}
        </div>
      `.trim();

      // Plain text fallback: IDs separated by space
      const plainText = document.glyphs.map((g) => g.id).join(" ");

      const clipboardItem = new ClipboardItem({
        "text/html": new Blob([htmlContent], { type: "text/html" }),
        "text/plain": new Blob([plainText], { type: "text/plain" }),
      });

      await navigator.clipboard.write([clipboardItem]);

      alert(`Copied ${document.glyphs.length} glyphs from document!`);
    } catch (err) {
      console.error("Failed to copy glyphs:", err);
      alert("Failed to copy glyphs");
    }
  };

  return (
    <div style={{ padding: "1rem", maxWidth: "1200px", margin: "0 auto" }}>
      <h2>Load Saved Document</h2>

      {/* Document ID Input */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem" }}>
          <input
            type="text"
            placeholder="Enter Document ID (e.g., a1b2c3d4e5f6)"
            value={documentId}
            onChange={(e) => setDocumentId(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleLoadDocument()}
            disabled={loading}
            style={{
              flex: 1,
              padding: "0.6rem",
              fontSize: "1rem",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
          <button
            onClick={handleLoadDocument}
            disabled={loading || !documentId.trim()}
            style={{
              padding: "0.6rem 1.5rem",
              backgroundColor: loading ? "#6c757d" : "#007bff",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: loading || !documentId.trim() ? "not-allowed" : "pointer",
              fontWeight: "bold",
            }}
          >
            {loading ? "Loading..." : "Load Document"}
          </button>
        </div>
        <small style={{ color: "#666" }}>
          Paste the document ID you received when saving
        </small>
      </div>

      {/* Error Message */}
      {error && (
        <div
          style={{
            padding: "1rem",
            backgroundColor: "#f8d7da",
            color: "#721c24",
            borderRadius: "6px",
            marginBottom: "1rem",
          }}
        >
          {error}
        </div>
      )}

      {/* Document Display */}
      {document && (
        <div>
          {/* Document Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1rem",
              padding: "1rem",
              backgroundColor: "#f8f9fa",
              borderRadius: "8px",
            }}
          >
            <div>
              <h3 style={{ margin: 0, marginBottom: "0.5rem" }}>
                {document.title || "Untitled Document"}
              </h3>
              <div style={{ fontSize: "0.9rem", color: "#666" }}>
                <div>
                  <strong>Document ID:</strong> {document.id}
                </div>
                <div>
                  <strong>Created:</strong>{" "}
                  {new Date(document.createdAt).toLocaleString()}
                </div>
                <div>
                  <strong>Glyphs:</strong> {document.glyphs.length}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button
                onClick={handleCopyGlyphs}
                style={{
                  padding: "0.6rem 1.2rem",
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Copy All Glyphs
              </button>
              <button
                onClick={handleClearDocument}
                style={{
                  padding: "0.6rem 1.2rem",
                  backgroundColor: "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Clear
              </button>
            </div>
          </div>

          {/* Glyphs Display */}
          <div
            style={{
              padding: "1.5rem",
              backgroundColor: "#ffffff",
              borderRadius: "8px",
              border: "1px solid #dee2e6",
            }}
          >
            <h4 style={{ marginTop: 0, marginBottom: "1rem" }}>
              Document Glyphs
            </h4>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1rem",
              }}
            >
              {document.glyphs.map((glyph, index) => (
                <div
                  key={`${glyph.id}-${index}`}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    padding: "0.75rem",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "8px",
                    border: "1px solid #dee2e6",
                  }}
                >
                  <img
                    src={`http://localhost:3000/api/glyphs/${glyph.id}.svg`}
                    alt={glyph.id}
                    width={80}
                    height={80}
                  />
                  <span
                    style={{
                      marginTop: "0.5rem",
                      fontSize: "0.9rem",
                      color: "#495057",
                      fontWeight: "500",
                    }}
                  >
                    {glyph.id}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!document && !loading && !error && (
        <div
          style={{
            padding: "3rem",
            textAlign: "center",
            color: "#6c757d",
            backgroundColor: "#f8f9fa",
            borderRadius: "8px",
          }}
        >
          <p style={{ fontSize: "1.1rem", margin: 0 }}>
            Enter a document ID above to load a saved document
          </p>
        </div>
      )}
    </div>
  );
}
