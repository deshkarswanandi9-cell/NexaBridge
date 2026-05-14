import { Request, Response } from 'express';
import prisma from '../../config/prisma';

export const getLeaderboard = async (req: Request, res: Response): Promise<void> => {
  const { domain, state } = req.query;

  const users = await prisma.user.findMany({
    where: { role: 'student' },
    include: {
      skills: { include: { skill: true } },
      endorsements_received: true,
      team_members: {
        include: {
          team: {
            include: {
              projects: { include: { evaluations: true } },
            },
          },
        },
      },
      college: true,
    },
    take: 100,
  });

  const scored = users.map((user) => {
    const endorsements = user.endorsements_received.length;
    let evalScore = 0;
    let problemsSolved = 0;
    user.team_members.forEach((tm) => {
      tm.team.projects.forEach((p) => {
        p.evaluations.forEach((e) => {
          evalScore += e.score;
          problemsSolved += 1;
        });
      });
    });
    const total = problemsSolved * 10 + evalScore + endorsements * 2;
    return {
      id: user.id,
      name: user.name,
      college: user.college?.name,
      state: user.college?.state,
      avatar_url: user.avatar_url,
      score: Math.round(total),
      problems_solved: problemsSolved,
      endorsements,
    };
  });

  scored.sort((a, b) => b.score - a.score);
  const ranked = scored.map((s, i) => ({ ...s, rank: i + 1 }));

  res.json(ranked);
};
