import { Outlet } from "react-router-dom";
import Navigation from "../components/Navigation";

function RootLayout() {
  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      {/* Navigation */}
      <Navigation />
      {/* Main Content */}
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default RootLayout;
