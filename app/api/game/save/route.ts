import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      saveId,
      saveName,
      gamePhase,
      currentTurn,
      playerAge,
      chosenRoute,
      academicCourse,
      businessType,
      money,
      reputation,
      mentalHealth,
      currentSemester,
      gradeAverage,
      hasGraduated,
      monthlyIncome,
      monthlyExpenses,
      hasJob,
      jobTitle,
      salary,
      businessName,
      businessRevenue,
      businessExpenses,
      hasEmployees,
      suspicionLevel,
      hasPartner,
      partnerName,
      relationshipYears,
      isMarried,
      housingType,
      housingCost,
      hasDebt,
      debtAmount,
      isInPrison,
      prisonMonthsLeft,
      hasBeenArrested,
      investmentSavings,
      investmentCDB,
      investmentStocks,
      gameEnded,
      endingType,
    } = body;

    let gameSave;

    if (saveId) {
      // Atualizar save existente
      gameSave = await prisma.gameSave.update({
        where: { id: saveId },
        data: {
          saveName: saveName ?? 'Meu Jogo',
          gamePhase: gamePhase ?? 'intro',
          currentTurn: currentTurn ?? 0,
          playerAge: playerAge ?? 18,
          chosenRoute: chosenRoute ?? null,
          academicCourse: academicCourse ?? null,
          businessType: businessType ?? null,
          money: money ?? 0,
          reputation: reputation ?? 50,
          mentalHealth: mentalHealth ?? 70,
          currentSemester: currentSemester ?? null,
          gradeAverage: gradeAverage ?? null,
          hasGraduated: hasGraduated ?? false,
          monthlyIncome: monthlyIncome ?? 0,
          monthlyExpenses: monthlyExpenses ?? 0,
          hasJob: hasJob ?? false,
          jobTitle: jobTitle ?? null,
          salary: salary ?? null,
          businessName: businessName ?? null,
          businessRevenue: businessRevenue ?? null,
          businessExpenses: businessExpenses ?? null,
          hasEmployees: hasEmployees ?? null,
          suspicionLevel: suspicionLevel ?? null,
          hasPartner: hasPartner ?? false,
          partnerName: partnerName ?? null,
          relationshipYears: relationshipYears ?? null,
          isMarried: isMarried ?? false,
          housingType: housingType ?? 'pais',
          housingCost: housingCost ?? 0,
          hasDebt: hasDebt ?? false,
          debtAmount: debtAmount ?? 0,
          isInPrison: isInPrison ?? false,
          prisonMonthsLeft: prisonMonthsLeft ?? null,
          hasBeenArrested: hasBeenArrested ?? false,
          investmentSavings: investmentSavings ?? 0,
          investmentCDB: investmentCDB ?? 0,
          investmentStocks: investmentStocks ?? 0,
          gameEnded: gameEnded ?? false,
          endingType: endingType ?? null,
        },
      });
    } else {
      // Criar novo save
      gameSave = await prisma.gameSave.create({
        data: {
          saveName: saveName ?? 'Meu Jogo',
          gamePhase: gamePhase ?? 'intro',
          currentTurn: currentTurn ?? 0,
          playerAge: playerAge ?? 18,
          chosenRoute: chosenRoute ?? null,
          academicCourse: academicCourse ?? null,
          businessType: businessType ?? null,
          money: money ?? 0,
          reputation: reputation ?? 50,
          mentalHealth: mentalHealth ?? 70,
          currentSemester: currentSemester ?? null,
          gradeAverage: gradeAverage ?? null,
          hasGraduated: hasGraduated ?? false,
          monthlyIncome: monthlyIncome ?? 0,
          monthlyExpenses: monthlyExpenses ?? 0,
          hasJob: hasJob ?? false,
          jobTitle: jobTitle ?? null,
          salary: salary ?? null,
          businessName: businessName ?? null,
          businessRevenue: businessRevenue ?? null,
          businessExpenses: businessExpenses ?? null,
          hasEmployees: hasEmployees ?? null,
          suspicionLevel: suspicionLevel ?? null,
          hasPartner: hasPartner ?? false,
          partnerName: partnerName ?? null,
          relationshipYears: relationshipYears ?? null,
          isMarried: isMarried ?? false,
          housingType: housingType ?? 'pais',
          housingCost: housingCost ?? 0,
          hasDebt: hasDebt ?? false,
          debtAmount: debtAmount ?? 0,
          isInPrison: isInPrison ?? false,
          prisonMonthsLeft: prisonMonthsLeft ?? null,
          hasBeenArrested: hasBeenArrested ?? false,
          investmentSavings: investmentSavings ?? 0,
          investmentCDB: investmentCDB ?? 0,
          investmentStocks: investmentStocks ?? 0,
          gameEnded: gameEnded ?? false,
          endingType: endingType ?? null,
        },
      });
    }

    return NextResponse.json({ success: true, saveId: gameSave.id });
  } catch (error) {
    console.error('Error saving game:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save game' },
      { status: 500 }
    );
  }
}
