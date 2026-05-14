import { Router } from 'express';
import { suggestTeam, formTeam, getSkillGap } from './matchmaking.controller';

const router = Router();

router.post('/suggest', suggestTeam);
router.post('/form-team', formTeam);
router.get('/skill-gap/:userId/:problemId', getSkillGap);

export default router;
