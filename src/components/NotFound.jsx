import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

const NotFound = () => {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] bg-linear-to-br from-[#26A69A] to-[#8E24AA] text-white text-center px-4 font-sub">
      <div className="flex flex-col items-center">
        <AlertTriangle className="w-20 h-20 text-yellow-300 mb-6 animate-bounce" />
        <h1 className="text-7xl font-extrabold mb-2">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Oops! Page Not Found</h2>
        <p className="max-w-md text-gray-100 mb-8">
          The page you’re looking for doesn’t exist or has been moved. Don’t
          worry — you can safely return to the homepage.
        </p>
        <Link
          to="/"
          className="px-6 py-3 bg-white text-[#632EE3] font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
        >
          ⬅ Back to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
