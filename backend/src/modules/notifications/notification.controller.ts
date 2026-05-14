import { Request, Response } from 'express';
import prisma from '../../config/prisma';

export const getNotifications = async (req: Request, res: Response): Promise<void> => {
  const userId = String(req.query.userId);
  const notifications = await prisma.notification.findMany({
    where: { user_id: userId },
    orderBy: { created_at: 'desc' },
    take: 50,
  });
  res.json(notifications);
};

export const markRead = async (req: Request, res: Response): Promise<void> => {
  const id = String(req.params.id);
  const notification = await prisma.notification.update({
    where: { id },
    data: { read: true },
  });
  res.json(notification);
};
