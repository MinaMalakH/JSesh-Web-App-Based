/**
 * Standard JSesh quadrat sizing utility
 * JSesh typically uses 1800×1800 as base unit
 * For web MVP, we use 100px as our standard cell
 */

export const QUADRAT_CONFIG = {
  SIZE_PX: 100, // Standard cell size in pixels
  VIEWBOX_BASE: 1800, // JSesh standard viewBox
} as const;

/**
 * Ensure SVG has proper viewBox attribute
 * If missing, assume JSesh standard
 */
export function ensureSVGViewBox(svgContent: string): string {
  try {
    if (!svgContent.includes("viewBox")) {
      return svgContent.replace(
        "<svg",
        `<svg viewBox="0 0 ${QUADRAT_CONFIG.VIEWBOX_BASE} ${QUADRAT_CONFIG.VIEWBOX_BASE}"`,
      );
    }
    return svgContent;
  } catch (err) {
    console.error("SVG viewBox addition failed:", err);
    return svgContent;
  }
}

/**
 * Get CSS for glyph cell container
 */
export function getGlyphCellStyle(): React.CSSProperties {
  return {
    width: `${QUADRAT_CONFIG.SIZE_PX}px`,
    height: `${QUADRAT_CONFIG.SIZE_PX}px`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #e0e0e0",
    borderRadius: "4px",
    backgroundColor: "#fafafa",
    cursor: "pointer",
    transition: "all 0.15s ease",
    flexShrink: 0,
  };
}

/**
 * Get selected cell style
 */
export function getSelectedGlyphCellStyle(): React.CSSProperties {
  return {
    ...getGlyphCellStyle(),
    border: "3px solid #007bff",
    backgroundColor: "#e7f1ff",
    boxShadow: "0 0 8px rgba(0, 123, 255, 0.3)",
  };
}
