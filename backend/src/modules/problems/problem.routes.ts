import { Router } from 'express';
import { createProblem, getProblems, getProblem, updateProblem, applyToProblem } from './problem.controller';

const router = Router();

router.get('/', getProblems);
router.post('/', createProblem);
router.get('/:id', getProblem);
router.put('/:id', updateProblem);
router.post('/:id/apply', applyToProblem);

export default router;
