import { Request, Response } from 'express';
import prisma from '../../config/prisma';

export const getHackathons = async (req: Request, res: Response): Promise<void> => {
  try {
    const hackathons = await prisma.hackathon.findMany({
      include: {
        _count: {
          select: { problems: true }
        }
      },
      orderBy: { start_date: 'asc' }
    });
    res.json(hackathons);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch hackathons' });
  }
};

export const getHackathonById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const hackathon = await prisma.hackathon.findUnique({
      where: { id },
      include: {
        problems: {
          include: {
            _count: {
              select: { teams: true, applications: true }
            }
          }
        }
      }
    });

    if (!hackathon) {
      res.status(404).json({ message: 'Hackathon not found' });
      return;
    }

    res.json(hackathon);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch hackathon' });
  }
};

export const createHackathon = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = req.body;
    const hackathon = await prisma.hackathon.create({
      data: {
        ...data,
        start_date: new Date(data.start_date),
        end_date: new Date(data.end_date),
        registration_deadline: new Date(data.registration_deadline),
      }
    });
    res.status(201).json(hackathon);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create hackathon' });
  }
};
