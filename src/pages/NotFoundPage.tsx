import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="mx-auto max-w-xl space-y-4 p-6 pt-16 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <Link to="/" className="text-blue-700 hover:underline dark:text-blue-400">
        Back to search
      </Link>
    </main>
  );
}