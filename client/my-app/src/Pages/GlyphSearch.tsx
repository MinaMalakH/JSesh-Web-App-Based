import { useEffect, useState, useRef } from "react";
import axios from "axios";

interface Glyph {
  id: string;
  filename: string;
}

type CopySize = "small" | "large";

export default function GlyphSearch() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [glyphs, setGlyphs] = useState<Glyph[]>([]);
  const [selectedGlyphs, setSelectedGlyphs] = useState<Glyph[]>([]);
  const [saving, setSaving] = useState(false);
  const [copySize, setCopySize] = useState<CopySize>("small");
  const [copyFeedback, setCopyFeedback] = useState("");
  const lastSelectedIndexRef = useRef<number | null>(null);

  useEffect(() => {
    if (!query) {
      setGlyphs([]);
      setSelectedGlyphs([]);
      return;
    }

    const fetchGlyphs = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await axios.get("http://localhost:3000/api/glyphs", {
          params: { query },
        });
        setGlyphs(response.data.glyphs);
      } catch (err: any) {
        setError("Failed to fetch glyphs");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchGlyphs();
  }, [query]);

  const addGlyph = (glyph: Glyph) => {
    setSelectedGlyphs((prev) => [...prev, glyph]);
  };

  const handleGlyphClick = (
    glyph: Glyph,
    index: number,
    event: React.MouseEvent,
  ) => {
    event.preventDefault();

    // If user holds Shift → do range selection (as before)
    if (event.shiftKey && lastSelectedIndexRef.current !== null) {
      const start = Math.min(lastSelectedIndexRef.current, index);
      const end = Math.max(lastSelectedIndexRef.current, index);
      const rangeGlyphs = glyphs.slice(start, end + 1);

      if (event.ctrlKey || (event as any).metaKey) {
        // Ctrl+Shift: Add range without removing others
        setSelectedGlyphs((prev) => {
          const newSelection = [...prev];
          rangeGlyphs.forEach((g) => {
            if (!newSelection.some((sg) => sg.id === g.id && sg === g)) {
              // Note: we allow duplicates here too
              newSelection.push(g);
            }
          });
          return newSelection;
        });
      } else {
        // Just Shift: Replace with range
        setSelectedGlyphs(rangeGlyphs);
      }
    }
    // Ctrl / Cmd + Click → toggle (as before)
    else if (event.ctrlKey || (event as any).metaKey) {
      setSelectedGlyphs((prev) => {
        const isSelected = prev.some((g) => g.id === glyph.id);
        if (isSelected) {
          // Remove all instances of this glyph (to toggle off)
          return prev.filter((g) => g.id !== glyph.id);
        } else {
          // Add one copy
          return [...prev, glyph];
        }
      });
    }
    // Plain click → simply ADD one copy (NEW default behavior)
    else {
      addGlyph(glyph);
    }

    lastSelectedIndexRef.current = index;
  };

  const handleCopySelected = async (size: CopySize) => {
    if (selectedGlyphs.length === 0) return;

    try {
      const svgPromises = selectedGlyphs.map((glyph) =>
        axios.get(`http://localhost:3000/api/glyphs/${glyph.id}.svg`, {
          responseType: "text",
        }),
      );

      const responses = await Promise.all(svgPromises);
      const svgStrings = responses.map((res) => res.data);

      const sizeConfig = {
        small: { fontSize: "32px", gap: "12px" },
        large: { fontSize: "64px", gap: "20px" },
      };

      const config = sizeConfig[size];

      const htmlContent = `
        <div style="display: flex; gap: ${config.gap}; align-items: center; font-size: ${config.fontSize}; line-height: 1;">
          ${selectedGlyphs
            .map((glyph, idx) => {
              const svg = svgStrings[idx];
              const svgWithId = svg.replace(
                "<svg",
                `<svg data-glyph-id="${glyph.id}"`,
              );
              return `<div style="display: inline-block;" data-glyph-id="${glyph.id}">${svgWithId}</div>`;
            })
            .join("\n")}
        </div>
      `.trim();

      const plainText = selectedGlyphs.map((g) => g.id).join(" ");

      const clipboardItem = new ClipboardItem({
        "text/html": new Blob([htmlContent], { type: "text/html" }),
        "text/plain": new Blob([plainText], { type: "text/plain" }),
      });

      await navigator.clipboard.write([clipboardItem]);

      setCopyFeedback(
        `✓ Copied ${selectedGlyphs.length} glyphs (${size === "small" ? "Small" : "Large"})`,
      );
      setTimeout(() => setCopyFeedback(""), 2000);
    } catch (err) {
      console.error("Failed to copy selected:", err);
      setCopyFeedback("Failed to copy glyphs");
      setTimeout(() => setCopyFeedback(""), 2000);
    }
  };

  const handleSaveDocument = async () => {
    if (selectedGlyphs.length === 0) {
      alert("Please select at least one glyph to save");
      return;
    }

    setSaving(true);
    try {
      const response = await axios.post("http://localhost:3000/api/docs", {
        glyphs: selectedGlyphs,
        title: `Document with ${selectedGlyphs.length} glyphs`,
      });

      const docId = response.data.id;
      alert(
        `Document saved successfully!\nDocument ID: ${docId}\n\nUse this ID to retrieve your document.`,
      );

      await navigator.clipboard.writeText(docId);
      console.log("Document ID copied to clipboard:", docId);
    } catch (err) {
      console.error("Failed to save document:", err);
      alert("Failed to save document. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const hasSelection = selectedGlyphs.length > 0;

  return (
    <>
      {copyFeedback && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            backgroundColor: "#28a745",
            color: "white",
            padding: "12px 20px",
            borderRadius: "4px",
            zIndex: 1000,
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          {copyFeedback}
        </div>
      )}

      <input
        type="text"
        placeholder="Search Glyph..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "0.5rem", width: "100%", marginBottom: "1rem" }}
      />

      {hasSelection && (
        <div style={{ marginBottom: "1.5rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "0.5rem",
            }}
          >
            <h3 style={{ margin: 0, fontSize: "1.1rem" }}>
              Selected ({selectedGlyphs.length})
            </h3>
            <div
              style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "0.25rem",
                  marginRight: "0.5rem",
                }}
              >
                <button
                  onClick={() => setCopySize("small")}
                  style={{
                    padding: "0.4rem 0.8rem",
                    backgroundColor:
                      copySize === "small" ? "#0056b3" : "#6c757d",
                    color: "white",
                    border: "none",
                    borderRadius: "6px 0 0 6px",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    fontWeight: copySize === "small" ? "bold" : "normal",
                  }}
                >
                  Small
                </button>
                <button
                  onClick={() => setCopySize("large")}
                  style={{
                    padding: "0.4rem 0.8rem",
                    backgroundColor:
                      copySize === "large" ? "#0056b3" : "#6c757d",
                    color: "white",
                    border: "none",
                    borderRadius: "0 6px 6px 0",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    fontWeight: copySize === "large" ? "bold" : "normal",
                  }}
                >
                  Large
                </button>
              </div>

              <button
                onClick={() => handleCopySelected(copySize)}
                style={{
                  padding: "0.6rem 1.2rem",
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Copy {selectedGlyphs.length} (
                {copySize === "small" ? "Small" : "Large"})
              </button>

              <button
                onClick={handleSaveDocument}
                disabled={saving}
                style={{
                  padding: "0.6rem 1.2rem",
                  backgroundColor: saving ? "#6c757d" : "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: saving ? "not-allowed" : "pointer",
                  fontWeight: "bold",
                }}
              >
                {saving ? "Saving..." : "Save Document"}
              </button>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "12px",
              padding: "12px",
              backgroundColor: "#ffffff",
              borderRadius: "8px",
              overflowX: "auto",
              whiteSpace: "nowrap",
            }}
          >
            {selectedGlyphs.map((glyph, index) => (
              <div
                key={`${glyph.id}-${index}`} // unique key for duplicates
                style={{
                  position: "relative",
                  display: "inline-flex",
                  flexDirection: "column",
                  alignItems: "center",
                  backgroundColor: "#f8f9fa",
                  padding: "8px",
                  borderRadius: "8px",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                }}
              >
                {/* Improved Remove Button */}
                <button
                  onClick={() =>
                    setSelectedGlyphs((prev) =>
                      prev.filter((_, i) => i !== index),
                    )
                  }
                  style={{
                    position: "absolute",
                    top: "0",
                    right: "0",
                    transform: "translate(40%, -40%)", // Perfectly centers on the top-right corner
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    backgroundColor: "#dc3545", // Nice red
                    color: "white",
                    border: "none",
                    fontSize: "18px",
                    fontWeight: "bold",
                    lineHeight: "1",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                    zIndex: 10,
                    transition: "all 0.2s ease",
                  }}
                  title="Remove this glyph"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#c82333";
                    e.currentTarget.style.transform =
                      "translate(40%, -40%) scale(1.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#dc3545";
                    e.currentTarget.style.transform =
                      "translate(40%, -40%) scale(1)";
                  }}
                >
                  ×
                </button>

                <img
                  src={`http://localhost:3000/api/glyphs/${glyph.id}.svg`}
                  alt={glyph.id}
                  width={60}
                  height={60}
                  style={{ imageRendering: "pixelated" }} // optional: better for icons
                />
                <span
                  style={{
                    fontSize: "0.8rem",
                    marginTop: "4px",
                    color: "#333",
                  }}
                >
                  {glyph.id}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {glyphs.map((glyph, index) => {
          // We no longer highlight "selected" the same way — since we allow multiples
          // Optional: you can still show a subtle indicator if at least one is selected
          const count = selectedGlyphs.filter((g) => g.id === glyph.id).length;

          return (
            <div
              key={glyph.id}
              onClick={(e) => handleGlyphClick(glyph, index, e)}
              title={`${glyph.id} (Click to add, Shift+Click for range, Ctrl+Click to toggle)`}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "0.5rem",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "all 0.2s",
                backgroundColor: count > 0 ? "#e7f1ff" : "transparent",
                border: count > 0 ? "3px solid #007bff" : "1px solid #444",
                boxShadow:
                  count > 0 ? "0 0 8px rgba(0, 123, 255, 0.3)" : "none",
                width: "100px",
                height: "100px",
                justifyContent: "center",
                position: "relative",
              }}
            >
              {count > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-8px",
                    left: "-8px",
                    backgroundColor: "#007bff",
                    color: "white",
                    borderRadius: "50%",
                    width: "24px",
                    height: "24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.8rem",
                    fontWeight: "bold",
                  }}
                >
                  {count}
                </span>
              )}
              <img
                src={`http://localhost:3000/api/glyphs/${glyph.id}.svg`}
                alt={glyph.id}
                width={60}
                height={60}
              />
              <span
                style={{
                  marginTop: "0.5rem",
                  fontSize: "0.9rem",
                  color: "inherit",
                }}
              >
                {glyph.id}
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
}
