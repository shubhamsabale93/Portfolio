import { useEffect, useState } from "react";
import React from "react";

 function Introduce() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    // Intro visible for 2.5 seconds
    const timer = setTimeout(() => {
      setHide(true);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center
        bg-black text-white text-3xl font-bold transition-all duration-700
        ${hide ? "opacity-0 pointer-events-none" : "opacity-100"}`}
    >
      <div className="animate-pulse text-center">
        <h1 className="text-4xl sm:text-6xl font-extrabold mb-3">
          Welcome to My Portfolio
        </h1>
        <p className="text-lg text-slate-300">Loading...</p>
      </div>
    </div>
  );
}

export default Introduce;
