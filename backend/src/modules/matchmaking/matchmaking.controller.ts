import { Request, Response } from 'express';
import prisma from '../../config/prisma';
import { getEmbedding, cosineSimilarity, analyzeSkillGap } from '../../services/ai.service';

export const suggestTeam = async (req: Request, res: Response): Promise<void> => {
  try {
    const problem_id = String(req.body.problem_id);

    const problem = await prisma.problemStatement.findUnique({ where: { id: problem_id } });
    if (!problem) {
      res.status(404).json({ error: 'Problem not found' });
      return;
    }

    const tags = problem.tags || [];
    const requiredSkillsStr = Array.isArray(tags) ? tags.join(', ') : '';
    const requiredVector = await getEmbedding(requiredSkillsStr || problem.title);

    const students = await prisma.user.findMany({
      where: { role: 'student' },
      include: { skills: { include: { skill: true } } }
    });

    const scoredStudents = await Promise.all(students.map(async (student) => {
      const studentSkillsStr = student.skills.map(s => s.skill.name).join(', ');
      const studentVector = await getEmbedding(studentSkillsStr);
      const score = cosineSimilarity(requiredVector, studentVector);
      return { student, score: score * 100 };
    }));

    scoredStudents.sort((a, b) => b.score - a.score);
    const suggestedTeam = scoredStudents.slice(0, problem.team_size_max);

    res.json({ suggestedTeam });
  } catch (error) {
    console.error('Suggest team error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const formTeam = async (req: Request, res: Response): Promise<void> => {
  try {
    const problem_id = String(req.body.problem_id);
    const student_ids = req.body.student_ids as string[];

    const problem = await prisma.problemStatement.findUnique({ where: { id: problem_id } });
    if (!problem) {
      res.status(404).json({ error: 'Problem not found' });
      return;
    }

    const team = await prisma.team.create({
      data: {
        problem_id,
        name: `${problem.title} - AI Team`,
        status: 'active',
        formation_type: 'ai',
        max_members: problem.team_size_max
      }
    });

    for (const user_id of student_ids) {
      await prisma.teamMember.create({
        data: {
          team_id: team.id,
          user_id: String(user_id),
          role: 'member',
          status: 'joined'
        }
      });
    }

    res.status(201).json(team);
  } catch (error) {
    console.error('Form team error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getSkillGap = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = String(req.params.userId);
    const problemId = String(req.params.problemId);

    const user = await prisma.user.findUnique({ 
      where: { id: userId }, 
      include: { skills: { include: { skill: true } } } 
    }) as any;
    
    const problem = await prisma.problemStatement.findUnique({ where: { id: problemId } });

    if (!user || !problem) {
      res.status(404).json({ error: 'User or problem not found' });
      return;
    }

    const userSkills = user.skills.map((s: any) => s.skill.name);
    const requiredSkills = problem.tags || [];

    const gapAnalysis = await analyzeSkillGap(userSkills, requiredSkills);

    res.json(gapAnalysis);
  } catch (error) {
    console.error('Get skill gap error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
