import express from "express";
import mongoose from "mongoose";
import { shortUrl, getOriginalUrl } from "./Controller/url.js";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, { dbName: "PracticeDB" })
  .then(() => console.info("Database Connected"))
  .catch((err) => console.error(err));

// render home page
app.get("/", (req, res) => {
  const shortUrl = req.query.shortUrl || null;
  res.render("index", { shortUrl });
});

// short url logic
app.post("/short", shortUrl);

// redirect to original url using short code
app.get("/:shortCode", getOriginalUrl);

const port = process.env.PORT || 1000;
app.listen(port, () => console.log(`Server running on port ${port}`));
