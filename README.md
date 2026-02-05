# Simple Booking Manager

A clean, full-stack booking management system built with Next.js 14, TypeScript, Tailwind CSS, and MongoDB.

## 🚀 Key Features

- **Create Bookings**: Simple form with validation to add new guests.
- **View Bookings**: Responsive grid layout displaying all current bookings.
- **Real-time Updates**: List refreshes automatically upon successful booking creation.
- **Status Tracking**: Visual indicators for booking status (Confirmed, Pending, Cancelled).
- **Responsive Design**: Works seamlessly on desktop and mobile devices.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS, Lucide Icons.
- **Backend**: Next.js API Routes, Mongoose (MongoDB ODM).
- **Database**: MongoDB.
- **Styling**: Tailwind CSS for utility-first styling.
- **Language**: TypeScript for type safety.

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (Local instance or Atlas URI)

### Setup Steps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd booking-manager
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment:**
   Create a `.env.local` file in the root directory and add your MongoDB URI:
   ```env
   MONGODB_URI=mongodb://localhost:27017/booking-manager
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open locally:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📚 What I Learned

Building this assignment reinforced several key full-stack concepts:

1.  **Next.js App Router & Server Components**:
    -   I learned how to efficiently fetch data on the server (`page.tsx`) to reduce client-side JavaScript.
    -   I used `force-dynamic` to ensure the booking list is always fresh without needing complex client-side state management for the initial load.

2.  **Mongoose in a Serverless Environment**:
    -   I implemented a caching mechanism for the database connection (`lib/db.ts`) to prevent creating too many connections during hot reloads or serverless function invocations.

3.  **Modern UI/UX**:
    -   I focused on "eye-pleasing" aesthetics using Tailwind CSS, implementing soft shadows, rounded corners (`rounded-2xl`), and a clean color palette (Grays, Blues, and White).
    -   I used `clsx` for conditional class management, which keeps the code clean.

4.  **Type Safety**:
    -   Using TypeScript interfaces for the Mongoose models (`IBooking`) ensured that data passing between the backend and frontend was type-safe and predictable.

## ☁️ Deployment

This project is ready for deployment on **Vercel**:

1.  Push to GitHub.
2.  Import project into Vercel.
3.  Add `MONGODB_URI` to Vercel Environment Variables.
4.  Deploy!
