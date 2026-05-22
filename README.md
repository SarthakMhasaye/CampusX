# 🎫 CampusX - Premium Event Management & Ticketing

![CampusX Banner](https://picsum.photos/seed/campusx-banner/1200/400)

**CampusX** is a high-fidelity, next-generation event management and ticketing platform designed for universities and creative communities. Engineered with a premium, editorial aesthetic and a highly interactive user experience, it bridges the gap between event organizers and attendees through a seamless, cinematic interface.

---

## ✨ Key Features

### 🎓 For Attendees (Students/Guests)
*   **Immersive Discovery:** Discover upcoming events, ateliers, and masterclasses through a cinematic, glassmorphism-inspired UI featuring hardware-accelerated animations and scroll-linked marquees.
*   **Dynamic Group Booking:** Seamlessly book Solo, Duo, or Squad passes. The system dynamically generates registration fields for each team member on the fly.
*   **Multi-QR Ticket Passes:** View digital passes with an integrated QR code swiper, allowing you to easily scan in multiple members from a single grouped ticket on your device.
*   **Real-time Pricing Engine:** Accurate, live-updating order summaries with service fees and unit calculations during the checkout process.

### 🎭 For Organizers
*   **Cinematic Dashboard:** A sleek, dedicated portal for creators to track their portfolio of events.
*   **Event Creation & Management:** Draft and launch custom events. Set capacity, pricing, and upload promotional imagery.
*   **Live Analytics & Health:** View real-time simulated ticket sales, live revenue generation, and capacity status through an interactive visual "Event Health" modal.
*   **Export Attendee Lists (CSV):** Instantly generate and download spreadsheet-ready `.csv` reports of all booked attendees, passes, and ticket codes for any specific event.

---

## 🛠 Tech Stack

This project is built using modern web development standards to ensure maximum performance and seamless micro-interactions:

*   **Framework:** [Next.js](https://nextjs.org/) (App Router)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **Animations:** [Framer Motion](https://www.framer.com/motion/)
*   **Icons:** Google Material Symbols
*   **State Management:** React Hooks + Local Storage (Mock DB)

---

## 🚀 Getting Started

To run this project locally on your machine, follow these steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1.  **Clone the repository** (or download the source code):
    ```bash
    git clone https://github.com/your-username/campusx-app.git
    cd campusx-app
    ```

2.  **Install the dependencies:**
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    ```

4.  **Open your browser:**
    Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

---

## 🗂 Project Structure

*   `src/app/` - Next.js App Router pages (Home, Login, Tickets, Manage Events, etc.)
*   `src/app/booking/` - Multi-step dynamic booking pipeline (Select, Attendee, Payment, Confirmation).
*   `src/components/` - Reusable UI components (Modals, Swipers, Marquees, Cards).
*   `src/lib/data.ts` - Centralized mock data acting as the default platform database.

---

## 💡 Usage Notes

*   **Mock Database:** Currently, the platform relies on `localStorage` to simulate backend persistence for user authentication, created events, and ticket purchases.
*   **Demo Login:** You can log in using any email to enter the platform. To access the Organizer specific views, use the navigation links or directly visit `/manage-events`.

---

*Designed and developed for a superior event curation experience.*
