import { Url } from '../models/index.js';
export class UrlService {
    static async createShortUrl(originalUrl, shortCode, userId = null) {
        const url = await Url.create({
            originalUrl,
            shortCode,
            userId
        });
        return url;
    }
    static async getUrlByShortCode(shortCode) {
        const url = await Url.findOne({ where: { shortCode } });
        return url;
    }
    static async incrementClicks(urlId) {
        await Url.increment('clicks', { where: { id: urlId } });
    }
}
