const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const fs = require("node:fs/promises");
const path = require("node:path");

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "products.json");
const MAX_BILL_BYTES = 2 * 1024 * 1024;

app.disable("x-powered-by");
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "4mb" }));
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: "draft-7", legacyHeaders: false }));

async function readProducts() {
  try {
    const data = JSON.parse(await fs.readFile(DATA_FILE, "utf8"));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function writeProducts(products) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const temporaryFile = DATA_FILE + "." + process.pid + ".tmp";
  await fs.writeFile(temporaryFile, JSON.stringify(products, null, 2), "utf8");
  await fs.rename(temporaryFile, DATA_FILE);
}

function validateProduct(product) {
  if (!product || typeof product !== "object" || Array.isArray(product)) return "Invalid product record.";
  if (typeof product.id !== "string" || product.id.length > 80) return "A valid product ID is required.";
  if (typeof product.name !== "string" || !product.name.trim() || product.name.length > 70) return "Product name is required (maximum 70 characters).";
  if (typeof product.purchaseDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(product.purchaseDate)) return "A valid purchase date is required.";
  if (!Number.isFinite(Number(product.price)) || Number(product.price) < 0) return "Price must be a non-negative number.";
  if (!Number.isInteger(Number(product.warrantyMonths)) || Number(product.warrantyMonths) < 0 || Number(product.warrantyMonths) > 240) return "Warranty duration must be between 0 and 240 months.";
  for (const field of ["brand", "category", "seller", "notes", "billName", "warrantyEnd"]) {
    if (product[field] !== undefined && typeof product[field] !== "string") return field + " must be text.";
  }
  if (product.notes && product.notes.length > 300) return "Notes must be 300 characters or fewer.";
  if (product.billData) {
    const match = /^data:(application\/pdf|image\/jpeg|image\/png);base64,([A-Za-z0-9+/=]+)$/.exec(product.billData);
    if (!match) return "Bill must be a PDF, JPG or PNG file.";
    if (Math.floor(match[2].length * 3 / 4) > MAX_BILL_BYTES) return "Bill file must be 2 MB or smaller.";
  }
  return null;
}

app.get("/api/health", (req, res) => res.json({ status: "ok", service: "Warranty and Bill Management API" }));

app.get("/api/products", async (req, res, next) => {
  try {
    res.set("Cache-Control", "no-store");
    res.json(await readProducts());
  } catch (error) { next(error); }
});

app.put("/api/products", async (req, res, next) => {
  try {
    const products = req.body?.products;
    if (!Array.isArray(products)) return res.status(400).json({ error: "Request must contain a products array." });
    if (products.length > 500) return res.status(400).json({ error: "A maximum of 500 products is supported." });
    const ids = new Set();
    for (const product of products) {
      const issue = validateProduct(product);
      if (issue) return res.status(400).json({ error: issue });
      if (ids.has(product.id)) return res.status(400).json({ error: "Duplicate product ID detected." });
      ids.add(product.id);
    }
    await writeProducts(products);
    res.json({ message: "Products saved successfully.", count: products.length });
  } catch (error) { next(error); }
});

app.get("/api/message", (req, res) => res.json({ message: "Warranty and Bill Management backend is running." }));
app.use(express.static(path.join(__dirname, "public")));
app.get("*", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.use((error, req, res, next) => {
  console.error(error);
  if (error.type === "entity.too.large") return res.status(413).json({ error: "Request is too large. Bill files must be 2 MB or smaller." });
  res.status(500).json({ error: "An unexpected server error occurred." });
});

async function start() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  app.listen(PORT, () => console.log("Warranty and Bill Management Project is running at http://localhost:" + PORT));
}
if (require.main === module) start();
module.exports = app;
