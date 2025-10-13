import express from 'express';
import { UrlController } from '../controllers/urlController.js';

const router = express.Router();

router.post('/shorten', UrlController.shortenUrl);
router.get('/:shortCode', UrlController.redirectUrl);

export default router;