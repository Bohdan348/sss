import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { rfqSchema } from '@/lib/validations/rfq';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Validate with Zod
        const validatedData = rfqSchema.parse(body);

        // Honeypot check
        if (validatedData.website) {
            return NextResponse.json(
                { error: 'Invalid submission' },
                { status: 400 }
            );
        }

        // Remove honeypot field before saving
        const { website, ...dataToSave } = validatedData;

        // Save to database
        const rfq = await prisma.rFQ.create({
            data: {
                ...dataToSave,
                status: 'new',
            },
        });

        return NextResponse.json(
            {
                success: true,
                message: 'Quote request submitted successfully',
                id: rfq.id
            },
            { status: 201 }
        );

    } catch (error) {
        console.error('RFQ submission error:', error);

        if (error instanceof Error && error.name === 'ZodError') {
            return NextResponse.json(
                { error: 'Invalid form data', details: error },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { error: 'Failed to submit quote request' },
            { status: 500 }
        );
    }
}
