import { Request, Response } from 'express';
import prisma from '../../config/prisma';

export const getProfile = async (req: Request, res: Response): Promise<void> => {
  const id = String(req.params.id);
  const user = await prisma.user.findUnique({
    where: { id },
    include: {
      student_profile: true,
      skills: { include: { skill: true } },
      college: true
    }
  });

  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  res.json(user);
};

export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  const id = String(req.params.id);
  const { bio, avatar_url, student_profile } = req.body;

  const user = await prisma.user.update({
    where: { id },
    data: {
      bio,
      avatar_url,
      student_profile: student_profile ? {
        upsert: {
          create: student_profile,
          update: student_profile
        }
      } : undefined
    },
    include: { student_profile: true }
  });

  res.json(user);
};

export const addSkill = async (req: Request, res: Response): Promise<void> => {
  const id = String(req.params.id);
  const { name, category, proficiency_level } = req.body;

  let skill = await prisma.skill.findUnique({ where: { name: String(name) } });
  if (!skill) {
    skill = await prisma.skill.create({ data: { name: String(name), category } });
  }

  const userSkill = await prisma.userSkill.upsert({
    where: { user_id_skill_id: { user_id: id, skill_id: skill.id } },
    update: { proficiency_level },
    create: { user_id: id, skill_id: skill.id, proficiency_level }
  });

  res.json(userSkill);
};

export const removeSkill = async (req: Request, res: Response): Promise<void> => {
  const id = String(req.params.id);
  const skillId = String(req.params.skillId);

  await prisma.userSkill.delete({
    where: { user_id_skill_id: { user_id: id, skill_id: skillId } }
  });

  res.status(204).send();
};

export const searchUsers = async (req: Request, res: Response): Promise<void> => {
  const users = await prisma.user.findMany({
    where: { role: 'student' },
    include: {
      student_profile: true,
      skills: { include: { skill: true } }
    }
  });

  res.json(users);
};
