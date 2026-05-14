import { Router } from 'express';
import {
  getTeam, inviteMember, updateMember,
  getMessages, getTasks, createTask, updateTask,
  createProject, getProject,
} from './team.controller';

const router = Router();

router.get('/:id', getTeam);
router.post('/:id/invite', inviteMember);
router.put('/:id/members/:userId', updateMember);
router.get('/messages/:teamId', getMessages);
router.get('/tasks/:projectId', getTasks);
router.post('/tasks', createTask);
router.put('/tasks/:id', updateTask);
router.post('/projects', createProject);
router.get('/projects/:teamId', getProject);

export default router;
