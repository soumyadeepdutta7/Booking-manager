import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Booking from '@/models/Booking';

export async function GET() {
    try {
        await dbConnect();
        // Sort by checkIn date descending (newest bookings first)
        const bookings = await Booking.find({}).sort({ checkIn: -1 });
        return NextResponse.json({ success: true, data: bookings });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: 'Failed to fetch bookings' },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        await dbConnect();
        const body = await request.json();

        // Basic validation is handled by Mongoose schema, but we can catch errors here
        const booking = await Booking.create(body);

        return NextResponse.json({ success: true, data: booking }, { status: 201 });
    } catch (error: any) {
        // Check for Mongoose validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((val: any) => val.message);
            return NextResponse.json(
                { success: false, error: messages.join(', ') },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { success: false, error: 'Failed to create booking' },
            { status: 500 }
        );
    }
}
