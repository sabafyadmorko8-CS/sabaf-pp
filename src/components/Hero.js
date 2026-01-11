import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const titles = [' Computer Science student', 'special in  fronted', 'Web developer', 'i am a Problem Solver in'];

  useEffect(() => {
    const currentTitle = titles[currentIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentTitle.length) {
          setDisplayText(currentTitle.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, currentIndex, isDeleting, titles]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-indigo-400">
  <div className="absolute inset-0 bg-black/50"></div>
</div>


      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/20 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-purple-500/20 rounded-full animate-bounce-slow"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-pink-500/20 rounded-full animate-pulse-slow"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <div className="mb-8 animate-fade-in">
          <img
            src="/12.jpg"
            alt="Profile"
            className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto mb-6 border-4 border-white/20 shadow-2xl hover-lift"
          />
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-slide-up">
          Hello, I am <span className="text-gradient">Sabafyad Morko</span>
        </h1>

        <div className="text-xl md:text-5xl mb-12 h-12 animate-slide-up">
          <span className="text-red-600">
            {displayText}
            <span className="animate-pulse">|</span>
          </span>
        </div>

        <p className="text-lg md:text-green-500 mb-8 max-w-2xl mx-auto leading-relaxed animate-slide-up opacity-90">
          Hello i am Sabafyad Morko, i study Computer Science in MWU, 
          i am a website developer in full stack developer in Html,css,javascript, php,react.js,MongoDB,....</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
          <a
            href="#projects"
            className="bg-gradient-to-r from-red-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover-lift"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="border-2 border-green-600 text-blue-500 px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 hover-lift"
          >
            Get In Touch
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;