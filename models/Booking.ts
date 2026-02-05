import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBooking extends Document {
    guestName: string;
    email: string;
    checkIn: Date;
    checkOut: Date;
    guests: number;
    totalPrice: number;
    status: 'confirmed' | 'pending' | 'cancelled';
    createdAt: Date;
}

const BookingSchema: Schema = new Schema(
    {
        guestName: { type: String, required: [true, 'Please provide a guest name'] },
        email: { type: String, required: [true, 'Please provide an email'] },
        checkIn: { type: Date, required: [true, 'Please provide check-in date'] },
        checkOut: { type: Date, required: [true, 'Please provide check-out date'] },
        guests: { type: Number, required: true, min: 1, default: 1 },
        totalPrice: { type: Number, required: true },
        status: {
            type: String,
            enum: ['confirmed', 'pending', 'cancelled'],
            default: 'confirmed',
        },
    },
    {
        timestamps: true,
    }
);

// Prevent overwrite on hot reload
const Booking: Model<IBooking> =
    mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;
