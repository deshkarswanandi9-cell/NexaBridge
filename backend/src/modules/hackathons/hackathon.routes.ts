import { Router } from 'express';
import { getHackathons, getHackathonById, createHackathon } from './hackathon.controller';

const router = Router();

router.get('/', getHackathons);
router.get('/:id', getHackathonById);
router.post('/', createHackathon);

export default router;
