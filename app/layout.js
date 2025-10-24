import Logo from "./_components/Logo";
import Navigation from "./_components/Navigation";

import {Josefin_Sans} from "next/font/google";
import "./_styles/globals.css";
import Header from "./_components/Header";
import { ReservationProvider } from "./_components/ReservationContext";

export const metadata = {
  title: {
    template: "%s / The Wild Oasis",
    default: "Welcome / The Wild Oasis"
  },
  description: "Luxurious hotel rooms in the heart of the Bangalore City"
}

const josefin_sans = Josefin_Sans({
  display: "swap",
  subsets: ['latin']
});




export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${josefin_sans.className} antialiased bg-primary-950 text-primary-100 min-h-screen flex flex-col`}>
        <Header />
        <div className="flex-1 px-8 py-12 grid ">
        <main className="max-w-7xl mx-auto  w-full">
          <ReservationProvider>
        {children }
          </ReservationProvider>
        </main>
        </div>
      </body>
    </html>
  )
}
