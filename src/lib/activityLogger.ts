import { prisma } from './prisma';

interface LogData {
  actorId: number;
  action: string;
  targetId: string;
  targetType: string;
  details?: string;
}

export async function logActivity(data: LogData) {
  try {
    await prisma.activityLog.create({
      data: {
        actorId: data.actorId,
        action: data.action,
        targetId: data.targetId,
        targetType: data.targetType,
        details: data.details,
      },
    });
  } catch (error) {
    console.error("Failed to log activity:", error);
    // We don't throw an error here because logging should not block the main operation.
  }
}
