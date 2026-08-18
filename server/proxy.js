import express from "express";
import cors from "cors";

const PORT = process.env.PORT || 3001;
const MAX_TEXT_LENGTH = 20000;

const BLOCKED_HOSTNAMES = new Set(["localhost", "0.0.0.0", "::1"]);

function isPrivateAddress(hostname) {
  if (BLOCKED_HOSTNAMES.has(hostname)) return true;

  const ipv4 = hostname.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!ipv4) return false;

  const [a, b] = ipv4.slice(1).map(Number);
  return (
    a === 127 ||
    a === 10 ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 169 && b === 254)
  );
}

function extractTextFromHtml(html) {
  const withoutNonContent = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ");

  const withoutTags = withoutNonContent.replace(/<[^>]+>/g, " ");

  return withoutTags
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_TEXT_LENGTH);
}

const app = express();
app.use(cors());

app.get("/api/extract-text", async (req, res) => {
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ error: "Missing 'url' query parameter." });
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(url);
  } catch {
    return res.status(400).json({ error: "Invalid URL." });
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    return res.status(400).json({ error: "URL must use http or https." });
  }

  if (isPrivateAddress(parsedUrl.hostname)) {
    return res.status(400).json({ error: "URL host is not allowed." });
  }

  try {
    const response = await fetch(parsedUrl, {
      headers: { "User-Agent": "WordFrequencyApp/1.0" },
    });

    if (!response.ok) {
      return res
        .status(502)
        .json({ error: `Failed to fetch URL (status ${response.status}).` });
    }

    const html = await response.text();
    res.json({ text: extractTextFromHtml(html) });
  } catch {
    res.status(502).json({ error: "Could not reach the provided URL." });
  }
});

app.listen(PORT, () => {
  console.log(`Word Frequency proxy server running on http://localhost:${PORT}`);
});
