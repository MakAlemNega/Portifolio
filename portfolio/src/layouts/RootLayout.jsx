import Footer from "../components/Footer";
import Navigation from "../components/Navigation";
import { Outlet } from "react-router-dom";
export default function RootLayout() {
  return (
    <>
      <Navigation />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
