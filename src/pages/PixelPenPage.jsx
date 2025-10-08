import React from "react";
import PixelPen from "../components/PixelPen";
import { useTheme } from "../contexts/ThemeContext";

const PixelPenPage = () => {
  const { isDark } = useTheme();

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-100">
          PixelPen - Interactive Image Editor
        </h1>
        <PixelPen />
      </div>
    </div>
  );
};

export default PixelPenPage;
