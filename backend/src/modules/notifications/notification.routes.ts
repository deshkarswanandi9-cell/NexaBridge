import { Router } from 'express';
import { getNotifications, markRead } from './notification.controller';

const router = Router();

router.get('/', getNotifications);
router.put('/:id/read', markRead);

export default router;
