import { Link, Outlet } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

export default function Layout() {
  return (
    <>
      <header className="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
        <div className="mx-auto flex max-w-4xl items-center justify-between p-4">
          <Link to="/" className="font-semibold hover:underline">
            GitHub Insights
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <Outlet />
    </>
  );
}