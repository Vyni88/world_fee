const API_BASE = "http://localhost:3001";

export async function fetchTextFromUrl(url) {
  const response = await fetch(
    `${API_BASE}/api/extract-text?url=${encodeURIComponent(url)}`
  );
  const body = await response.json();

  if (!response.ok) {
    throw new Error(body.error || "Could not fetch content from that URL.");
  }

  return body.text;
}
