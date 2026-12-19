import { useProgress } from "@react-three/drei";
import type React from "react";

const CanvasLoader: React.FC = () => {
  const { active, progress } = useProgress();

  if (!active) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/80">
      <div className="text-center">
        <div className="inline-block relative w-20 h-20 mb-4">
          <div className="absolute top-0 left-0 w-full h-full border-4 border-purple-500 rounded-full animate-pulse" />
          <div className="absolute top-0 left-0 w-full h-full border-4 border-transparent border-t-blue-500 rounded-full animate-spin" />
        </div>
        <div className="w-48 h-2 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-4 text-lg font-bold text-white">Loading... {progress.toFixed(0)}%</p>
      </div>
    </div>
  );
};

export default CanvasLoader;
