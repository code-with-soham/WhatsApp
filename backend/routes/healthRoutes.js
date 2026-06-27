import express from 'express';
import { checkLiveness, checkReadiness } from '../controllers/healthController.js';

const router = express.Router();

router.get('/live', checkLiveness);
router.get('/ready', checkReadiness);

export default router;
