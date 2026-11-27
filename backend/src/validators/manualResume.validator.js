
import sanitizeHtml from "sanitize-html";

const MAX_HTML_SIZE = 1.5 * 1024 * 1024;
const MAX_CSS_SIZE = 750 * 1024;

export const validatePdfPayload = (body) => {
  const { html, css = "" } = body || {};

  if (typeof html !== "string" || !html.trim()) {
    throw new Error("Resume HTML is required.");
  }

  if (typeof css !== "string") {
    throw new Error("Resume CSS must be a string.");
  }

  if (Buffer.byteLength(html, "utf8") > MAX_HTML_SIZE) {
    throw new Error("Resume HTML is too large.");
  }

  if (Buffer.byteLength(css, "utf8") > MAX_CSS_SIZE) {
    throw new Error("Resume CSS is too large.");
  }

  // Prevent breaking out of the generated style element.
  if (/<\/style/i.test(css)) {
    throw new Error("Invalid CSS content.");
  }

  const cleanHtml = sanitizeHtml(html, {
    allowedTags: [
      "div", "section", "article", "header", "footer",
      "main", "aside", "span", "p", "h1", "h2", "h3",
      "h4", "h5", "h6", "ul", "ol", "li", "a",
      "strong", "b", "em", "i", "u", "br", "hr",
      "table", "thead", "tbody", "tr", "th", "td"
    ],
    allowedAttributes: {
      "*": ["class", "style", "id", "title", "role"],
      a: ["href", "target", "rel"]
    },
    allowedSchemes: ["https", "mailto", "tel"],
    allowProtocolRelative: false
  });

  if (!cleanHtml.trim()) {
    throw new Error("Resume HTML is invalid.");
  }

  return { html: cleanHtml, css };
};
