import { Outlet } from "react-router-dom";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export default function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white">
      <Navigation />

      <main className="mx-auto w-full max-w-7xl flex-1 px-6">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
