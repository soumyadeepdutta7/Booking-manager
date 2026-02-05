import { IBooking } from "@/models/Booking";
import { format } from "date-fns";
import { User, Calendar, Clock, DollarSign, Mail } from "lucide-react";
import clsx from "clsx";

// Use a serialized type for the frontend to handle _id and dates if stringified
export type SerializedBooking = Omit<IBooking, "_id" | "checkIn" | "checkOut" | "createdAt" | "updatedAt"> & {
    _id: string;
    checkIn: string;
    checkOut: string;
    createdAt: string;
    updatedAt: string;
};

interface BookingListProps {
    bookings: SerializedBooking[];
}

export default function BookingList({ bookings }: BookingListProps) {
    if (bookings.length === 0) {
        return (
            <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100">
                <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="text-gray-400" size={24} />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No bookings yet</h3>
                <p className="text-gray-500 mt-1">Create your first booking to see it here.</p>
            </div>
        );
    }

    return (
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
            {bookings.map((booking) => (
                <div
                    key={booking._id}
                    className="bg-white/80 backdrop-blur-md rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-white/20 p-6 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 group"
                >
                    <div className="flex justify-between items-start mb-5">
                        <div className="flex items-center gap-4">
                            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                                <User size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg leading-tight">{booking.guestName}</h3>
                                <div className="flex items-center gap-1.5 text-gray-500 text-sm font-medium mt-0.5">
                                    <Mail size={14} className="text-gray-400" />
                                    {booking.email}
                                </div>
                            </div>
                        </div>
                        <span
                            className={clsx(
                                "px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wide shadow-sm whitespace-nowrap",
                                booking.status === "confirmed" && "bg-green-100 text-green-700 border border-green-200",
                                booking.status === "pending" && "bg-yellow-100 text-yellow-700 border border-yellow-200",
                                booking.status === "cancelled" && "bg-red-100 text-red-700 border border-red-200"
                            )}
                        >
                            {booking.status}
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm mb-5">
                        <div className="bg-gray-50/80 p-3 rounded-2xl border border-gray-100">
                            <span className="block text-gray-400 text-xs font-bold uppercase tracking-wider mb-1.5">Check In</span>
                            <div className="flex items-center gap-2 font-bold text-gray-700">
                                <Calendar size={16} className="text-blue-500" />
                                {format(new Date(booking.checkIn), "MMM dd, yyyy")}
                            </div>
                        </div>
                        <div className="bg-gray-50/80 p-3 rounded-2xl border border-gray-100">
                            <span className="block text-gray-400 text-xs font-bold uppercase tracking-wider mb-1.5">Check Out</span>
                            <div className="flex items-center gap-2 font-bold text-gray-700">
                                <Calendar size={16} className="text-blue-500" />
                                {format(new Date(booking.checkOut), "MMM dd, yyyy")}
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100/50 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                            <User size={16} className="text-blue-500/70" />
                            <span>{booking.guests} Guests</span>
                        </div>
                        <div className="flex items-center gap-1 font-extrabold text-xl text-gray-900">
                            <DollarSign size={20} className="text-gray-400" />
                            {booking.totalPrice}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
