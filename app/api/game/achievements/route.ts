import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      gameSaveId,
      achievementKey,
      achievementName,
      achievementDescription,
    } = body;

    if (!gameSaveId || !achievementKey) {
      return NextResponse.json(
        { success: false, error: 'gameSaveId and achievementKey are required' },
        { status: 400 }
      );
    }

    // Verifica se já existe
    const existing = await prisma.achievement.findUnique({
      where: {
        gameSaveId_achievementKey: {
          gameSaveId: gameSaveId,
          achievementKey: achievementKey,
        },
      },
    });

    if (existing) {
      return NextResponse.json({ success: true, achievement: existing, alreadyUnlocked: true });
    }

    const achievement = await prisma.achievement.create({
      data: {
        gameSaveId: gameSaveId,
        achievementKey: achievementKey,
        achievementName: achievementName ?? 'Conquista',
        achievementDescription: achievementDescription ?? 'Você desbloqueou uma conquista!',
      },
    });

    return NextResponse.json({ success: true, achievement, alreadyUnlocked: false });
  } catch (error) {
    console.error('Error creating achievement:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create achievement' },
      { status: 500 }
    );
  }
}
