import BookingForm from "@/components/BookingForm";
import BookingList, { SerializedBooking } from "@/components/BookingList";
import dbConnect from "@/lib/db";
import Booking, { IBooking } from "@/models/Booking";

// Force dynamic rendering to ensure fresh data on refresh
export const dynamic = 'force-dynamic';

async function getBookings() {
  try {
    await dbConnect();
    // Lean query for performance and to return POJOs
    const bookings = await Booking.find({}).sort({ createdAt: -1 }).lean();

    // Serialize _id and dates to generic objects
    return bookings.map((booking: any) => ({
      ...booking,
      _id: booking._id.toString(),
      checkIn: booking.checkIn?.toISOString() || new Date().toISOString(),
      checkOut: booking.checkOut?.toISOString() || new Date().toISOString(),
      createdAt: booking.createdAt?.toISOString() || new Date().toISOString(),
      updatedAt: booking.updatedAt?.toISOString() || new Date().toISOString(),
    })) as unknown as SerializedBooking[];
  } catch (error) {
    console.error("Failed to fetch bookings:", error);
    return [];
  }
}

export default async function Home() {
  const bookings = await getBookings();
  // Show only top 2 most recent for dashboard
  const recentBookings = bookings.slice(0, 2);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Sidebar / Form Section */}
      <div className="lg:col-span-4 xl:col-span-4 space-y-6">
        <BookingForm />
      </div>

      {/* Main Content / List Section */}
      <div className="lg:col-span-8 xl:col-span-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Recent Activity</h1>
          <a href="/history" className="text-blue-600 hover:text-blue-700 font-semibold text-sm hover:underline">
            View All History &rarr;
          </a>
        </div>

        <BookingList bookings={recentBookings} />
      </div>
    </div>
  );
}
