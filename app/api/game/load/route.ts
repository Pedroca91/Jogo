import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const saveId = searchParams.get('saveId');

    if (saveId) {
      // Carregar save específico
      const gameSave = await prisma.gameSave.findUnique({
        where: { id: saveId },
        include: {
          events: {
            orderBy: { turn: 'desc' },
            take: 10,
          },
          achievements: true,
        },
      });

      if (!gameSave) {
        return NextResponse.json(
          { success: false, error: 'Save not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({ success: true, data: gameSave });
    } else {
      // Listar todos os saves
      const saves = await prisma.gameSave.findMany({
        orderBy: { updatedAt: 'desc' },
        take: 10,
        select: {
          id: true,
          saveName: true,
          gamePhase: true,
          playerAge: true,
          money: true,
          reputation: true,
          mentalHealth: true,
          currentTurn: true,
          chosenRoute: true,
          gameEnded: true,
          endingType: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      return NextResponse.json({ success: true, data: saves });
    }
  } catch (error) {
    console.error('Error loading game:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to load game' },
      { status: 500 }
    );
  }
}
