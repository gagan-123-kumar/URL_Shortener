import { Url } from "../Model/Url.js";
import shortid from "shortid";

export const shortUrl = async (req, res) => {
  let longUrl = req.body.longUrl.trim();

  // ensure URL has http/https
  if (!longUrl.startsWith("http://") && !longUrl.startsWith("https://")) {
    longUrl = "http://" + longUrl;
  }
  const shortCode = shortid.generate();
  const shortUrl = `http://localhost:1000/${shortCode}`;

  // console.log("Generated short URL =", shortUrl);

  // save to database
  const newUrl = new Url({ shortCode, longUrl });
  await newUrl.save(); 
  // render again with shortUrl
  res.render("index.ejs", { shortUrl });
};

export const getOriginalUrl = async (req, res) => {
  const shortCode = req.params.shortCode; 
  const foundUrl = await Url.findOne({ shortCode }); 
  if (foundUrl) {
    res.redirect(foundUrl.longUrl);
  } else {
    res.status(404).send("Invalid short URL");
  }
};
