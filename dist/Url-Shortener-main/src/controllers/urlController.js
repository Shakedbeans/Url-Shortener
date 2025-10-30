import { UrlService } from '../services/urlService.js';
export class UrlController {
    static async shortenUrl(req, res) {
        try {
            const { originalUrl, customCode } = req.body;
            if (!originalUrl) {
                res.status(400).json({ success: false, message: 'Original URL is required' });
                return;
            }
            const shortCode = customCode || Math.random().toString(36).substring(2, 8);
            const url = await UrlService.createShortUrl(originalUrl, shortCode);
            res.json({
                success: true,
                shortUrl: `http://localhost:3000/${url.shortCode}`,
                originalUrl: url.originalUrl
            });
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
            res.status(400).json({ success: false, message: errorMessage });
        }
    }
    static async redirectUrl(req, res) {
        try {
            const { shortCode } = req.params;
            const url = await UrlService.getUrlByShortCode(shortCode);
            if (!url) {
                res.status(404).json({ success: false, message: 'URL not found' });
                return;
            }
            await UrlService.incrementClicks(url.id);
            res.redirect(url.originalUrl);
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
            res.status(500).json({ success: false, message: errorMessage });
        }
    }
}
