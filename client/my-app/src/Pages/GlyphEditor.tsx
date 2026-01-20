import { useState, useEffect, useRef } from "react";

interface Glyph {
  id: string;
  filename: string;
}

export default function GlyphEditor() {
  const [editorGlyphs, setEditorGlyphs] = useState<Glyph[]>([]);
  const [isPasting, setIsPasting] = useState(false);
  const pasteAreaRef = useRef<HTMLDivElement>(null);

  // Focus the paste area on mount
  useEffect(() => {
    if (pasteAreaRef.current) {
      pasteAreaRef.current.focus();
    }
  }, []);

  // Helper: Extract glyph IDs from HTML clipboard content
  const extractGlyphIdsFromHTML = (html: string): Glyph[] => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");

      const glyphs: Glyph[] = [];

      // Look for divs with data-glyph-id attribute (our format)
      const glyphDivs = doc.querySelectorAll("div[data-glyph-id]");

      if (glyphDivs.length > 0) {
        glyphDivs.forEach((div) => {
          const glyphId = div.getAttribute("data-glyph-id");
          if (glyphId) {
            glyphs.push({
              id: glyphId.toUpperCase(),
              filename: `${glyphId.toUpperCase()}.svg`,
            });
          }
        });
        return glyphs;
      }

      // Fallback: Look for SVGs with data-glyph-id
      const svgs = doc.querySelectorAll("svg[data-glyph-id]");
      if (svgs.length > 0) {
        svgs.forEach((svg) => {
          const glyphId = svg.getAttribute("data-glyph-id");
          if (glyphId) {
            glyphs.push({
              id: glyphId.toUpperCase(),
              filename: `${glyphId.toUpperCase()}.svg`,
            });
          }
        });
        return glyphs;
      }

      return [];
    } catch (err) {
      console.error("HTML parsing failed:", err);
      return [];
    }
  };

  // Handle paste event
  const handlePaste = async (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsPasting(true);

    try {
      const clipboardData = e.clipboardData;

      // STEP 1: Try to parse text/html for SVG content first
      const html = clipboardData.getData("text/html");
      if (html && (html.includes("<svg") || html.includes("data-glyph-id"))) {
        try {
          const glyphsFromHTML = extractGlyphIdsFromHTML(html);
          if (glyphsFromHTML.length > 0) {
            setEditorGlyphs((prev) => [...prev, ...glyphsFromHTML]);
            setIsPasting(false);
            return;
          }
        } catch (err) {
          console.warn(
            "Failed to parse HTML SVG, trying text/plain fallback",
            err,
          );
        }
      }

      // STEP 2: Fallback to text/plain (glyph ID codes)
      const plainText = clipboardData.getData("text/plain").trim();
      if (plainText) {
        const ids = plainText.split(/\s+/).filter(Boolean);
        if (ids.length > 0) {
          const newGlyphs: Glyph[] = ids.map((id) => ({
            id: id.toUpperCase(),
            filename: `${id.toUpperCase()}.svg`,
          }));

          setEditorGlyphs((prev) => [...prev, ...newGlyphs]);
          setIsPasting(false);
          return;
        }
      }

      // No valid data found
      console.warn("No valid glyph data found in clipboard");
      alert(
        "No valid glyph data in clipboard. Copy glyphs from the search tab first.",
      );
      setIsPasting(false);
    } catch (err) {
      console.error("Paste failed:", err);
      alert("Failed to process pasted content.");
      setIsPasting(false);
    }
  };

  // Remove a single glyph from editor
  const removeGlyph = (index: number) => {
    setEditorGlyphs((prev) => prev.filter((_, i) => i !== index));
  };

  // Clear all glyphs
  const clearEditor = () => setEditorGlyphs([]);

  return (
    <div style={{ padding: "1rem", minHeight: "300px" }}>
      <h2>Glyph Editor (Paste here)</h2>

      {/* Focusable paste area */}
      <div
        ref={pasteAreaRef}
        tabIndex={0}
        onPaste={handlePaste}
        onClick={() => pasteAreaRef.current?.focus()}
        style={{
          border: "2px dashed #666",
          padding: "2rem",
          minHeight: "200px",
          marginBottom: "1rem",
          backgroundColor: "#1e1e1e",
          color: "#ccc",
          outline: "none",
          cursor: "text",
          borderRadius: "8px",
        }}
      >
        {isPasting ? (
          <p style={{ textAlign: "center" }}>Pasting glyphs...</p>
        ) : editorGlyphs.length === 0 ? (
          <p style={{ textAlign: "center", color: "#888" }}>
            Click here and press <strong>Ctrl+V</strong> (or{" "}
            <strong>Cmd+V</strong>) to paste glyphs
          </p>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            {editorGlyphs.map((glyph, index) => (
              <div
                key={`${glyph.id}-${index}`}
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "0.8rem",
                  backgroundColor: "#2a2a2a",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                }}
              >
                {/* Improved Red Circle Delete Button */}
                <button
                  onClick={() => removeGlyph(index)}
                  title="Remove this glyph"
                  style={{
                    position: "absolute",
                    top: "0",
                    right: "0",
                    transform: "translate(40%, -40%)", // Perfect top-right corner centering
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    backgroundColor: "#dc3545", // Nice red color
                    color: "white",
                    border: "none",
                    fontSize: "18px",
                    fontWeight: "bold",
                    lineHeight: "1",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.4)",
                    zIndex: 10,
                    transition: "all 0.2s ease",
                  }}
                  // Optional hover effect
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
                  width={80}
                  height={80}
                  style={{ imageRendering: "pixelated" }} // optional: better for pixel glyphs
                />
                <span
                  style={{
                    marginTop: "0.5rem",
                    fontSize: "0.9rem",
                    color: "#ddd",
                  }}
                >
                  {glyph.id}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Editor controls */}
      {editorGlyphs.length > 0 && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          <h3 style={{ margin: 0 }}>
            Editor Content ({editorGlyphs.length} glyphs)
          </h3>
          <button
            onClick={clearEditor}
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: "#ff4d4d",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  );
}
