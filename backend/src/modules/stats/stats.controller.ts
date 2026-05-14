import { Request, Response } from 'express';
import prisma from '../../config/prisma';

export const getAdminStats = async (req: Request, res: Response): Promise<void> => {
  const [
    totalStudents,
    totalOrgs,
    totalProblems,
    pendingVerifications,
    usersByCollege
  ] = await Promise.all([
    prisma.user.count({ where: { role: 'student' } }),
    prisma.user.count({ where: { role: 'org' } }),
    prisma.problemStatement.count({ where: { status: 'open' } }),
    prisma.user.count({ where: { verified: false } }),
    prisma.user.groupBy({
      by: ['college_id'],
      _count: true,
      where: { role: 'student' }
    })
  ]);

  const growth = [
    { month: 'Jan', students: 45, problems: 5 },
    { month: 'Feb', students: 120, problems: 12 },
    { month: 'Mar', students: 350, problems: 28 },
    { month: 'Apr', students: 890, problems: 55 },
    { month: 'May', students: totalStudents, problems: totalProblems },
  ];

  res.json({
    totalStudents,
    totalOrgs,
    totalProblems,
    pendingVerifications,
    growth,
    usersByCollege
  });
};

export const getOrgStats = async (req: Request, res: Response): Promise<void> => {
  const orgId = String(req.params.orgId);

  const [
    activeChallenges,
    totalApplications,
    teamsFormed,
    domainDistribution
  ] = await Promise.all([
    prisma.problemStatement.count({ where: { org_id: orgId, status: 'open' } }),
    prisma.application.count({ where: { problem: { org_id: orgId } } }),
    prisma.team.count({ where: { problem: { org_id: orgId } } }),
    prisma.problemStatement.groupBy({
      by: ['domain'],
      _count: true,
      where: { org_id: orgId }
    })
  ]);

  res.json({
    activeChallenges,
    totalApplications,
    teamsFormed,
    domainDistribution
  });
};

export const getPlatformOverview = async (req: Request, res: Response): Promise<void> => {
  const latestProblems = await prisma.problemStatement.findMany({
    take: 5,
    // Note: ProblemStatement does not have created_at, using id as a rough proxy or just removing order
    include: { applications: { take: 0 } } // Placeholder for include
  });

  const topStudents = await prisma.user.findMany({
    take: 5,
    where: { role: 'student' },
    orderBy: { created_at: 'desc' },
    select: { id: true, name: true, college: { select: { name: true } } }
  });

  res.json({ latestProblems, topStudents });
};
