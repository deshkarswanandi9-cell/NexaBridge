import { Request, Response } from 'express';
import prisma from '../../config/prisma';

export const getTeam = async (req: Request, res: Response): Promise<void> => {
  const id = String(req.params.id);
  const team = await prisma.team.findUnique({
    where: { id },
    include: {
      members: { include: { user: true } },
      projects: true,
      problem: true,
    },
  });
  if (!team) {
    res.status(404).json({ error: 'Team not found' });
    return;
  }
  res.json(team);
};

export const inviteMember = async (req: Request, res: Response): Promise<void> => {
  const id = String(req.params.id);
  const { user_id } = req.body;
  const member = await prisma.teamMember.create({
    data: { team_id: id, user_id: String(user_id), role: 'member', status: 'invited' },
  });
  res.status(201).json(member);
};

export const updateMember = async (req: Request, res: Response): Promise<void> => {
  const id = String(req.params.id);
  const userId = String(req.params.userId);
  const { status } = req.body;
  const member = await prisma.teamMember.updateMany({
    where: { team_id: id, user_id: userId },
    data: { status },
  });
  res.json(member);
};

export const getMessages = async (req: Request, res: Response): Promise<void> => {
  const teamId = String(req.params.teamId);
  const page = Number(req.query.page) || 1;
  const limit = 50;
  const messages = await prisma.message.findMany({
    where: { team_id: teamId },
    include: { sender: { select: { id: true, name: true, avatar_url: true } } },
    orderBy: { created_at: 'desc' },
    take: limit,
    skip: (page - 1) * limit,
  });
  res.json(messages.reverse());
};

export const getTasks = async (req: Request, res: Response): Promise<void> => {
  const projectId = String(req.params.projectId);
  const tasks = await prisma.task.findMany({
    where: { project_id: projectId },
    include: { comments: { include: { user: true } } },
    orderBy: { due_date: 'asc' },
  });
  res.json(tasks);
};

export const createTask = async (req: Request, res: Response): Promise<void> => {
  const { project_id, assigned_to, title, description, priority, due_date } = req.body;
  const task = await prisma.task.create({
    data: {
      project_id: String(project_id),
      assigned_to: assigned_to ? String(assigned_to) : undefined,
      title,
      description,
      priority,
      status: 'todo',
      due_date: due_date ? new Date(due_date) : null,
    },
  });
  res.status(201).json(task);
};

export const updateTask = async (req: Request, res: Response): Promise<void> => {
  const id = String(req.params.id);
  const data = req.body;
  if (data.due_date) data.due_date = new Date(data.due_date);
  const task = await prisma.task.update({ where: { id }, data });
  res.json(task);
};

export const createProject = async (req: Request, res: Response): Promise<void> => {
  const { team_id, title, description, github_url, demo_url } = req.body;
  const project = await prisma.project.create({
    data: { team_id: String(team_id), title, description, github_url, demo_url, submission_status: 'in_progress' },
  });
  res.status(201).json(project);
};

export const getProject = async (req: Request, res: Response): Promise<void> => {
  const teamId = String(req.params.teamId);
  const project = await prisma.project.findFirst({
    where: { team_id: teamId },
    include: { tasks: true, evaluations: true },
  });
  res.json(project);
};
