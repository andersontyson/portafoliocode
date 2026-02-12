import { NextResponse } from 'next/server';
// import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // BASE CRM: Simulation of saving to database
    console.log('--- NEW LEAD RECEIVED (CRM BASE) ---');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);
    console.log('Timestamp:', new Date().toISOString());
    console.log('-----------------------------------');

    // In the future, this is where Prisma would be used:
    /*
    try {
      await prisma.lead.create({ data: { name, email, message } });
    } catch (dbError) {
      console.error('Database Error:', dbError);
      // We still return 200 in development if we want to simulate success
    }
    */

    return NextResponse.json(
      { message: 'Message received correctly' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
