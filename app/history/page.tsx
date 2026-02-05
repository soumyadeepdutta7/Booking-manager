import BookingList, { SerializedBooking } from "@/components/BookingList";
import dbConnect from "@/lib/db";
import Booking from "@/models/Booking";

// Force dynamic rendering to ensure fresh data on refresh
export const dynamic = 'force-dynamic';

async function getAllBookings() {
    try {
        await dbConnect();
        const bookings = await Booking.find({}).sort({ createdAt: -1 }).lean();

        return bookings.map((booking: any) => ({
            ...booking,
            _id: booking._id.toString(),
            checkIn: booking.checkIn?.toISOString() || new Date().toISOString(),
            checkOut: booking.checkOut?.toISOString() || new Date().toISOString(),
            createdAt: booking.createdAt?.toISOString() || new Date().toISOString(),
            updatedAt: booking.updatedAt?.toISOString() || new Date().toISOString(),
        })) as unknown as SerializedBooking[];
    } catch (error) {
        console.error("Failed to fetch history:", error);
        return [];
    }
}

export default async function HistoryPage() {
    const bookings = await getAllBookings();

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                        <a href="/" className="hover:text-blue-600 hover:underline">&larr; Back to Dashboard</a>
                    </div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                        Travel History
                    </h1>
                    <p className="text-gray-500 mt-2">
                        View all your past and upcoming reservations.
                    </p>
                </div>
                <span className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-bold border border-indigo-100">
                    {bookings.length} Total Bookings
                </span>
            </div>

            <BookingList bookings={bookings} />
        </div>
    );
}
