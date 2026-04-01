import React, { useState, useEffect } from 'react';

export const Hero: React.FC = () => {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const fullText = "BIENVENIDO/A!";

  useEffect(() => {
    const handleType = () => {
      const current = displayText;
      const shouldDelete = isDeleting;

      if (!shouldDelete) {
        setDisplayText(fullText.substring(0, current.length + 1));
        setTypingSpeed(80);
      } else {
        setDisplayText(fullText.substring(0, current.length - 1));
        setTypingSpeed(75);
      }

      if (!shouldDelete && current === fullText) {
        setTypingSpeed(2000);
        setIsDeleting(true);
      } else if (shouldDelete && current === "") {
        setIsDeleting(false);
        setTypingSpeed(500);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, typingSpeed]);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden bg-white dark:bg-[#171717] transition-colors">
      <div className="relative z-10 max-w-4xl w-full">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 flex items-center justify-center min-h-[1.15em]">
          <span>{displayText}</span>
          <span className="inline-block w-[4px] md:w-[8px] h-[0.8em] bg-gray-900 dark:bg-[#f1f1f1] ml-2 animate-pulse opacity-70"></span>
        </h1>
        
        <div className="space-y-4">
          <p className="text-lg md:text-3xl font-light text-gray-500 dark:text-gray-400 tracking-wide uppercase">
            GRAPHIC & UX UI DESIGN PORTFOLIO
          </p>
          <p className="text-2xl md:text-2xl font-sansserif text-gray-800 dark:text-white transition-colors">
            • FROM IDEA TO INTERFACE • DESIGN THINKING • VIBE CODING •
          </p>
        </div>
      </div>
    </section>
  );
};