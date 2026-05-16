import { Outlet } from "react-router-dom";
import { Header } from "./Header";

export const MainLayout = () => {
  return (
    <>
      <Header />
      <main className="container py-4 flex-grow-1">
        <Outlet />
      </main>
      <footer className="text-center py-3 mt-auto" style={{ backgroundColor: "#d4aaaa" }}>
        <div className="container">
          <p className="mb-0" style={{ color: "#5d3a3a" }}>
            © 2026 Сервис бронирования отелей "Перевал"
          </p>
        </div>
      </footer>
    </>
  );
};