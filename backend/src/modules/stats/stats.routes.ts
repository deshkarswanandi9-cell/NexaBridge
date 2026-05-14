import { Router } from 'express';
import { getAdminStats, getOrgStats, getPlatformOverview } from './stats.controller';

const router = Router();

router.get('/admin', getAdminStats);
router.get('/org/:orgId', getOrgStats);
router.get('/overview', getPlatformOverview);

export default router;
