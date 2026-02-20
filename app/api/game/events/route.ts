import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      gameSaveId,
      turn,
      eventType,
      eventTitle,
      eventDescription,
      choiceMade,
      moneyImpact,
      reputationImpact,
      mentalHealthImpact,
    } = body;

    if (!gameSaveId) {
      return NextResponse.json(
        { success: false, error: 'gameSaveId is required' },
        { status: 400 }
      );
    }

    const event = await prisma.event.create({
      data: {
        gameSaveId: gameSaveId,
        turn: turn ?? 0,
        eventType: eventType ?? 'aleatorio',
        eventTitle: eventTitle ?? 'Evento',
        eventDescription: eventDescription ?? 'Algo aconteceu',
        choiceMade: choiceMade ?? null,
        moneyImpact: moneyImpact ?? null,
        reputationImpact: reputationImpact ?? null,
        mentalHealthImpact: mentalHealthImpact ?? null,
      },
    });

    return NextResponse.json({ success: true, event });
  } catch (error) {
    console.error('Error creating event:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create event' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const gameSaveId = searchParams.get('gameSaveId');

    if (!gameSaveId) {
      return NextResponse.json(
        { success: false, error: 'gameSaveId is required' },
        { status: 400 }
      );
    }

    const events = await prisma.event.findMany({
      where: { gameSaveId: gameSaveId },
      orderBy: { turn: 'desc' },
      take: 20,
    });

    return NextResponse.json({ success: true, events });
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}
