import Url from "../models/Url.js";
import { isValidUrl, generateShortcode } from "../utils/helpers.js";

export const createShortUrl = async (req, res) => {
  try {
    const { url, validity = 30, shortcode } = req.body;
    if (!url || !isValidUrl(url)) {
      return res.status(400).json({ error: "Invalid or missing URL" });
    }

    let customCode = shortcode || generateShortcode();

    const existing = await Url.findOne({ shortcode: customCode });
    if (existing) {
      return res.status(409).json({ error: "Shortcode already exists" });
    }

    const expiryAt = new Date(Date.now() + validity * 60 * 1000);

    const newEntry = await Url.create({
      url,
      shortcode: customCode,
      expiryAt,
    });

    return res.status(201).json({
      shortLink: `${req.protocol}://${req.get("host")}/${customCode}`,
      expiry: expiryAt.toISOString(),
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const getShortUrlStats = async (req, res) => {
  try {
    const { shortcode } = req.params;

    const urlDoc = await Url.findOne({ shortcode });
    if (!urlDoc) {
      return res.status(404).json({ error: "Shortcode does not exist" });
    }

    const stats = {
      url: urlDoc.url,
      createdAt: urlDoc.createdAt,
      expiry: urlDoc.expiryAt,
      totalClicks: urlDoc.clicks,
      clickDetails: urlDoc.clickDetails,
    };

    return res.status(200).json(stats);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const handleRedirect = async (req, res) => {
  try {
    const { shortcode } = req.params;

    const urlDoc = await Url.findOne({ shortcode });
    if (!urlDoc) {
      return res.status(404).json({ error: "Shortcode not found" });
    }

    if (new Date() > urlDoc.expiryAt) {
      return res.status(410).json({ error: "Shortlink has expired" });
    }

    urlDoc.clicks += 1;
    urlDoc.clickDetails.push({
      timestamp: new Date(),
      referrer: req.get("Referrer") || "unknown",
      geo: req.ip || "unknown",
    });

    await urlDoc.save();

    return res.redirect(urlDoc.url);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
};
