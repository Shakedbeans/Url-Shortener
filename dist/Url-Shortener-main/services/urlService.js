"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UrlService = void 0;
const index_1 = require("../models/index");
class UrlService {
    static async createShortUrl(originalUrl, shortCode, userId = null) {
        const url = await index_1.Url.create({
            originalUrl,
            shortCode,
            userId
        });
        return url;
    }
    static async getUrlByShortCode(shortCode) {
        const url = await index_1.Url.findOne({ where: { shortCode } });
        return url;
    }
    static async incrementClicks(urlId) {
        await index_1.Url.increment('clicks', { where: { id: urlId } });
    }
}
exports.UrlService = UrlService;
