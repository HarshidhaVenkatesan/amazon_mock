import express from "express";
import multer from "multer";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 15 * 1024 * 1024 } });

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (_req, res) => res.json({ ok: true, mode: process.env.CAM_MODE || "mock" }));

app.post("/api/cam/ingest", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded." });

    const md5 = crypto.createHash("md5").update(req.file.buffer).digest("hex");
    if ((process.env.CAM_MODE || "mock").toLowerCase() !== "live") {
      return res.json({
        ok: true, mode: "mock", status: "MOCK_INGESTED",
        fileName: req.file.originalname, fileSizeInBytes: req.file.size, md5,
        message: "Document accepted by the local mock CAM adapter."
      });
    }

    const required = ["CAM_CSRF", "CAM_PERSON_ID", "CAM_ALEXA_APP"];
    const missing = required.filter((key) => !process.env[key]);
    if (missing.length) return res.status(500).json({ error: `Missing Render environment variables: ${missing.join(", ")}` });

    const url = new URL(process.env.CAM_UPLOAD_URL || "https://metis-preview.amazon.com/v1/nodes/multiform-upload");
    url.searchParams.set("name", req.file.originalname);
    url.searchParams.set("fileSizeInBytes", String(req.file.size));
    url.searchParams.set("conflictResolution", "RENAME");
    url.searchParams.set("commitUpload", "false");
    url.searchParams.set("processingConfigKey", process.env.CAM_PROCESSING_CONFIG_KEY || "ALEXA_WEB");

    const form = new FormData();
    form.append("file", new Blob([req.file.buffer], { type: req.file.mimetype || "application/pdf" }), req.file.originalname);
    form.append("fileMetadata", "{}");

    const headers = {
      "csrf": process.env.CAM_CSRF,
      "personId": process.env.CAM_PERSON_ID,
      "x-amzn-alexa-app": process.env.CAM_ALEXA_APP,
      "Referer": process.env.CAM_REFERER || "https://alexa.amazon.com/",
      "Accept-Language": "en-US",
      "x-amzn-file-md5": md5
    };
    if (process.env.CAM_REQUEST_ID) headers["x-amzn-RequestId"] = process.env.CAM_REQUEST_ID;

    const upstream = await fetch(url, { method: "POST", headers, body: form });
    const upstreamBody = await upstream.text();
    return res.status(upstream.status).json({
      ok: upstream.ok,
      mode: "live",
      upstreamStatus: upstream.status,
      fileName: req.file.originalname,
      md5,
      note: "Initial request uses commitUpload=false. Check CAM response for any required follow-up upload/commit step.",
      upstreamResponse: upstreamBody
    });
  } catch (error) {
    console.error("CAM ingestion error:", error);
    return res.status(502).json({ error: "CAM request failed", detail: error.message });
  }
});

const port = process.env.PORT || 10000;
app.listen(port, "0.0.0.0", () => console.log(`App listening on ${port}`));
