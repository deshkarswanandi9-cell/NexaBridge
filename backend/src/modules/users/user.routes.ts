import { Router } from 'express';
import { getProfile, updateProfile, addSkill, searchUsers, removeSkill } from './user.controller';

const router = Router();

router.get('/search', searchUsers);
router.get('/:id', getProfile);
router.put('/:id', updateProfile);
router.post('/:id/skills', addSkill);
router.delete('/:id/skills/:skillId', removeSkill);

export default router;
