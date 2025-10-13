import { UrlService } from '../services/urlService.js';

export class UrlController {
  static async shortenUrl(req, res) {
    try {
      const { originalUrl, customCode } = req.body;
      const shortCode = customCode || Math.random().toString(36).substring(2, 8);
      
      const url = await UrlService.createShortUrl(originalUrl, shortCode);
      
      res.json({
        success: true,
        shortUrl: `http://localhost:3000/${url.shortCode}`,
        originalUrl: url.originalUrl
      });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async redirectUrl(req, res) {
    try {
      const { shortCode } = req.params;
      const url = await UrlService.getUrlByShortCode(shortCode);
      
      if (!url) {
        return res.status(404).json({ success: false, message: 'URL not found' });
      }

      await UrlService.incrementClicks(url.id);
      res.redirect(url.originalUrl);
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}