import { Request, Response } from 'express';
import prisma from '../../config/prisma';

export const createProblem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { org_id, title, description, domain, difficulty_level, team_size_min, team_size_max, deadline, tags, reward_info } = req.body;

    if (!org_id || !title || !description || !domain || !deadline) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const problem = await prisma.problemStatement.create({
      data: {
        org_id: String(org_id),
        title: String(title),
        description: String(description),
        domain: String(domain),
        difficulty_level: String(difficulty_level),
        team_size_min: Number(team_size_min) || 1,
        team_size_max: Number(team_size_max) || 10,
        deadline: new Date(deadline),
        status: 'open',
        tags: Array.isArray(tags) ? tags : [],
        reward_info: reward_info ? String(reward_info) : null
      }
    });

    res.status(201).json(problem);
  } catch (error) {
    console.error('Create problem error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getProblems = async (req: Request, res: Response): Promise<void> => {
  const problems = await prisma.problemStatement.findMany({
    where: { status: 'open' }
  });
  res.json(problems);
};

export const getProblem = async (req: Request, res: Response): Promise<void> => {
  const id = String(req.params.id);
  const problem = await prisma.problemStatement.findUnique({
    where: { id },
    include: { teams: true }
  });

  if (!problem) {
    res.status(404).json({ error: 'Problem not found' });
    return;
  }
  res.json(problem);
};

export const updateProblem = async (req: Request, res: Response): Promise<void> => {
  const id = String(req.params.id);
  const updates = req.body;

  if (updates.deadline) {
    updates.deadline = new Date(updates.deadline);
  }

  const problem = await prisma.problemStatement.update({
    where: { id },
    data: updates
  });

  res.json(problem);
};

export const applyToProblem = async (req: Request, res: Response): Promise<void> => {
  const id = String(req.params.id); // problem_id
  const { user_id, cover_note } = req.body;

  const application = await prisma.application.create({
    data: {
      user_id: String(user_id),
      problem_id: id,
      cover_note: cover_note ? String(cover_note) : null,
      status: 'pending'
    }
  });

  res.status(201).json(application);
};
