import { Url } from '../models/index';

export class UrlService {
  static async createShortUrl(originalUrl: string, shortCode: string, userId: number | null = null) {
    const url = await Url.create({
      originalUrl,
      shortCode,
      userId
    });
    return url;
  }

  static async getUrlByShortCode(shortCode: string) {
    const url = await Url.findOne({ where: { shortCode } });
    return url;
  }

  static async incrementClicks(urlId: number) {
    await Url.increment('clicks', { where: { id: urlId } });
  }
} 