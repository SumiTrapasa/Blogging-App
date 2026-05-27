import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-base-100 flex flex-col items-center justify-center p-4">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="text-9xl font-extrabold text-primary animate-pulse">
          404
        </h1>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-gray-800">Page Not Found</h2>
          <p className="text-gray-500">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        <button
          onClick={() => navigate("/")}
          className="btn btn-primary btn-wide shadow-lg hover:scale-105 transition-transform"
        >
          Back to Homepage
        </button>
      </div>
    </div>
  );
};

export default NotFound;
