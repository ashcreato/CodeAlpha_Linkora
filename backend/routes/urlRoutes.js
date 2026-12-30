
const express = require("express");
const { nanoid } = require("nanoid");
const Url = require("../models/Url");

const router = express.Router();


// 1. Create Short URL with Custom Alias and Expiry
router.post("/shorten", async (req, res) => {
    try {
        const { originalUrl, customAlias, expiresAt } = req.body;

        if (!originalUrl) {
            return res.status(400).json({
                message: "Please provide a URL"
            });
        }

        let parsedUrl;

        try {
            parsedUrl = new URL(originalUrl);
        } catch {
            return res.status(400).json({
                message: "Invalid URL"
            });
        }

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            return res.status(400).json({
                message: "Only HTTP and HTTPS URLs are allowed"
            });
        }

        // Validate expiry date
        let expiryDate = null;

        if (expiresAt) {
            expiryDate = new Date(expiresAt);

            if (isNaN(expiryDate.getTime()) || expiryDate <= new Date()) {
                return res.status(400).json({
                    message: "Expiry date must be a valid future date"
                });
            }
        }

        // Generate short code
        let shortCode = nanoid(7);

        // Custom Alias Validation
        if (customAlias) {
            if (!/^[a-zA-Z0-9-]{3,30}$/.test(customAlias)) {
                return res.status(400).json({
                    message: "Alias must be 3-30 characters and contain only letters, numbers, and hyphens"
                });
            }

            const existingUrl = await Url.findOne({
                shortCode: customAlias
            });

            if (existingUrl) {
                return res.status(409).json({
                    message: "This custom alias is already taken"
                });
            }

            shortCode = customAlias;
        }

        const newUrl = new Url({
            originalUrl,
            shortCode,
            expiresAt: expiryDate
        });

        await newUrl.save();

        res.status(201).json({
            message: "Short URL created successfully",
            shortUrl: `http://localhost:5000/api/${shortCode}`,
            originalUrl: newUrl.originalUrl,
            shortCode: newUrl.shortCode,
            expiresAt: newUrl.expiresAt
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// 2. Get All URLs and Analytics
router.get("/urls", async (req, res) => {
    try {
        const urls = await Url.find().sort({ createdAt: -1 });

        const totalLinks = urls.length;

        const totalClicks = urls.reduce(
            (total, url) => total + url.clicks,
            0
        );

        res.status(200).json({
            totalLinks,
            totalClicks,
            urls
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// 3. Delete Short URL
router.delete("/urls/:id", async (req, res) => {
    try {
        const deletedUrl = await Url.findByIdAndDelete(
            req.params.id
        );

        if (!deletedUrl) {
            return res.status(404).json({
                message: "URL not found"
            });
        }

        res.status(200).json({
            message: "URL deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// 4. Redirect Short URL
router.get("/:shortCode", async (req, res) => {
    try {
        const { shortCode } = req.params;

        const url = await Url.findOne({ shortCode });

        if (!url) {
            return res.status(404).json({
                message: "Short URL not found"
            });
        }

        // Check link expiry
        if (url.expiresAt && url.expiresAt <= new Date()) {
            return res.status(410).json({
                message: "This link has expired"
            });
        }

        // Increase click count
        url.clicks += 1;
        await url.save();

        // Redirect to original URL
        return res.redirect(url.originalUrl);

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


module.exports = router;
