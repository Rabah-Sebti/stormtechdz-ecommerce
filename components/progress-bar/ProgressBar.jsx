"use client";
import { useEffect, useState } from "react";

function ProgressBar() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prevProgress) =>
        prevProgress >= 100 ? 0 : prevProgress + 10
      );
    }, 600);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="loadingContainer">
      <div
        className="loadingBar bg-primary"
        style={{
          width: `${progress}%`,
        }}
      ></div>
    </div>
  );
}

export default ProgressBar;
